import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "DSC Têxteis - Domingos Silva & Cunha, Lda.",
    short_name: "DSC Têxteis",
    description:
      "Fabricação, comercialização e serviços de confeção de atoalhados em Roriz, Santo Tirso, Portugal.",
    start_url: "/pt",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#FFFFFF",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/images/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/images/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
