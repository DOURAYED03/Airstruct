import {defineField, defineType} from 'sanity'

export const partner = defineType({
  name: 'partner',
  title: 'Partner',
  type: 'document',
  fields: [
    defineField({name: 'name', title: 'Name', type: 'string'}),
    defineField({name: 'logoUrl', title: 'Logo URL', type: 'url'}),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'logoUrl',
    },
  },
})