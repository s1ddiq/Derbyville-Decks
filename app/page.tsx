import type { Metadata } from "next";
import Home from "./Home";

export const metadata: Metadata = {
  title: {
    absolute: "Derbyville Decks | Deck Repair, Restoration and Construction",
  },
  description:
    "Practical deck repairs, restoration, wood construction and composite decking. Clear estimates, solid construction and clean finishes from Derbyville Decks.",
  alternates: { canonical: "https://derbyvilledecks.com" },
  icons: { icon: "/BADGE.svg", apple: "/BADGE.svg" },
  openGraph: {
    type: "website",
    url: "https://derbyvilledecks.com",
    siteName: "Derbyville Decks",
    title: "Derbyville Decks | Deck Repair and Restoration",
    description:
      "Restore what can be saved. Replace what needs to go. Practical deck work with clear estimates and clean finishes.",
    images: [
      {
        url: "https://derbyvilledecks.com/dvd3.jpg",
        width: 1000,
        height: 274,
        alt: "Derbyville Decks",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Derbyville Decks | Deck Repair and Restoration",
    description: "Solid construction. Clean finishes. Practical deck work.",
    images: ["https://derbyvilledecks.com/dvd3.jpg"],
  },
};

export default function Page() {
  return <Home />;
}
