/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  turbopack: { root: process.cwd() },
  experimental: { useTypeScriptCli: false },
  async redirects() {
    return [
      { source: "/product", destination: "/platform", permanent: true },
      { source: "/modules/scm", destination: "/platform/supply-chain", permanent: true },
      { source: "/modules/procurement", destination: "/platform/procurement", permanent: true },
      { source: "/modules/operations", destination: "/platform", permanent: true },
      // December 2026: Operations left the site; Recovery and Predictive folded into the planning and demand pages.
      { source: "/platform/operations", destination: "/platform", permanent: true },
      { source: "/platform/recovery-intelligence", destination: "/platform/supply-chain", permanent: true },
      { source: "/platform/predictive-intelligence", destination: "/platform/demand", permanent: true },
      { source: "/enterprise", destination: "/security-governance", permanent: true },
    ];
  },
};

export default nextConfig;
