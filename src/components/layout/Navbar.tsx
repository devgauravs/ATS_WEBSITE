"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { NAV_LINKS } from "@/lib/site-config";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setServicesDropdownOpen } from "@/store/slices/uiSlice";
import { cn } from "@/lib/utils";

interface NavbarProps {
  pathname: string | null;
}

export function Navbar({ pathname }: NavbarProps) {
  const dispatch = useAppDispatch();
  const dropdownOpen = useAppSelector(
    (state) => state.ui.isServicesDropdownOpen
  );

  const isActive = (href: string) => {
    if (!pathname) return false;
    return href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <nav aria-label="Primary navigation" className="hidden lg:block min-w-0">
      <ul className="flex items-center gap-1 xl:gap-2.5 2xl:gap-3.5 list-none">
        {NAV_LINKS.map((item) => {
          const active = isActive(item.href);
          const linkBase =
            "group relative inline-flex items-center gap-1 py-2 px-2.5 xl:px-3 rounded-full text-[13.5px] xl:text-[14.5px] whitespace-nowrap transition-all duration-250 hover:-translate-y-0.5 hover:bg-light-blue/75";
          const underline = (isLinkActive: boolean) => (
            <span
              className={cn(
                "pointer-events-none absolute left-2.5 xl:left-3 right-2.5 xl:right-3 bottom-0.5 h-[2.5px] rounded-full bg-brand-gradient origin-left transition-transform duration-300 ease-out",
                isLinkActive
                  ? "scale-x-100"
                  : "scale-x-0 group-hover:scale-x-100"
              )}
            />
          );

          if ("children" in item) {
            return (
              <li
                key={item.href}
                className="relative"
                onMouseEnter={() => dispatch(setServicesDropdownOpen(true))}
                onMouseLeave={() => dispatch(setServicesDropdownOpen(false))}
              >
                <Link
                  href={item.href}
                  prefetch
                  className={cn(
                    linkBase,
                    active
                      ? "font-semibold text-navy"
                      : "font-medium text-slate-700 hover:text-navy"
                  )}
                >
                  {item.label}
                  <ChevronDown
                    className={cn(
                      "w-3.5 h-3.5 transition-transform duration-200",
                      dropdownOpen && "rotate-180"
                    )}
                  />
                  {underline(active)}
                </Link>

                <div
                  className={cn(
                    "absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[240px] transition-all duration-200",
                    dropdownOpen
                      ? "opacity-100 translate-y-0 pointer-events-auto"
                      : "opacity-0 translate-y-1.5 pointer-events-none"
                  )}
                >
                  <div className="bg-white border border-border-soft rounded-[14px] p-2 shadow-[0_20px_44px_-12px_rgba(16,35,75,0.18)]">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        prefetch
                        onClick={() => dispatch(setServicesDropdownOpen(false))}
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-[9px] text-[13.5px] font-medium text-navy hover:bg-light-blue hover:text-primary hover:translate-x-1 transition-all duration-200"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-primary opacity-70 shrink-0" />
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </li>
            );
          }

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                prefetch
                className={cn(
                  linkBase,
                  active
                    ? "font-semibold text-navy"
                    : "font-medium text-slate-700 hover:text-navy"
                )}
              >
                {item.label}
                {underline(active)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
