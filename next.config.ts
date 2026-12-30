import type { NextConfig } from 'next';
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants';

export default function nextConfig(phase: string): NextConfig {
  return {
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next-build',
    typescript: { tsconfigPath: phase === PHASE_DEVELOPMENT_SERVER ? 'tsconfig.dev.json' : 'tsconfig.json' },
    devIndicators: false,
    redirects: async () => [{ source: '/', destination: '/en', permanent: false }]
  };
}
