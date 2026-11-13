import type { MetadataRoute } from "next";

// Lets learners add Lanzo to their home screen as an app (the friends beta
// runs on the web). The icon files are in public/brand.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Lanzo",
    short_name: "Lanzo",
    description:
      "Start your first online business, step by step. Stop consuming content. Start building.",
    start_url: "/learn",
    display: "standalone",
    background_color: "#fcfcfb",
    theme_color: "#3453d3",
    icons: [
      { src: "/brand/lanzo-icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/lanzo-icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/brand/lanzo-icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
