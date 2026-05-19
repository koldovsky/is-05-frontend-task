"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";
import { NavLink } from "@/components/ui/nav-link";
import { SocialIconLink } from "@/components/ui/social-icon-link";
import type { NavItem, SocialLink } from "@/components/sections/figmaland-data";

export type MobileNavSheetProps = {
  navItems: NavItem[];
  socialLinks: SocialLink[];
};

const focusableSelector =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function MobileNavSheet({
  navItems,
  socialLinks,
}: MobileNavSheetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  function closeSheet() {
    setIsOpen(false);
    triggerRef.current?.focus();
  }

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const panel = panelRef.current;
    const focusableElements = Array.from(
      panel?.querySelectorAll<HTMLElement>(focusableSelector) ?? [],
    );
    focusableElements[0]?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeSheet();
        return;
      }

      if (event.key !== "Tab" || focusableElements.length === 0) {
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      }

      if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <div className="xl:hidden">
      <button
        ref={triggerRef}
        type="button"
        className="inline-flex size-10 items-center justify-center rounded-full text-brand-ink-inverse transition-colors hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
        aria-controls={panelId}
        aria-expanded={isOpen}
        aria-label="Open navigation menu"
        onClick={() => setIsOpen(true)}
      >
        <MenuIcon className="size-6" />
      </button>

      {isOpen ? (
        <>
          <button
            type="button"
            className="fixed inset-0 z-50 bg-brand-surface-dark/80 transition-opacity"
            aria-label="Close navigation menu"
            tabIndex={-1}
            onClick={closeSheet}
          />

          <div
            ref={panelRef}
            id={panelId}
            className="fixed right-0 top-0 z-50 flex h-dvh w-full max-w-sm flex-col gap-8 bg-brand-surface p-6 text-brand-ink shadow-brand-card transition-transform xl:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="flex items-center justify-between">
              <p className="font-brand-display text-brand-h3">Menu</p>
              <button
                type="button"
                className="inline-flex size-10 items-center justify-center rounded-full text-brand-ink transition-colors hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
                aria-label="Close navigation menu"
                onClick={closeSheet}
              >
                <CloseIcon className="size-6" />
              </button>
            </div>

            <nav aria-label="Mobile primary navigation">
              <ul className="flex flex-col gap-4">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <NavLink
                      href={item.href}
                      className="block py-2 text-brand-h3"
                      onClick={closeSheet}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <nav className="mt-auto flex gap-4" aria-label="Social links">
              {socialLinks.map((link) => (
                <SocialIconLink
                  key={link.kind}
                  href={link.href}
                  kind={link.kind}
                />
              ))}
            </nav>
          </div>
        </>
      ) : null}
    </div>
  );
}
