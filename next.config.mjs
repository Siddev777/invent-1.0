import createMDX from '@next/mdx';
import { withContentlayer } from 'next-contentlayer';

const withMDX = createMDX({
  extension: /\.mdx?$/,
});

const nextConfig = {
  experimental: {
    mdxRs: true,
    serverActions: {
      bodySizeLimit: '2mb',
    },
  },
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  output: process.env.NEXT_OUTPUT_MODE === 'export' ? 'export' : undefined,
};

export default withContentlayer(withMDX(nextConfig));
