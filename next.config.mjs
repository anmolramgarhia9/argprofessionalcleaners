/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Serve modern formats; Vercel resizes + edge-caches automatically.
    formats: ["image/avif", "image/webp"],
    // Allow optimizing images uploaded to Firebase Storage.
    remotePatterns: [
      { protocol: "https", hostname: "firebasestorage.googleapis.com" },
    ],
  },
};

export default nextConfig;
