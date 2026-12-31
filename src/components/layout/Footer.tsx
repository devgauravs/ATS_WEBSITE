import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { SocialLinks } from "@/components/shared";
import { Container } from "@/components/ui";
import {
  FOOTER_QUICK_LINKS,
  FOOTER_SERVICES,
  LEGAL_LINKS,
  SITE_CONFIG,
} from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#F4F7FC] to-[#E8EFF9] border-t border-border-soft pt-14">
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.85fr_1fr_1.15fr] gap-10 lg:gap-12 pb-11">
          <div>
            <BrandLogo idSuffix="footer" />
            <p className="text-[14px] leading-[22px] text-muted mt-3.5 max-w-[240px]">
              {SITE_CONFIG.tagline}
            </p>
            <SocialLinks className="mt-5" />
          </div>

          <div>
            <h4 className="text-[15.5px] font-bold text-navy mb-4">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2.5 list-none">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[14px] text-slate-600 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[15.5px] font-bold text-navy mb-4">
              Our Services
            </h4>
            <ul className="flex flex-col gap-2.5 list-none">
              {FOOTER_SERVICES.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[14px] text-slate-600 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[15.5px] font-bold text-navy mb-4">
              Get in Touch
            </h4>
            <ul className="flex flex-col gap-3 list-none">
              <li className="flex items-start gap-2.5 text-[14px] text-slate-600">
                <Mail className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-primary transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-[14px] text-slate-600">
                <Phone className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="hover:text-primary transition-colors"
                >
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-[14px] text-slate-600">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border-soft py-4.5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[13px] text-muted">
          <span>© 2018 - 2027 {SITE_CONFIG.name}. All rights reserved.</span>
          <div className="flex items-center flex-wrap justify-center gap-3.5">
            {LEGAL_LINKS.map((link, index) => (
              <span
                key={link.href}
                className="inline-flex items-center gap-3.5"
              >
                {index > 0 && <span aria-hidden="true">|</span>}
                <Link
                  href={link.href}
                  className="hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              </span>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
