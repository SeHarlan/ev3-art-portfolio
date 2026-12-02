/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Full-size works live in the project's Vercel Blob store.
    remotePatterns: [{ protocol: 'https', hostname: 'k4xw43ajr4eh6re3.public.blob.vercel-storage.com', pathname: '/**' }],
    formats: ['image/avif', 'image/webp'],
    qualities: [75, 90],
  },
  // Agent files (SCOTT-997), served by pages/api/agent from the works catalog. beforeFiles, so they
  // win over pages: a work's Markdown at /work/<slug>.md, and / and /work/<slug> as Markdown for a
  // request that accepts it.
  async rewrites() {
    const markdown = [{ type: 'header', key: 'accept', value: '(.*)text/markdown(.*)' }]
    return {
      beforeFiles: [
        ...['robots.txt', 'sitemap.xml', 'llms.txt', 'llms-full.txt', 'index.md']
          .map(file => ({ source: `/${file}`, destination: `/api/agent/${file}` })),
        { source: '/work/:slug.md', destination: '/api/agent/work/:slug.md' },
        { source: '/', has: markdown, destination: '/api/agent/index.md' },
        { source: '/work/:slug', has: markdown, destination: '/api/agent/work/:slug.md' },
      ],
    }
  },
  // The HTML pages that also come as Markdown: caches key on Accept. On Vercel a prerendered
  // /work/<slug> keeps Next's own Vary instead (middleware can't override it either), which is
  // accepted: Vercel's CDN caches the two separately, since the Markdown request is rewritten to
  // /api/agent first, and no shared cache sits between it and visitors over HTTPS.
  async headers() {
    return ['/', '/work/:slug'].map(source => ({ source, headers: [{ key: 'Vary', value: 'Accept' }] }))
  },
  webpack: (config, { isServer }) => {
    if (!isServer) {
      // Replace Node modules with empty mocks for client-side bundles
      config.resolve.fallback = {
        fs: false,  // This effectively emulates 'fs': 'empty'
        // Add other modules here if needed
      };
    }
  
    config.module.rules.push({
      test: /\.(glsl|vs|fs)$/,
      loader: 'webpack-glsl-loader',
    });

    // Return the modified config
    return config;
  }
}

module.exports = nextConfig
