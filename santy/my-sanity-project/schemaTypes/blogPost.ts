import {defineArrayMember, defineField, defineType} from 'sanity'

export const blogPost = defineType({
  name: 'blogPost',
  title: 'Blog Post',
  type: 'document',
  fields: [
    defineField({name: 'slug', title: 'Slug', type: 'slug', options: {source: 'title'}}),
    defineField({name: 'featured', title: 'Featured', type: 'boolean', initialValue: false}),
    defineField({name: 'title', title: 'Title', type: 'string'}),
    defineField({name: 'excerpt', title: 'Excerpt', type: 'text', rows: 3}),
    defineField({name: 'category', title: 'Category', type: 'string'}),
    defineField({name: 'categoryColor', title: 'Category Color', type: 'string'}),
    defineField({
      name: 'author',
      title: 'Author',
      type: 'object',
      fields: [
        defineField({name: 'name', title: 'Name', type: 'string'}),
        defineField({name: 'role', title: 'Role', type: 'string'}),
        defineField({name: 'avatar', title: 'Avatar', type: 'image', options: {hotspot: true}}),
      ],
    }),
    defineField({name: 'publishedAt', title: 'Published At', type: 'datetime'}),
    defineField({name: 'readTime', title: 'Read Time', type: 'string'}),
    defineField({name: 'img', title: 'Featured Image', type: 'image', options: {hotspot: true}}),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'type',
              title: 'Block Type',
              type: 'string',
              options: {list: ['paragraph', 'h2', 'h3', 'blockquote', 'list', 'divider']},
            }),
            defineField({name: 'content', title: 'Content', type: 'text', rows: 4}),
            defineField({name: 'items', title: 'List Items', type: 'array', of: [defineArrayMember({type: 'string'})]}),
          ],
          preview: {
            select: {
              type: 'type',
              content: 'content',
            },
            prepare({type, content}) {
              return {
                title: type ?? 'Block',
                subtitle: content,
              }
            },
          },
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'category',
    },
  },
})