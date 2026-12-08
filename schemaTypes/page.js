export default {
  name: 'page',
  title: 'Page',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Titre',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      options: { source: 'title', maxLength: 96 }
    },
    {
      name: 'pageType',
      title: 'Type de page',
      type: 'string',
      options: {
        list: [
          { title: 'Bio', value: 'bio' },
          { title: 'Histoire', value: 'histoire' },
          { title: 'Charte', value: 'charte' },
          { title: 'Infos pratiques', value: 'infos-pratiques' },
          { title: 'CV', value: 'cv' },
          { title: 'Autre', value: 'autre' }
        ]
      }
    },
    {
      name: 'excerpt',
      title: 'Extrait / chapeau',
      type: 'text',
      rows: 3
    },
    {
      name: 'body',
      title: 'Contenu',
      type: 'array',
      of: [
        { type: 'block' },
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            { name: 'alt', title: 'Texte alternatif', type: 'string' }
          ]
        }
      ]
    }
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'pageType'
    }
  }
}