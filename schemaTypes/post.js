export default {
  name: 'post',
  title: 'Article',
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
      options: {
        source: 'title',
        maxLength: 200
      },
      validation: Rule => Rule.required()
    },
    {
      name: 'publishedAt',
      title: 'Date de publication',
      type: 'datetime',
      validation: Rule => Rule.required()
    },
    {
      name: 'modifiedAt',
      title: 'Date de dernière modification',
      type: 'datetime'
    },
    {
      name: 'readingTime',
      title: 'Temps de lecture',
      type: 'string',
      description: 'Ex: "7 min"'
    },
    {
      name: 'excerpt',
      title: 'Extrait / résumé',
      type: 'text',
      rows: 4,
      description: 'Utilisé pour les cards et le SEO'
    },
    {
      name: 'coverImage',
      title: 'Image de couverture',
      type: 'image',
      options: { hotspot: true },
      description: 'Optionnel — certains articles n\'en ont pas'
    },
    {
      name: 'category',
      title: 'Rubrique',
      type: 'reference',
      to: [{ type: 'category' }],
      validation: Rule => Rule.required()
    },
    {
      name: 'body',
      title: 'Contenu',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'Titre H2', value: 'h2' },
            { title: 'Titre H3', value: 'h3' },
            { title: 'Titre H4', value: 'h4' },
            { title: 'Citation', value: 'blockquote' }
          ],
          marks: {
            decorators: [
              { title: 'Gras', value: 'strong' },
              { title: 'Italique', value: 'em' },
              { title: 'Souligné', value: 'underline' },
              { title: 'Exposant', value: 'superscript' },
              { title: 'Indice', value: 'subscript' }
            ],
            annotations: [
              {
                name: 'link',
                type: 'object',
                title: 'Lien',
                fields: [
                  {
                    name: 'href',
                    type: 'url',
                    title: 'URL'
                  }
                ]
              }
            ]
          }
        },
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            {
              name: 'alt',
              title: 'Texte alternatif',
              type: 'string'
            }
          ]
        }
      ]
    },
    {
  name: 'isTestimonial',
  title: 'Est un témoignage client ?',
  type: 'boolean',
  initialValue: false,
  description: 'Cocher pour afficher cet article dans la section témoignages'
},
    {
      name: 'url_original',
      title: 'URL d\'origine (Wix)',
      type: 'url',
      description: 'Pour tracer les redirections 301',
      readOnly: true
    }
  ],
  orderings: [
    {
      title: 'Date (récent d\'abord)',
      name: 'publishedDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }]
    },
    {
      title: 'Titre (A-Z)',
      name: 'titleAsc',
      by: [{ field: 'title', direction: 'asc' }]
    }
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'publishedAt',
      media: 'coverImage'
    },
    prepare({ title, subtitle, media }) {
      const date = subtitle ? new Date(subtitle).toLocaleDateString('fr-FR') : ''
      return {
        title: title,
        subtitle: date,
        media: media
      }
    }
  }
}