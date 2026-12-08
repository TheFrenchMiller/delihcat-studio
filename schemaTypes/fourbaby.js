export default {
  name: 'fourbaby',
  title: 'F(o)urbaby',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Nom du chat',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      options: { source: 'name', maxLength: 96 }
    },
    {
      name: 'photo',
      title: 'Photo principale',
      type: 'image',
      options: { hotspot: true }
    },
    {
      name: 'birthDate',
      title: 'Date de naissance (approximative)',
      type: 'string',
      description: 'Ex: "Mai 2015", "Né entre 2015 et 2016"'
    },
    {
      name: 'deathDate',
      title: 'Date de décès',
      type: 'date',
      description: 'Laisser vide si vivant'
    },
    {
      name: 'description',
      title: 'Description / histoire',
      type: 'text',
      rows: 10
    },
    {
      name: 'isBlind',
      title: 'Chat aveugle / malvoyant ?',
      type: 'boolean',
      initialValue: false
    },
    {
      name: 'isDeceased',
      title: 'Chat disparu ?',
      type: 'boolean',
      initialValue: false
    },
    {
      name: 'order',
      title: 'Ordre d\'affichage',
      type: 'number',
      description: '1 = affiché en premier'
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
      title: 'name',
      subtitle: 'description',
      media: 'photo'
    }
  }
}