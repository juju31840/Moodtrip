const dev = process.env.NODE_ENV === "development";

// Origines réellement appelées par le navigateur : Mapbox (carte, géocodage, vignettes) et Supabase.
const supabase = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://*.supabase.co";

const csp = [
  "default-src 'self'",
  // 'unsafe-inline' : Next injecte des scripts en ligne ; s'en passer (nonce) rendrait chaque page
  // dynamique. 'unsafe-eval' ne sert qu'au rechargement à chaud.
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://api.mapbox.com",
  "font-src 'self'",
  `connect-src 'self' https://api.mapbox.com https://events.mapbox.com ${supabase}`,
  // Mapbox GL fait tourner son rendu dans un worker créé depuis un blob.
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
