"use client";
import { useState, useRef, type MouseEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, UserRound, ArrowRight } from "lucide-react";
import { navigation } from "@/shared/config/navigation";
import { ButtonLink } from "@/shared/ui/button";
import { SocialLinks } from "@/shared/ui/social-links";
import { useVinInputOnScreen } from "@/shared/lib/vin-input-visibility";
export function Header() {
  const [openPath, setOpenPath] = useState<string | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const vinInputOnScreen = useVinInputOnScreen();
  const open = openPath === pathname;
  const setOpen = (value: boolean) => setOpenPath(value ? pathname : null);
  // a hash link to the hash already in the URL does not scroll again,
  // so on the home page scroll to the VIN form explicitly
  const goToVinCheck = (event: MouseEvent<HTMLAnchorElement>) => {
    setOpen(false);
    const target = document.getElementById("vin-check");
    if (pathname !== "/" || !target) return;
    event.preventDefault();
    target.scrollIntoView({ block: "start" });
    if (window.location.hash !== "#vin-check") {
      window.history.replaceState(window.history.state, "", "#vin-check");
    }
  };
  return (
    <header
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
      className="sticky top-0 z-30 border-b border-line bg-white"
    >
      <div className="mx-auto flex h-[88px] max-w-[1200px] items-center justify-between gap-3 px-5 sm:gap-5 md:px-8">
        <Link
          href="/"
          aria-label="VINblick Startseite"
          onClick={() => setOpen(false)}
          className="relative h-[50px] w-[132px] shrink-0 overflow-hidden min-[360px]:h-[58px] min-[360px]:w-[154px]"
        >
          <Image
            src="/images/logo.png"
            alt="VINblick Fahrzeugcheck"
            fill
            sizes="154px"
            preload
            className="scale-[1.3] object-cover"
          />
        </Link>
        <nav
          aria-label="Hauptnavigation"
          className="hidden items-center gap-5 lg:flex"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={`text-xs font-semibold hover:text-brand ${pathname === item.href ? "text-brand" : "text-ink"}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3 sm:gap-4">
          <span className="text-xs font-semibold" lang="de">
            DE
          </span>
          <Link
            href="/konto"
            aria-label="Mein Konto"
            onClick={() => setOpen(false)}
            className="p-2 text-brand"
          >
            <UserRound size={23} strokeWidth={1.6} />
          </Link>
          <ButtonLink
            href="/#vin-check"
            onClick={goToVinCheck}
            className={`hidden min-h-10 px-4 py-2 text-xs sm:inline-flex ${vinInputOnScreen ? "sm:hidden" : ""}`}
          >
            VIN prüfen <ArrowRight size={14} />
          </ButtonLink>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Menü schließen" : "Menü öffnen"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="rounded-full border border-line p-2.5 text-brand lg:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile Navigation"
          className="absolute inset-x-0 top-full border-b border-line bg-white p-5 shadow-lg lg:hidden"
        >
          {[...navigation, { label: "FAQ", href: "/faq" }].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              aria-current={pathname === item.href ? "page" : undefined}
              className="block rounded-md px-3 py-3 font-semibold text-brand hover:bg-surface"
            >
              {item.label}
            </Link>
          ))}
          <ButtonLink
            href="/#vin-check"
            onClick={goToVinCheck}
            className="mt-3 w-full sm:hidden"
          >
            VIN prüfen <ArrowRight size={16} />
          </ButtonLink>
          <SocialLinks className="mt-4 border-t border-line px-3 pt-4" />
        </nav>
      ) : null}
    </header>
  );
}
