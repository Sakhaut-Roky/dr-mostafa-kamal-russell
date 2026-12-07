import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Dr. Engineer Advocate Mohammad Mostafa Kamal Russell",
    short_name: "Dr. M. K. Russell",
    description:
      "Official intellectual platform, Green & Pink Hydrogen research archive, International Energy Law whitepapers, bilingual essays, and published books.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAF7F0",
    theme_color: "#071324",
    lang: "en",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
