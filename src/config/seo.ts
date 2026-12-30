import type { Metadata } from "next";
import { publicEnv } from "@/config/env";
import { SITE_CONFIG } from "@/lib/site-config";

export const defaultMetadata: Metadata = {
  metadataBase: new URL(publicEnv.NEXT_PUBLIC_SITE_URL),
  title: {
    default: `${SITE_CONFIG.name} — Web, Mobile App & Digital Solutions`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description:
    "Arthtech Supports delivers Web Development, Mobile Apps, UI/UX Design, and Digital Marketing solutions for growing businesses worldwide.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: publicEnv.NEXT_PUBLIC_SITE_URL,
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} — Web, Mobile App & Digital Solutions`,
    description:
      "Web Development, Mobile App Development, UI/UX Design, and Digital Marketing solutions tailored for growing businesses.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — Web, Mobile App & Digital Solutions`,
    description:
      "Web Development, Mobile App Development, UI/UX Design, and Digital Marketing solutions.",
  },
  robots: {
    index: true,
    follow: true,
  },
};
