import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  idSuffix?: string;
}

export function BrandLogo({ idSuffix = "main" }: BrandLogoProps) {
  return (
    <Link
      href="/"
      className={
        idSuffix === "header"
          ? "ats-header-logo inline-flex items-center shrink-0 transition-all"
          : "inline-flex items-center shrink-0"
      }
      aria-label="Arthtech Supports Home"
    >
      <Image
        src="/images/ATS_LOGO.png"
        alt="Arthtech Supports — Solution For Everyone"
        width={407}
        height={184}
        priority={idSuffix === "header"}
        className="h-[44px] sm:h-[50px] w-auto object-contain"
      />
    </Link>
  );
}
