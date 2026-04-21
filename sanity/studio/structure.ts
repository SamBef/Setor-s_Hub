import type { StructureResolver } from 'sanity/structure';

export const structure: StructureResolver = S =>
  S.list()
    .title("Setor's Hub")
    .items([
      S.listItem()
        .title('📦 My Products')
        .child(S.documentTypeList('product').title('My Products')),

      S.divider(),

      S.listItem()
        .title('👨‍🎣 My Fishermen')
        .child(S.documentTypeList('fishermanStory').title('My Fishermen')),

      S.listItem()
        .title('📍 My Locations')
        .child(S.documentTypeList('origin').title('My Locations')),

      S.divider(),

      S.listItem()
        .title('🏠 My Homepage')
        .child(
          S.document()
            .schemaType('heroContent')
            .documentId('heroContent')
            .title('My Homepage')
        ),

      S.listItem()
        .title('📖 Our Story')
        .child(
          S.document()
            .schemaType('ourStory')
            .documentId('ourStory')
            .title('Our Story')
        ),

      S.divider(),

      S.listItem()
        .title('📄 Privacy Policy')
        .child(
          S.document()
            .schemaType('legalPage')
            .documentId('privacy')
            .title('Privacy Policy')
        ),

      S.listItem()
        .title('🚚 Shipping Info')
        .child(
          S.document()
            .schemaType('legalPage')
            .documentId('shipping')
            .title('Shipping Info')
        ),

      S.listItem()
        .title('↩️ Returns')
        .child(
          S.document()
            .schemaType('legalPage')
            .documentId('returns')
            .title('Returns')
        ),

      S.divider(),

      S.listItem()
        .title('⚙️ Settings')
        .child(
          S.document()
            .schemaType('siteSettings')
            .documentId('siteSettings')
            .title('Settings')
        ),
    ]);
