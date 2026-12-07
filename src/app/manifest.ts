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
    theme_color: "#0E2235",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
