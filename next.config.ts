import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // next/image domyślnie blokuje zewnętrzne obrazy – jawnie zezwalamy na domeny z okładkami
    remotePatterns: [
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "fastly.picsum.photos" },
    ],
  },
};

export default nextConfig;
