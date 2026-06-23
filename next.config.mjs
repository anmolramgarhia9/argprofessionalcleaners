/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Serve modern formats; Vercel resizes + edge-caches automatically.
    formats: ["image/avif", "image/webp"],
    // Allow optimizing images uploaded to Firebase Storage.
    remotePatterns: [
      { protocol: "https", hostname: "firebasestorage.googleapis.com" },
    ],
    // Firebase Storage sends restrictive Cache-Control headers. Without this,
    // Next.js re-fetches from Firebase on every cache expiry instead of serving
    // the already-optimized copy. 24h keeps images fast after the first load.
    minimumCacheTTL: 86400,
  },
};

export default nextConfig;
