export default {
  name: 'testimonial',
  title: 'Témoignage client',
  type: 'document',
  fields: [
    {
      name: 'catName',
      title: 'Nom du chat',
      type: 'string',
      description: 'Ex: Gorda, Willow, Chabal...',
      validation: Rule => Rule.required()
    },
    {
      name: 'author',
      title: 'Auteur du témoignage',
      type: 'string',
      description: 'Ex: Alex (Famille d\'accueil de Gorda)',
      validation: Rule => Rule.required()
    },
    {
      name: 'text',
      title: 'Texte du témoignage',
      type: 'text',
      rows: 10,
      validation: Rule => Rule.required()
    },
    {
      name: 'coverImage',
      title: 'Photo du chat (optionnel)',
      type: 'image',
      options: { hotspot: true }
    },
    {
      name: 'order',
      title: 'Ordre d\'affichage',
      type: 'number',
      description: '1 = affiché en premier'
    },
    {
      name: 'featured',
      title: 'Mis en avant sur l\'accueil ?',
      type: 'boolean',
      initialValue: false,
      description: 'Cocher pour afficher ce témoignage sur la page d\'accueil'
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
      title: 'catName',
      subtitle: 'author',
      media: 'coverImage'
    }
  }
}