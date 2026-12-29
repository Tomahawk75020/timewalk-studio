import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  redirects: async () => [
    /* La rubrique s'appelait Veille à son lancement. */
    { source: "/veille/:chemin*", destination: "/actu-tech/:chemin*", permanent: true },
    { source: "/projets/odyssee-du-cinema", destination: "/projets/conservatoire-des-interpretes", permanent: false },
  ],
};

export default nextConfig;
