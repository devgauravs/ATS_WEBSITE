"use client";

import { Suspense, useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { Navbar } from "@/components/layout/Navbar";
import { SocialIconMenu, ThemeToggle } from "@/components/shared";
import { Button, Container } from "@/components/ui";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { closeTransientMenus, toggleMobileMenu } from "@/store/slices/uiSlice";

function HeaderControls({ pathname }: { pathname: string | null }) {
  const dispatch = useAppDispatch();
  const isMobileOpen = useAppSelector((state) => state.ui.isMobileMenuOpen);

  return (
    <>
      <Navbar pathname={pathname} />

      <div className="flex items-center gap-2.5 sm:gap-3">
        <ThemeToggle />

        <SocialIconMenu className="hidden sm:block" />

        <Button
          href="/quote"
          size="sm"
          showArrow
          className="hidden sm:inline-flex"
        >
          Get a Quote
        </Button>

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

      <MobileNavigation pathname={pathname} />
    </>
  );
}

function HeaderNav() {
  const pathname = usePathname();
  const dispatch = useAppDispatch();

  useLayoutEffect(() => {
    return () => {
      dispatch(closeTransientMenus());
    };
  }, [dispatch]);

  return <HeaderControls pathname={pathname} />;
}

export function Header() {
  return (
    <header className="sticky top-0 z-50 h-[82px] bg-white/92 backdrop-blur-md border-b border-border-soft/65">
      <Container className="h-full flex items-center justify-between gap-6">
        <BrandLogo idSuffix="header" />
        <Suspense fallback={<HeaderControls pathname={null} />}>
          <HeaderNav />
        </Suspense>
      </Container>
    </header>
  );
}
