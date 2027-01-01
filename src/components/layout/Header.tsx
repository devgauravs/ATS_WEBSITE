"use client";

import { useLayoutEffect } from "react";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { Navbar } from "@/components/layout/Navbar";
import { useNavigation } from "@/components/layout/NavigationProvider";
import { SocialIconMenu, ThemeToggle } from "@/components/shared";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { closeTransientMenus, toggleMobileMenu } from "@/store/slices/uiSlice";

function HeaderControls() {
  const { displayPathname } = useNavigation();
  const dispatch = useAppDispatch();
  const isMobileOpen = useAppSelector((state) => state.ui.isMobileMenuOpen);

  useLayoutEffect(() => {
    dispatch(closeTransientMenus());
  }, [displayPathname, dispatch]);

  return (
    <>
      <Navbar pathname={displayPathname} />

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        <ThemeToggle />

        <SocialIconMenu className="hidden sm:block shrink-0" />

        <button
          type="button"
          onClick={() => dispatch(toggleMobileMenu())}
          aria-label={isMobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileOpen}
          className="lg:hidden shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-[10px] border border-border-soft text-navy hover:bg-light-blue transition-colors cursor-pointer"
        >
          {isMobileOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      <MobileNavigation pathname={displayPathname} />
    </>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-50 h-[82px] bg-white/88 backdrop-blur-md border-b border-border-soft/80 shadow-[0_6px_24px_-16px_rgba(15,23,42,0.12)]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-4 lg:gap-6">
        <BrandLogo idSuffix="header" />
        <HeaderControls />
      </div>
    </header>
  );
}
