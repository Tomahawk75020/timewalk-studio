import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  /* La rubrique s'appelait Veille à son lancement. */
  redirects: async () => [{ source: "/veille/:chemin*", destination: "/actu-tech/:chemin*", permanent: true }],
};

export default nextConfig;
