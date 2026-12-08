import type {StructureResolver} from 'sanity/structure'

const SINGLETONS = ['homepage', 'joinUs']

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Homepage')
        .id('homepage')
        .child(S.document().schemaType('homepage').documentId('homepage')),
      S.listItem()
        .title('Join Us')
        .id('joinUs')
        .child(S.document().schemaType('joinUs').documentId('joinUs')),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (item) => !SINGLETONS.includes(item.getId() ?? ''),
      ),
    ])
