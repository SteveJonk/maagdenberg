import {useCallback, useEffect, useMemo, useRef, useState} from 'react'
import {useClient} from 'sanity'
import {IntentLink} from 'sanity/router'
import {styles} from './panelStyles'
import {mediaStyles as m} from './mediaStyles'
import {
  ASSET_QUERY,
  ASSETS_QUERY,
  ASSET_TYPES,
  CLEANUP_BATCH,
  UNUSED_IMAGES_QUERY,
  USAGE_QUERY,
  chunk,
  dedupeUsage,
  displayName,
  formatBytes,
  formatDate,
  formatDimensions,
  isImage,
  matchesFilter,
  matchesSearch,
  thumbnailUrl,
  typeLabel,
  uploadKind,
  type MediaAsset,
  type MediaAssetDetail,
  type MediaFilter,
  type MediaUsage,
} from './mediaData'

/**
 * The media library in the studio: every upload in one place, searchable, with
 * per-file details and the documents that use it, an upload area and a delete
 * button.
 *
 * It sits in the left-hand menu under "Media" — see `structure.ts`.
 *
 * Why hand-built: Sanity's own asset browser only opens from an image or file
 * field on a document, so there is no way to see what is actually in the
 * dataset, let alone to throw away something nothing points at any more.
 *
 * "Delete unused images" removes every image nothing references in one go. It
 * fetches that list again right before deleting (not the list on screen, which
 * may be stale) and deletes in transactions of `CLEANUP_BATCH`. If a
 * transaction is rejected — because something has started referencing an image
 * in the meantime — that batch is retried one by one, so the rest still goes
 * through. Files (pdf) are left alone.
 *
 * Deleting is only possible when no document references the file — that is not
 * just our rule, Sanity refuses it too. Drafts count: a photo that only appears
 * in an unpublished draft is in use.
 *
 * Loading happens in two stages. ASSETS_QUERY returns the list and that is on
 * screen immediately; USAGE_QUERY works out alongside it which files are used
 * anywhere and fills the labels in afterwards. That second part is the
 * expensive work (it has to walk the whole dataset per file) and it should not
 * stand between an editor and their overview. While it runs the cards show no
 * label and the "unused" filter is disabled.
 *
 * The grid renders `PAGE_SIZE` cards at a time. Without that limit a large
 * library hangs the browser on thousands of <img> elements in the DOM, and
 * `loading="lazy"` does not help with that — it only saves downloads.
 */

/** Pinned, so a new API version cannot quietly change these queries. */
const API_VERSION = '2025-02-19'

/** Cards per batch, with a "show more" underneath. */
const PAGE_SIZE = 60

type Status = {tone: 'ok' | 'error'; text: string}

type Cleanup = {step: 'idle'} | {step: 'confirm'} | {step: 'busy'; done: number; total: number}

