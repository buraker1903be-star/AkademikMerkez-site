/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Pilot tarayıcı bağlantıları ve form gönderimi kısıtlanır; indeksleme istenmez.
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Robots-Tag", value: "noindex, nofollow" },
        { key: "Content-Security-Policy", value: "connect-src 'self'; form-action 'none';" },
      ],
    }];
  },
  async redirects() {
    return [
      { source: "/teklif", destination: "/teklif-al", permanent: true },
    ];
  },
};

export default nextConfig;
