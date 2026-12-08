export default {
  name: 'category',
  title: 'Rubrique',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Nom de la rubrique',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96
      },
      validation: Rule => Rule.required()
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4
    },
    {
      name: 'order',
      title: 'Ordre d\'affichage',
      type: 'number',
      description: '1 = affiché en premier'
    },
    {
      name: 'icon',
      title: 'Icône / illustration',
      type: 'image',
      options: { hotspot: true }
    }
  ],
  orderings: [
    {
      title: 'Ordre d\'affichage',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }]
    }
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'description',
      media: 'icon'
    }
  }
}