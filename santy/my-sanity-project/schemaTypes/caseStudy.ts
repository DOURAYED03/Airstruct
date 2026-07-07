import {defineArrayMember, defineField, defineType} from 'sanity'

export const caseStudy = defineType({
  name: 'caseStudy',
  title: 'Case Study',
  type: 'document',
  fields: [
    defineField({name: 'slug', title: 'Slug', type: 'slug', options: {source: 'client'}}),
    defineField({name: 'client', title: 'Client', type: 'string'}),
    defineField({name: 'industry', title: 'Industry', type: 'string'}),
    defineField({name: 'tag', title: 'Tag', type: 'string'}),
    defineField({name: 'result', title: 'Result', type: 'string'}),
    defineField({name: 'logoText', title: 'Logo Text', type: 'string'}),
    defineField({name: 'img', title: 'Hero Image', type: 'image', options: {hotspot: true}}),
    defineField({name: 'challenge', title: 'Challenge', type: 'text', rows: 4}),
    defineField({name: 'solution', title: 'Solution', type: 'text', rows: 4}),
    defineField({name: 'results', title: 'Results', type: 'array', of: [defineArrayMember({type: 'string'})]}),
    defineField({
      name: 'metrics',
      title: 'Metrics',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'value', title: 'Value', type: 'string'}),
            defineField({name: 'label', title: 'Label', type: 'string'}),
            defineField({name: 'sub', title: 'Sub Label', type: 'string'}),
          ],
        }),
      ],
    }),
    defineField({
      name: 'testimonial',
      title: 'Testimonial',
      type: 'object',
      fields: [
        defineField({name: 'quote', title: 'Quote', type: 'text', rows: 4}),
        defineField({name: 'author', title: 'Author', type: 'string'}),
        defineField({name: 'role', title: 'Role', type: 'string'}),
        defineField({name: 'avatar', title: 'Avatar', type: 'image', options: {hotspot: true}}),
      ],
    }),
  ],
  preview: {
    select: {
      title: 'client',
      subtitle: 'result',
    },
  },
})