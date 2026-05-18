"use client";

import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export interface MobileNavigationLink {
  href: string;
  label: string;
}

interface MobileNavigationProps {
  links: MobileNavigationLink[];
}

export function MobileNavigation({ links }: MobileNavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const controlId = `mobile-menu-${useId().replace(/:/g, "")}`;

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="relative md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={controlId}
        aria-label="Toggle mobile menu"
        onClick={() => setIsOpen((current) => !current)}
        className="inline-flex items-center gap-2 rounded-[var(--radius-md)] border border-border bg-surface px-4 py-2 text-sm font-semibold text-foreground transition hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <span>Menu</span>
        <span aria-hidden="true" className="text-lg leading-none">
          {isOpen ? "×" : "☰"}
        </span>
      </button>

      <div
        id={controlId}
        className={cn(
          "absolute right-0 top-[calc(100%+0.75rem)] z-50 w-64 rounded-[var(--radius-lg)] border border-border bg-background/95 p-4 shadow-[0_18px_50px_rgba(2,12,19,0.52)] backdrop-blur",
          isOpen ? "block" : "hidden",
        )}
      >
        <nav aria-label="Mobile" className="w-full">
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block rounded-[var(--radius-sm)] px-3 py-2 text-sm font-semibold text-foreground transition hover:bg-surface hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
