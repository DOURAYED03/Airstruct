import {defineField, defineType} from 'sanity'

export const service = defineType({
  name: 'service',
  title: 'Service',
  type: 'document',
  fields: [
    defineField({name: 'icon', title: 'Icon', type: 'string'}),
    defineField({name: 'title', title: 'Title', type: 'string'}),
    defineField({name: 'desc', title: 'Description', type: 'text', rows: 3}),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'icon',
    },
  },
})