const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/sitemap.xml',
        destination: '/sitemap-index.xml',
      },
      {
        source: '/semt-sitemap:id.xml',
        destination: '/api/semt-sitemap/:id',
      },
      {
        source: '/taksi-sitemap:id.xml',
        destination: '/api/taksi-sitemap/:id',
      },
    ];
  },
};

export default nextConfig;
