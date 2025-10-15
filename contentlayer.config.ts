import { defineDocumentType, makeSource } from 'contentlayer/source-files';

const Product = defineDocumentType(() => ({
  name: 'Product',
  filePathPattern: `products/*.mdx`,
  contentType: 'mdx',
  fields: {
    name: { type: 'string', required: true },
    slug: { type: 'string', required: true },
    category: { type: 'string', required: true },
    heroImage: { type: 'string', required: true },
    gallery: { type: 'list', of: { type: 'string' }, required: true },
    specs: { type: 'json', required: true },
    tags: { type: 'list', of: { type: 'string' } },
    orientation: { type: 'string', required: true },
    resolution: { type: 'string', required: true },
    size: { type: 'string', required: true },
    downloadableDatasheet: { type: 'boolean', default: true },
    featured: { type: 'boolean', default: false },
  },
  computedFields: {
    url: {
      type: 'string',
      resolve: (doc) => `/products/${doc.slug}`,
    },
  },
}));

const Resource = defineDocumentType(() => ({
  name: 'Resource',
  filePathPattern: `resources/*.mdx`,
  contentType: 'mdx',
  fields: {
    title: { type: 'string', required: true },
    slug: { type: 'string', required: true },
    summary: { type: 'string', required: true },
    category: { type: 'string', required: true },
    publishedAt: { type: 'date', required: true },
    featuredImage: { type: 'string', required: true },
  },
  computedFields: {
    url: {
      type: 'string',
      resolve: (doc) => `/resources/${doc.slug}`,
    },
  },
}));

export default makeSource({
  contentDirPath: 'content',
  documentTypes: [Product, Resource],
});
