import {defineField, defineType} from 'sanity'

export const stat = defineType({
  name: 'stat',
  title: 'Stat',
  type: 'document',
  fields: [
    defineField({name: 'value', title: 'Value', type: 'string'}),
    defineField({name: 'suffix', title: 'Suffix', type: 'string'}),
    defineField({name: 'label', title: 'Label', type: 'string'}),
  ],
  preview: {
    select: {
      title: 'label',
      subtitle: 'value',
    },
  },
})