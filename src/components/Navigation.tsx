"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { SignalText } from "./SignalText";

interface NavigationProps {
  brandName: string;
  links: { label: string; href: string }[];
  ctaLabel: string;
  ctaHref: string;
  isSubpage?: boolean;
}

export function Navigation({
  brandName,
  links,
  ctaLabel,
  ctaHref,
  isSubpage = false,
}: NavigationProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 140 && y > lastScrollY.current + 6) {
        setHidden(true);
      } else if (y < lastScrollY.current - 6 || y < 80) {
        setHidden(false);
      }
      lastScrollY.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const prefix = isSubpage ? "/" : "";

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header
        className="navigation refined-navigation glass-navigation"
        data-hidden={hidden && !menuOpen}
        onFocusCapture={() => setHidden(false)}
      >
        <a
          className="wordmark"
          href={isSubpage ? "/" : "#top"}
          aria-label={brandName}
          onClick={() => setMenuOpen(false)}
        >
          <span className="nav-identity">
            <span>{brandName}</span>
          </span>
        </a>

        <nav
          className={menuOpen ? "nav-links is-open" : "nav-links"}
          aria-label="Main navigation"
          id="main-nav"
        >
          {links.map((item) => {
            const target = item.href.startsWith("#")
              ? `${prefix}${item.href}`
              : item.href;
            return (
              <a
                key={item.href}
                className="nav-destination"
                href={target}
                aria-current={activeHash === item.href ? "location" : undefined}
                onClick={() => {
                  setMenuOpen(false);
                  setActiveHash(item.href);
                }}
              >
                <SignalText>{item.label}</SignalText>
                <span className="nav-mobile-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            );
          })}

          <a
            className="nav-contact"
            href={ctaHref.startsWith("#") ? `${prefix}${ctaHref}` : ctaHref}
            onClick={() => setMenuOpen(false)}
          >
            <SignalText>{ctaLabel}</SignalText>
            <ArrowUpRight size={16} />
          </a>
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span>{menuOpen ? "Close" : "Menu"}</span>
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </header>
    </>
  );
}
