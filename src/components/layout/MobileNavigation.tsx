"use client";

import Link from "next/link";
import { SocialIconPills } from "@/components/shared";
import { Button } from "@/components/ui";
import { NAV_LINKS } from "@/lib/site-config";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setMobileMenuOpen } from "@/store/slices/uiSlice";
import { cn } from "@/lib/utils";

interface MobileNavigationProps {
  pathname: string | null;
}

export function MobileNavigation({ pathname }: MobileNavigationProps) {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((state) => state.ui.isMobileMenuOpen);

  if (!isOpen) return null;

  const isActive = (href: string) => {
    if (!pathname) return false;
    return href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);
  };

  const closeMenu = () => dispatch(setMobileMenuOpen(false));

  return (
    <div className="lg:hidden absolute top-full left-0 right-0 max-h-[calc(100dvh-82px)] overflow-y-auto bg-white border-b border-border-soft shadow-[0_20px_44px_-12px_rgba(16,35,75,0.16)] px-6 py-5">
      <ul className="flex flex-col gap-1 list-none">
        {NAV_LINKS.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={closeMenu}
              className={cn(
                "block px-3 py-2.5 rounded-[10px] text-[15px] transition-colors",
                isActive(item.href)
                  ? "bg-light-blue text-primary font-semibold"
                  : "text-navy font-medium hover:bg-light-blue"
              )}
            >
              {item.label}
            </Link>
            {"children" in item && (
              <ul className="mt-1 ml-4 flex flex-col gap-0.5 list-none border-l border-border-soft pl-3">
                {item.children.map((child) => (
                  <li key={child.href}>
                    <Link
                      href={child.href}
                      onClick={closeMenu}
                      className="block px-2 py-1.5 rounded-[8px] text-[13.5px] text-muted hover:text-primary hover:bg-light-blue/60 transition-colors"
                    >
                      {child.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
      <Button
        href="/quote"
        onClick={closeMenu}
        showArrow
        className="mt-4 w-full"
      >
        Get a Quote
      </Button>
      <div className="mt-5 pt-4 border-t border-border-soft">
        <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-muted mb-2.5">
          Connect With Us
        </p>
        <SocialIconPills onSelect={closeMenu} />
      </div>
    </div>
  );
}
