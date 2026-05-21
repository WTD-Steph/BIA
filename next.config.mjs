/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "*.tokopedia-static.net" },
      { protocol: "https", hostname: "images.tokopedia.net" },
    ],
  },
};

export default nextConfig;
