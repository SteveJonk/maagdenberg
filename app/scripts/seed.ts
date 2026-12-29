/**
 * Fills an empty dataset with the approved content of the site.
 *
 *   npm run seed                 (from app/)
 *
 * Needs SANITY_API_WRITE_TOKEN (Editor rights) in app/.env.
 *
 * It only creates what is missing: a document that already exists (a page by
 * its address, the rest by name) is left exactly as it is, so running it again
 * never overwrites an editor's work. Everything goes in as one transaction,
 * so it either all arrives or nothing does.
 */
import {randomUUID} from 'node:crypto'
import {createReadStream, readdirSync} from 'node:fs'
import {createClient} from '@sanity/client'
import {builders, withKeys, type Fields} from './seed/build'
import {documents} from './seed/documents'
import {pages} from './seed/pages'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
const token = process.env.SANITY_API_WRITE_TOKEN
if (!projectId || !token) {
  throw new Error('Set NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN in app/.env')
}

const client = createClient({
  projectId,
  dataset,
  token,
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2026-07-26',
  useCdn: false,
})

const IMAGES = new URL('./seed/images/', import.meta.url)

/** How a document is recognised. The two forms share a title, hence the count. */
const nameOf = (doc: Fields) =>
  String(
    doc._type === 'form'
      ? `${(doc.fields as unknown[] | undefined)?.length ?? 0} velden`
      : ((doc.slug as {current?: string} | undefined)?.current ??
          doc.title ??
          doc.name ??
          doc.author),
  )

async function main() {
  console.log(`Seeding ${projectId}/${dataset}\n`)
  const ids = new Map<string, string>()

  const existing = await client.fetch<Fields[]>(
    `*[_type in ["page", "service", "person", "review", "faq", "form"]]{_id, _type, slug, title, name, author, fields}`,
  )
  for (const doc of existing) {
    ids.set(`${doc._type}:${nameOf(doc)}`, String(doc._id).replace(/^drafts\./, ''))
  }

  for (const filename of readdirSync(IMAGES)) {
    const found = await client.fetch<string | null>(
      `*[_type == "sanity.imageAsset" && originalFilename == $filename][0]._id`,
      {filename},
    )
    const id =
      found ??
      (await client.assets.upload('image', createReadStream(new URL(filename, IMAGES)), {filename}))
        ._id
    ids.set(`image:${filename}`, id)
    console.log(`${found ? '=' : '+'} ${filename}`)
  }

  const used = new Set<string>()
  const refs = (type: string, name: string) => {
    const label = `${type}:${name}`
    used.add(label)
    if (!ids.has(label)) {
      if (type === 'image') throw new Error(`No such image: ${name}`)
      ids.set(label, randomUUID())
    }
    return ids.get(label)!
  }

  const make = builders(refs)
  const docs = [...documents(make), ...pages(make)].map((doc): Fields & {_id: string} => ({
    ...doc,
    // Only the settings documents carry a fixed id of their own.
    _id: typeof doc._id === 'string' ? doc._id : refs(String(doc._type), nameOf(doc)),
  }))

  // A typo in a reference would otherwise surface as an unreadable API error.
  const defined = new Set(docs.map((doc) => doc._id))
  const missing = [...used].filter((name) => !name.startsWith('image:') && !defined.has(ids.get(name)!))
  if (missing.length) throw new Error(`Referenced but not defined: ${missing.join(', ')}`)

  const present = new Set(
    await client.fetch<string[]>(`*[_id in $ids]._id`, {ids: docs.map((doc) => doc._id)}),
  )
  const transaction = client.transaction()
  for (const doc of docs) {
    transaction.createIfNotExists(withKeys(doc) as {_id: string; _type: string})
    console.log(`${present.has(doc._id) ? '=' : '+'} ${doc._type} ${doc._id === doc._type ? '' : nameOf(doc)}`)
  }
  await transaction.commit()

  console.log('\nDone. + is new, = already existed and was left alone.')
}

main().catch((error) => {
  console.error('\nSeed failed:', error instanceof Error ? error.message : error)
  process.exit(1)
})
