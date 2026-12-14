import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Name', type: 'string' }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'name' },
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Nonprofit', value: 'NONPROFIT' },
          { title: 'Church', value: 'CHURCH' },
          { title: 'Ministry', value: 'MINISTRY' },
          { title: 'Advocacy Services', value: 'ADVOCACY SERVICES' },
          { title: 'HOA', value: 'HOA' },
          { title: 'Local Business', value: 'LOCAL BUSINESS' },
          { title: 'Local Insurance', value: 'LOCAL INSURANCE' },
          { title: 'Community Resource', value: 'COMMUNITY RESOURCE' },
          { title: 'Government / Municipal', value: 'GOVERNMENT / MUNICIPAL' },
          { title: 'Book + Author', value: 'BOOK + AUTHOR' },
          { title: 'Consignment Store', value: 'CONSIGNMENT STORE' },
          { title: 'Dev Tool', value: 'DEV TOOL' },
          { title: 'Internal Tool', value: 'INTERNAL TOOL' },
        ],
      },
    }),
    defineField({
      name: 'filter',
      title: 'Filter Tag',
      type: 'string',
      options: {
        list: [
          { title: 'Full Stack', value: 'Full Stack' },
          { title: 'Web Development', value: 'Web Development' },
          { title: 'Tools', value: 'Tools' },
          { title: 'IT', value: 'IT' },
        ],
      },
    }),
    defineField({
      name: 'role',
      title: 'Role',
      type: 'string',
      options: {
        list: [
          { title: 'Full Build', value: 'Full Build' },
          { title: 'Development Contribution', value: 'Development Contribution' },
        ],
      },
      initialValue: 'Full Build',
    }),
    defineField({
      name: 'collaborator',
      title: 'Collaborator Credit',
      type: 'string',
      description: 'e.g. "Design by Monument Graphics" — shown on project detail',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'stack',
      title: 'Tech Stack',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({ name: 'url', title: 'Live URL', type: 'url' }),
    defineField({
      name: 'image',
      title: 'Screenshot',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'featured',
      title: 'Featured on Home',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'comingSoon',
      title: 'Coming Soon',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({ name: 'order', title: 'Display Order', type: 'number' }),
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
  preview: {
    select: { title: 'name', subtitle: 'category' },
  },
})
