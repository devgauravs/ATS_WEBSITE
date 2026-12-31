import { SITE_CONFIG } from "@/lib/site-config";
import { cn } from "@/lib/utils";

interface SocialLinksProps {
  className?: string;
}

const iconButtonClass =
  "w-[34px] h-[34px] rounded-[9px] text-white flex items-center justify-center hover:-translate-y-0.5 hover:scale-105 hover:brightness-95 transition-all shadow-sm";

export function SocialLinks({ className }: SocialLinksProps) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <a
        href={SITE_CONFIG.socials.linkedin}
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
        className={cn(iconButtonClass, "bg-[#0A66C2]")}
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.05 8.22C14.23 8.22 13.26 9.21 12.78 9.96V8.5H9.41C9.46 9.48 9.41 19.5 9.41 19.5H12.78V13.36C12.78 13.02 12.81 12.69 12.91 12.45C13.18 11.78 13.79 11.09 14.84 11.09C16.19 11.09 16.82 12.12 16.82 13.62V19.5H20.19V13.02H20.44Z" />
        </svg>
      </a>
      <a
        href={SITE_CONFIG.socials.instagram}
        target="_blank"
        rel="noreferrer"
        aria-label="Instagram"
        className={cn(
          iconButtonClass,
          "bg-gradient-to-tr from-[#FDCB58] via-[#E1306C] to-[#9B2DEF]"
        )}
      >
        <svg
          className="w-4 h-4"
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
      </a>
      <a
        href={SITE_CONFIG.socials.facebook}
        target="_blank"
        rel="noreferrer"
        aria-label="Facebook"
        className={cn(iconButtonClass, "bg-[#1877F2]")}
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M13.5 22v-8.2h2.76l.41-3.2H13.5V8.56c0-.93.26-1.56 1.59-1.56h1.7V4.14c-.29-.04-1.3-.14-2.48-.14-2.45 0-4.13 1.5-4.13 4.24v2.36H7.4v3.2h2.78V22h3.32Z" />
        </svg>
      </a>
      <a
        href={SITE_CONFIG.socials.youtube}
        target="_blank"
        rel="noreferrer"
        aria-label="YouTube"
        className={cn(iconButtonClass, "bg-[#FF0000]")}
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46a2.75 2.75 0 0 0-1.94 1.95C2 8.9 2 12 2 12s0 3.1.42 4.81a2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95C22 15.1 22 12 22 12s0-3.1-.42-4.81ZM10 15.1V8.9l5.2 3.1-5.2 3.1Z" />
        </svg>
      </a>
    </div>
  );
}
