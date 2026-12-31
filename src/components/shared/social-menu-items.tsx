import { Mail, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export interface SocialMenuItem {
  id: string;
  label: string;
  href: string;
  external: boolean;
  className: string;
}

export const SOCIAL_MENU_ITEMS: SocialMenuItem[] = [
  {
    id: "upwork",
    label: "Upwork",
    href: SITE_CONFIG.socials.upwork,
    external: true,
    className: "bg-[#14A800] hover:bg-[#108A00]",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: SITE_CONFIG.socials.whatsapp,
    external: true,
    className: "bg-[#25D366] hover:bg-[#1FB858]",
  },
  {
    id: "phone",
    label: "Phone Number",
    href: SITE_CONFIG.phoneHref,
    external: false,
    className: "bg-[#2574F5] hover:bg-[#1B5FD1]",
  },
  {
    id: "email",
    label: "Email",
    href: `mailto:${SITE_CONFIG.email}`,
    external: false,
    className: "bg-[#2234EE] hover:bg-[#1928CC]",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: SITE_CONFIG.socials.instagram,
    external: true,
    className:
      "bg-gradient-to-r from-[#FDCB58] via-[#E1306C] to-[#9B2DEF] hover:brightness-95",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: SITE_CONFIG.socials.linkedin,
    external: true,
    className: "bg-[#0A66C2] hover:bg-[#08529C]",
  },
  {
    id: "youtube",
    label: "YouTube",
    href: SITE_CONFIG.socials.youtube,
    external: true,
    className: "bg-[#FF0000] hover:bg-[#D90000]",
  },
];

export function SocialBrandIcon({ id }: { id: string }) {
  switch (id) {
    case "upwork":
      return (
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.56 13.73c-1.08 0-2.06-.46-2.94-1.2l.22-1.02.01-.04c.2-1.12.83-3 2.71-3 1.44 0 2.61 1.18 2.61 2.63 0 1.46-1.17 2.63-2.61 2.63zm0-7.55c-2.46 0-4.37 1.6-5.14 4.24-1.18-1.78-2.08-3.92-2.6-5.71H8.16v6.73c0 1.33-1.08 2.41-2.41 2.41s-2.41-1.08-2.41-2.41V4.71H.68v6.73c0 2.81 2.28 5.09 5.07 5.09 2.8 0 5.07-2.28 5.07-5.09v-1.13c.51 1.06 1.14 2.13 1.9 3.09l-1.61 7.6h2.72l1.17-5.5c1.02.65 2.2 1.04 3.56 1.04 2.9 0 5.26-2.37 5.26-5.27 0-2.91-2.36-5.09-5.26-5.09z" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.04 2a9.93 9.93 0 0 0-8.48 15.1L2 22l5.04-1.32a9.93 9.93 0 1 0 5-18.68zm0 18.14a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-2.99.78.8-2.91-.2-.3A8.22 8.22 0 1 1 12.04 20.14zm4.51-6.15c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.12-.17.25-.64.8-.78.97-.15.16-.29.18-.54.06a6.75 6.75 0 0 1-3.36-2.94c-.25-.44.25-.4.72-1.34.08-.17.04-.31-.02-.43-.06-.13-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.17 0-.43.06-.66.31-.22.25-.86.84-.86 2.05s.88 2.38 1 2.54c.13.17 1.73 2.64 4.2 3.7.59.25 1.04.4 1.4.52.59.18 1.12.16 1.54.1.47-.07 1.46-.6 1.67-1.17.2-.58.2-1.07.14-1.18-.06-.1-.23-.16-.47-.29z" />
        </svg>
      );
    case "phone":
      return <Phone className="w-4 h-4 shrink-0" />;
    case "email":
      return <Mail className="w-4 h-4 shrink-0" />;
    case "instagram":
      return (
        <svg
          className="w-4 h-4 shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "linkedin":
      return (
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.05 8.22C14.23 8.22 13.26 9.21 12.78 9.96V8.5H9.41C9.46 9.48 9.41 19.5 9.41 19.5H12.78V13.36C12.78 13.02 12.81 12.69 12.91 12.45C13.18 11.78 13.79 11.09 14.84 11.09C16.19 11.09 16.82 12.12 16.82 13.62V19.5H20.19V13.02H20.44Z" />
        </svg>
      );
    default:
      return (
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
          <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46a2.75 2.75 0 0 0-1.94 1.95C2 8.9 2 12 2 12s0 3.1.42 4.81a2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95C22 15.1 22 12 22 12s0-3.1-.42-4.81ZM10 15.1V8.9l5.2 3.1-5.2 3.1Z" />
        </svg>
      );
  }
}

