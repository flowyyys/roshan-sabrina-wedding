import type { Metadata } from "next";
import type { InvitationData } from "./invitation-types";
import { invitationPaths } from "./invitation-links";

const origin = "https://roshanandsabrina.life";
const previews = {
  sabrinaroshan: {
    title: "Sabrina & Roshan — Our Wedding",
    description: "Join us on 30 December 2026 in Bangalore. Open your wedding invitation and RSVP.",
    image: "/social/sr-wedding-v2.jpg",
    alt: "Sabrina and Roshan, 30 December 2026, Bangalore — a sage and rose chapel garden",
  },
  roshansabrina: {
    title: "Roshan with Sabrina — Our Wedding",
    description: "Join us on 10 February 2027 at Mahalasa Hall, Mardol, Goa. Open your wedding invitation and RSVP.",
    image: "/social/rs-wedding-v2.jpg",
    alt: "Roshan with Sabrina, 10 February 2027, Goa — a sunset temple courtyard with a white tower",
  },
};

export function invitationMetadata(code: InvitationData["accessCode"]): Metadata {
  const preview = previews[code];
  const url = new URL(invitationPaths[code], origin).href;
  const image = new URL(preview.image, origin).href;
  return {
    title: { absolute: preview.title },
    description: preview.description,
    alternates: { canonical: url },
    robots: { index: false, follow: false, nocache: true },
    openGraph: {
      type: "website",
      url,
      title: preview.title,
      description: preview.description,
      siteName: "Roshan & Sabrina",
      images: [{ url: image, secureUrl: image, type: "image/jpeg", width: 1200, height: 630, alt: preview.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: preview.title,
      description: preview.description,
      images: [{ url: image, alt: preview.alt }],
    },
  };
}
