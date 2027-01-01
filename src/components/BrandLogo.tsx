import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  idSuffix?: string;
}

function FooterTagline() {
  return (
    <span className="mt-1 flex w-full items-center justify-center gap-1.5 text-[8px] sm:text-[8.5px] font-bold uppercase tracking-[0.09em] text-navy/90 leading-none whitespace-nowrap">
      <span aria-hidden="true" className="h-px flex-1 bg-current opacity-45" />
      <span>Solutions For Everyone</span>
      <span aria-hidden="true" className="h-px flex-1 bg-current opacity-45" />
    </span>
  );
}

export function BrandLogo({ idSuffix = "main" }: BrandLogoProps) {
  const isHeader = idSuffix === "header";

  if (!isHeader) {
    return (
      <Link
        href="/"
        className="ats-footer-logo inline-flex flex-col items-stretch shrink-0 transition-all"
        aria-label="Arthtech Supports Home"
      >
        <Image
          src="/images/ats-footer-light.png"
          alt="ArthTech Supports"
          width={800}
          height={411}
          className="ats-brand-logo ats-logo-light h-[76px] sm:h-[84px] w-auto object-contain"
        />
        <Image
          src="/images/ats-footer-clean-dark.png"
          alt="ArthTech Supports"
          width={800}
          height={411}
          className="ats-brand-logo ats-logo-dark h-[76px] sm:h-[84px] w-auto object-contain"
        />
        <FooterTagline />
      </Link>
    );
  }

  return (
    <Link
      href="/"
      className="ats-header-logo inline-flex items-center shrink-0 transition-all"
      aria-label="Arthtech Supports Home"
    >
      <Image
        src="/images/ats-emblem-light.png"
        alt="ATS"
        width={800}
        height={296}
        priority
        className="ats-brand-logo ats-logo-light h-[40px] sm:h-[46px] w-auto object-contain"
      />
      <Image
        src="/images/ats-emblem-dark.png"
        alt="ATS"
        width={800}
        height={296}
        priority
        className="ats-brand-logo ats-logo-dark h-[40px] sm:h-[46px] w-auto object-contain"
      />
    </Link>
  );
}
