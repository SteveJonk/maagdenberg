import {BlockElementIcon} from '@sanity/icons/BlockElement'
import {CogIcon} from '@sanity/icons/Cog'
import {EnvelopeIcon} from '@sanity/icons/Envelope'
import {ImagesIcon} from '@sanity/icons/Images'
import {MenuIcon} from '@sanity/icons/Menu'
import {RefreshIcon} from '@sanity/icons/Refresh'
import type {StructureResolver} from 'sanity/structure'
import {ClearCache} from './tools/ClearCache'
import {MediaLibrary} from './tools/MediaTool'

/**
 * Documents that exist exactly once. They get a fixed `_id` and a top-level
 * menu entry, and are filtered out of the generic document list below so they
 * cannot be created twice.
 */
const SINGLETONS = ['siteInformation', 'navigation', 'footer', 'formGeneralSettings']

/** Document types with their own menu entry above. */
const LISTED = ['page', 'service', 'person', 'review', 'faq', 'redirect', 'form']

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Inhoud')
    .items([
      S.listItem()
        .title('Bedrijfsgegevens')
        .id('siteInformation')
        .icon(CogIcon)
        .child(
          S.document()
            .schemaType('siteInformation')
            .documentId('siteInformation')
            .title('Bedrijfsgegevens'),
        ),
      S.listItem()
        .title('Navigatie')
        .id('navigation')
        .icon(MenuIcon)
        .child(S.document().schemaType('navigation').documentId('navigation').title('Navigatie')),
      S.listItem()
        .title('Voettekst')
        .id('footer')
        .icon(BlockElementIcon)
        .child(S.document().schemaType('footer').documentId('footer').title('Voettekst')),
      S.divider(),
      S.documentTypeListItem('page').title("Pagina's"),
      S.documentTypeListItem('service').title('Diensten'),
      S.documentTypeListItem('person').title('Medewerkers'),
      S.documentTypeListItem('review').title('Reviews'),
      S.documentTypeListItem('faq').title('Vragen'),
      S.documentTypeListItem('redirect').title('Doorverwijzingen'),
      S.divider(),
      // Not a document type but a panel of its own: Sanity's asset browser only
      // opens from a field on a document, so without this the media library as
      // a whole is invisible. See `tools/MediaTool.tsx`.
      S.listItem()
        .title('Media')
        .id('media')
        .icon(ImagesIcon)
        .child(S.component(MediaLibrary).title('Media').id('media')),
      S.divider(),
      S.documentTypeListItem('form').title('Formulieren').icon(EnvelopeIcon),
      S.listItem()
        .title('Formulierinstellingen')
        .id('formGeneralSettings')
        .icon(EnvelopeIcon)
        .child(
          S.document()
            .schemaType('formGeneralSettings')
            .documentId('formGeneralSettings')
            .title('Formulierinstellingen'),
        ),
      S.listItem()
        .title('Website verversen')
        .id('clearCache')
        .icon(RefreshIcon)
        .child(S.component(ClearCache).title('Website verversen').id('clearCache')),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (item) => item.getId() && ![...LISTED, ...SINGLETONS].includes(item.getId()!),
      ),
    ])
