import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  idSuffix?: string;
}

export function BrandLogo({ idSuffix = "main" }: BrandLogoProps) {
  const isHeader = idSuffix === "header";

  return (
    <Link
      href="/"
      className={
        isHeader
          ? "ats-header-logo inline-flex items-center shrink-0 transition-all"
          : "inline-flex items-center shrink-0"
      }
      aria-label="Arthtech Supports Home"
    >
      <Image
        src="/images/ats_logo.gif"
        alt="Arthtech Supports — Solution For Everyone"
        width={512}
        height={341}
        unoptimized
        priority={isHeader}
        className="ats-logo-light h-[84px] sm:h-[94px] -my-5 w-auto object-contain"
      />
      <Image
        src="/images/ats_logo_dark.gif"
        alt="Arthtech Supports — Solution For Everyone"
        width={505}
        height={336}
        unoptimized
        priority={isHeader}
        className="ats-logo-dark h-[64px] sm:h-[72px] -my-2 w-auto object-contain"
      />
    </Link>
  );
}