export function MediaLibrary() {
  const client = useClient({apiVersion: API_VERSION})

  const [assets, setAssets] = useState<MediaAsset[] | null>(null)
  const [used, setUsed] = useState<Set<string> | null>(null)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [version, setVersion] = useState(0)

  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<MediaFilter>('all')
  const [limit, setLimit] = useState(PAGE_SIZE)
  const [opened, setOpened] = useState<string | null>(null)

  const [uploading, setUploading] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [status, setStatus] = useState<Status | null>(null)
  const [cleanup, setCleanup] = useState<Cleanup>({step: 'idle'})
  const fileInput = useRef<HTMLInputElement>(null)

  const reload = useCallback(() => setVersion((v) => v + 1), [])

  // Stage 1: the list. Small and quick, and enough to draw the grid.
  useEffect(() => {
    let current = true
    setLoadError(null)

    client
      .fetch<MediaAsset[]>(ASSETS_QUERY, {types: [...ASSET_TYPES]})
      .then((result) => {
        if (current) setAssets(result)
      })
      .catch((error: unknown) => {
        if (current) setLoadError(error instanceof Error ? error.message : String(error))
      })

    return () => {
      current = false
    }
  }, [client, version])

  // Stage 2: which files are used somewhere. Runs apart from stage 1 and is
  // allowed to take its time; if it fails the labels stay away but the rest
  // keeps working.
  useEffect(() => {
    let current = true
    // On a reload the previous answer stays put instead of going back to null:
    // that saves a flicker, and after an upload or a delete it is still right —
    // a freshly uploaded file is not in it and is rightly called unused.
    client
      .fetch<string[]>(USAGE_QUERY, {types: [...ASSET_TYPES]})
      .then((ids) => {
        if (current) setUsed(new Set(ids))
      })
      .catch(() => {
        // Deliberately silent: the overview is still usable without this count,
        // and the detail panel does its own, authoritative check.
      })

    return () => {
      current = false
    }
  }, [client, version])

  const visible = useMemo(
    () =>
      (assets ?? []).filter(
        (a) => matchesFilter(a, filter, used ? used.has(a._id) : null) && matchesSearch(a, search),
      ),
    [assets, filter, used, search],
  )

  // A new search starts at the top again.
  useEffect(() => setLimit(PAGE_SIZE), [search, filter])

  const upload = useCallback(
    async (files: File[]) => {
      if (files.length === 0) return
      setUploading(true)
      setStatus(null)

      const failed: string[] = []
      let last: string | null = null

      for (const file of files) {
        try {
          const asset = await client.assets.upload(uploadKind(file), file, {filename: file.name})
          last = asset._id
        } catch (error) {
          failed.push(`${file.name}: ${error instanceof Error ? error.message : String(error)}`)
        }
      }

      const succeeded = files.length - failed.length
      setStatus(
        failed.length
          ? {
              tone: 'error',
              text: `${succeeded} van ${files.length} toegevoegd.\n${failed.join('\n')}`,
            }
          : {
              tone: 'ok',
              text: `${succeeded} ${succeeded === 1 ? 'bestand' : 'bestanden'} toegevoegd.`,
            },
      )
      // A single upload we open straight away, so the editor sees it worked.
      if (last && files.length === 1) setOpened(last)
      setUploading(false)
      reload()
    },
    [client, reload],
  )

  const onDeleted = useCallback(
    (name: string) => {
      setOpened(null)
      setStatus({tone: 'ok', text: `“${name}” is verwijderd.`})
      reload()
    },
    [reload],
  )

  const cleanUp = useCallback(async () => {
    setStatus(null)
    setOpened(null)
    setCleanup({step: 'busy', done: 0, total: 0})

    try {
      const ids = await client.fetch<string[]>(UNUSED_IMAGES_QUERY)
      let done = 0
      const failed: string[] = []
      setCleanup({step: 'busy', done, total: ids.length})

      for (const batch of chunk(ids, CLEANUP_BATCH)) {
        const transaction = client.transaction()
        for (const id of batch) transaction.delete(id)
        try {
          await transaction.commit({visibility: 'async'})
          done += batch.length
        } catch {
          // One image that has started being used in the meantime fails the
          // whole transaction; delete this batch one by one instead.
          for (const id of batch) {
            try {
              await client.delete(id)
              done += 1
            } catch (error) {
              failed.push(`${id}: ${error instanceof Error ? error.message : String(error)}`)
            }
          }
        }
        setCleanup({step: 'busy', done, total: ids.length})
      }

      setStatus(
        ids.length === 0
          ? {tone: 'ok', text: 'Er waren geen ongebruikte afbeeldingen meer.'}
          : failed.length
            ? {
                tone: 'error',
                text: `${done} van ${ids.length} ongebruikte afbeeldingen verwijderd.\n${failed.join('\n')}`,
              }
            : {
                tone: 'ok',
                text: `${done} ongebruikte ${done === 1 ? 'afbeelding' : 'afbeeldingen'} verwijderd.`,
              },
      )
    } catch (error) {
      setStatus({
        tone: 'error',
        text: `Opruimen mislukt: ${error instanceof Error ? error.message : String(error)}`,
      })
    }

    setCleanup({step: 'idle'})
    reload()
  }, [client, reload])

  const total = assets?.length ?? 0
  const unused = used ? (assets ?? []).filter((a) => !used.has(a._id)).length : null
  const unusedImages = used
    ? (assets ?? []).filter((a) => a._type === 'sanity.imageAsset' && !used.has(a._id)).length
    : null

  return (
    <div style={m.wrapper}>
      <p style={styles.intro}>
        Alle bestanden die ooit zijn toegevoegd, ook als ze nergens meer worden gebruikt. Klik op
        een bestand voor de details en waar het wordt gebruikt.
      </p>

      <div
        style={{...m.dropzone, ...(dragging ? m.dropzoneActive : null), marginTop: 16}}
        onDragOver={(event) => {
          event.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault()
          setDragging(false)
          void upload([...event.dataTransfer.files])
        }}
      >
        <input
          ref={fileInput}
          type="file"
          multiple
          style={{display: 'none'}}
          onChange={(event) => {
            void upload([...(event.target.files ?? [])])
            event.target.value = ''
          }}
        />
        <button
          type="button"
          style={styles.button}
          onClick={() => fileInput.current?.click()}
          disabled={uploading}
        >
          {uploading ? 'Bezig met toevoegen…' : 'Bestanden toevoegen'}
        </button>{' '}
        of sleep ze hierheen. Afbeeldingen en documenten (pdf).
      </div>

      {status && (
        <div
          style={{
            ...m.message,
            borderColor: status.tone === 'error' ? 'var(--card-border-color, #f0c000)' : undefined,
          }}
        >
          {status.text}
        </div>
      )}

      <div style={m.toolbar}>
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Zoek op bestandsnaam, titel, alternatieve tekst of soort…"
          style={m.search}
        />
        <select
          value={filter}
          onChange={(event) => setFilter(event.target.value as MediaFilter)}
          style={m.select}
        >
          <option value="all">Alles</option>
          <option value="images">Alleen afbeeldingen</option>
          <option value="files">Alleen bestanden</option>
          <option value="unused" disabled={used === null}>
            Alleen ongebruikt
          </option>
        </select>
        <span style={styles.intro}>
          {assets === null
            ? 'Laden…'
            : `${visible.length} van ${total}` +
              (unused === null ? ' · gebruik wordt geteld…' : ` · ${unused} ongebruikt`)}
        </span>
      </div>

      {unusedImages !== null && (unusedImages > 0 || cleanup.step !== 'idle') && (
        <div style={{...styles.row, alignItems: 'center'}}>
          {cleanup.step === 'idle' && (
            <button type="button" style={m.danger} onClick={() => setCleanup({step: 'confirm'})}>
              Ongebruikte afbeeldingen verwijderen ({unusedImages})
            </button>
          )}
          {cleanup.step === 'confirm' && (
            <>
              <span style={{...styles.intro, margin: 0}}>
                {unusedImages} {unusedImages === 1 ? 'afbeelding' : 'afbeeldingen'} die nergens in
                staan, ook niet in een concept, worden definitief verwijderd. Dit kan niet ongedaan
                worden gemaakt. Pdf&apos;s en andere bestanden blijven staan.
              </span>
              <button type="button" style={m.danger} onClick={() => void cleanUp()}>
                Ja, alles verwijderen
              </button>
              <button
                type="button"
                style={styles.secondary}
                onClick={() => setCleanup({step: 'idle'})}
              >
                Annuleren
              </button>
            </>
          )}
          {cleanup.step === 'busy' && (
            <span style={{...styles.intro, margin: 0}}>
              {cleanup.total === 0
                ? 'Ongebruikte afbeeldingen zoeken…'
                : `Verwijderen… ${cleanup.done} van ${cleanup.total}`}
            </span>
          )}
        </div>
      )}

      {loadError && <div style={styles.notice}>Laden is niet gelukt: {loadError}</div>}

      <div style={m.columns}>
        <div style={m.gridColumn}>
          {assets !== null && visible.length === 0 && !loadError && (
            <p style={styles.intro}>
              {total === 0
                ? 'Er staat nog niets in de mediabibliotheek.'
                : 'Geen bestanden gevonden. Pas de zoekterm of het filter aan.'}
            </p>
          )}

          <div style={m.grid}>
            {visible.slice(0, limit).map((asset) => (
              <MediaCard
                key={asset._id}
                asset={asset}
                inUse={used ? used.has(asset._id) : null}
                active={asset._id === opened}
                onOpen={() => setOpened(asset._id === opened ? null : asset._id)}
              />
            ))}
          </div>

          {visible.length > limit && (
            <div style={{...styles.row, marginBottom: 0}}>
              <button
                type="button"
                style={styles.secondary}
                onClick={() => setLimit((current) => current + PAGE_SIZE)}
              >
                Toon meer (nog {visible.length - limit})
              </button>
            </div>
          )}
        </div>

        {opened && (
          <MediaDetail
            key={opened}
            assetId={opened}
            apiVersion={API_VERSION}
            onClose={() => setOpened(null)}
            onDeleted={onDeleted}
          />
        )}
      </div>
    </div>
  )
}

