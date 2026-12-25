import { withSentryConfig } from '@sentry/nextjs/config';
import bundleAnalyzer from '@next/bundle-analyzer';
import createMDX from '@next/mdx';

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

const nextConfig = {
  // Configure `pageExtensions`` to include MDX files
  pageExtensions: ['js', 'jsx', 'mdx', 'ts', 'tsx'],
  // Optionally, add any other Next.js config below
  reactStrictMode: false,
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
  async redirects() {
    return [
      {
        source: '/blog/posts/building-anvil',
        destination: '/blog/posts/building-mezair',
        permanent: true,
      },
      {
        source: '/blog/posts/building-anvil-registry-with-codex',
        destination: '/blog/posts/building-mezair-registry-with-codex',
        permanent: true,
      },
    ];
  },
};

const withMDX = createMDX({
  // Add markdown plugins here, as desired
  options: {
    remarkPlugins: [],
    rehypePlugins: [],
  },
});

// Options: https://docs.sentry.io/platforms/javascript/guides/nextjs/configuration/build/
export default withSentryConfig(withMDX(withBundleAnalyzer(nextConfig)), {
  org: 'ah-dev',
  project: 'ahdev',
  // Hide source map upload logs during the build.
  silent: true,
  // Upload more source maps for easier-to-read stack traces. This makes builds slower.
  widenClientFileUpload: true,
  // Send browser reports through this site so ad blockers don't drop them.
  tunnelRoute: '/monitoring',
});
