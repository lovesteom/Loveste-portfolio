import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ouéziza SETANGNI — Expert Web, SaaS & Mobile",
    short_name: "Ouéziza SETANGNI",
    description:
      "Expert WordPress, WooCommerce, SaaS (Next.js / React), Mobile (React Native / FlutterFlow) et SEO technique avec 9+ ans d'expérience.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#f59e0b",
    icons: [
      {
        src: "/logo.jpg",
        sizes: "1270x1270",
        type: "image/jpeg",
      },
    ],
  };
}