function MediaCard({
  asset,
  inUse,
  active,
  onOpen,
}: {
  asset: MediaAsset
  /** `null` while USAGE_QUERY runs — show no label yet. */
  inUse: boolean | null
  active: boolean
  onOpen: () => void
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      style={{...m.card, ...(active ? m.cardSelected : null)}}
      title={displayName(asset)}
    >
      {isImage(asset) ? (
        <img src={thumbnailUrl(asset.url)} alt="" style={m.thumb} loading="lazy" />
      ) : (
        <span style={m.thumbFallback}>{asset.extension ?? 'bestand'}</span>
      )}
      <span style={m.cardBody}>
        <span style={{...m.cardName, display: 'block'}}>{displayName(asset)}</span>
        <span style={{...m.cardMeta, display: 'block'}}>
          {formatBytes(asset.size)}
          {isImage(asset) && asset.width ? ` · ${asset.width}×${asset.height}` : ''}
        </span>
        {inUse === false && <span style={m.badge}>ongebruikt</span>}
      </span>
    </button>
  )
}

function MediaDetail({
  assetId,
  apiVersion,
  onClose,
  onDeleted,
}: {
  assetId: string
  apiVersion: string
  onClose: () => void
  onDeleted: (name: string) => void
}) {
  const client = useClient({apiVersion})

  const [asset, setAsset] = useState<MediaAssetDetail | null>(null)
  const [usage, setUsage] = useState<MediaUsage[]>([])
  const [error, setError] = useState<string | null>(null)
  const [confirming, setConfirming] = useState(false)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    let current = true
    setError(null)

    client
      .fetch<{asset: MediaAssetDetail | null; usage: MediaUsage[]}>(ASSET_QUERY, {id: assetId})
      .then((result) => {
        if (!current) return
        setAsset(result.asset)
        setUsage(result.usage ?? [])
      })
      .catch((err: unknown) => {
        if (current) setError(err instanceof Error ? err.message : String(err))
      })

    return () => {
      current = false
    }
  }, [client, assetId])

  const documents = useMemo(() => dedupeUsage(usage), [usage])

  const remove = useCallback(async () => {
    if (!asset) return
    setBusy(true)
    setError(null)
    try {
      await client.delete(asset._id)
      onDeleted(displayName(asset))
    } catch (err) {
      // Sanity refuses an asset that is still referenced too; if that happens
      // here, the list above is out of date.
      setError(err instanceof Error ? err.message : String(err))
      setBusy(false)
      setConfirming(false)
    }
  }, [asset, client, onDeleted])

  if (error && !asset) {
    return (
      <aside style={m.detail}>
        <div style={styles.notice}>Laden is niet gelukt: {error}</div>
      </aside>
    )
  }

  if (!asset) {
    return (
      <aside style={m.detail}>
        <p style={styles.intro}>Laden…</p>
      </aside>
    )
  }

  const rows: [string, string][] = [
    ['Bestandsnaam', asset.originalFilename ?? '—'],
    ['Titel', asset.title || '—'],
    ['Alternatieve tekst', asset.altText || '—'],
    ['Omschrijving', asset.description || '—'],
    ['Soort', isImage(asset) ? 'Afbeelding' : 'Bestand'],
    ['Bestandstype', asset.mimeType ?? '—'],
    ...(isImage(asset) ? ([['Afmetingen', formatDimensions(asset)]] as [string, string][]) : []),
    ['Grootte', formatBytes(asset.size)],
    ['Toegevoegd', formatDate(asset._createdAt)],
    ['Gewijzigd', formatDate(asset._updatedAt)],
    ['Document-id', asset._id],
  ]

  return (
    <aside style={m.detail}>
      {isImage(asset) ? (
        <img src={thumbnailUrl(asset.url, 640)} alt="" style={m.detailPreview} />
      ) : (
        <div style={{...m.thumbFallback, aspectRatio: '3 / 1', borderRadius: 4}}>
          {asset.extension ?? 'bestand'}
        </div>
      )}

      <h2 style={m.detailTitle}>{displayName(asset)}</h2>

      <table style={m.table}>
        <tbody>
          {rows.map(([label, value]) => (
            <tr key={label}>
              <th scope="row" style={m.th}>
                {label}
              </th>
              <td style={m.td}>{value}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p style={{...m.cardMeta, marginTop: 12}}>
        <a href={asset.url} target="_blank" rel="noreferrer">
          Origineel openen
        </a>
      </p>

      <h3 style={m.sectionTitle}>
        {documents.length === 0
          ? 'Nergens gebruikt'
          : `Gebruikt in ${documents.length} ${documents.length === 1 ? 'document' : 'documenten'}`}
      </h3>

      {documents.length > 0 && (
        <ul style={m.list}>
          {documents.map((doc) => (
            <li key={doc._id}>
              <IntentLink intent="edit" params={{id: doc._id, type: doc._type}}>
                {doc.title || doc._id}
              </IntentLink>{' '}
              <span style={{color: 'var(--card-muted-fg-color, #6b7280)'}}>
                ({typeLabel(doc._type)}
                {doc.draft ? ', concept' : ''})
              </span>
            </li>
          ))}
        </ul>
      )}

      <div style={{...styles.row, marginBottom: 0}}>
        {documents.length === 0 ? (
          confirming ? (
            <>
              <button type="button" style={m.danger} onClick={() => void remove()} disabled={busy}>
                {busy ? 'Verwijderen…' : 'Ja, definitief verwijderen'}
              </button>
              <button type="button" style={styles.secondary} onClick={() => setConfirming(false)}>
                Annuleren
              </button>
            </>
          ) : (
            <button type="button" style={m.danger} onClick={() => setConfirming(true)}>
              Verwijderen
            </button>
          )
        ) : (
          <p style={{...styles.intro, margin: 0}}>
            Dit bestand is nog in gebruik. Haal het eerst weg uit de documenten hierboven.
          </p>
        )}
        <button type="button" style={styles.secondary} onClick={onClose}>
          Sluiten
        </button>
      </div>

      {error && <div style={m.message}>Verwijderen is niet gelukt: {error}</div>}
    </aside>
  )
}
