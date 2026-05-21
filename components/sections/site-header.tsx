"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, Search } from "lucide-react";

import { UifryLogo } from "@/components/landing/uifry-logo";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { NAV_ITEMS } from "@/lib/landing/constants";
import { cn } from "@/lib/utils";

function NavLinks({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  return (
    <ul className={cn("flex flex-col gap-1 md:flex-row md:items-center md:gap-2", className)}>
      {NAV_ITEMS.map((item) => (
        <li key={item.label}>
          <Link
            href={item.href}
            onClick={onNavigate}
            className="inline-flex items-center gap-1 rounded-md px-3.5 py-1.5 text-base font-medium text-foreground transition-colors hover:text-foreground/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {item.label}
            <ChevronDown className="size-4 opacity-70" aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="px-page flex h-[84px] items-center justify-between gap-4">
        <Link href="/" className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <UifryLogo />
        </Link>

        <nav className="hidden flex-1 justify-center lg:flex" aria-label="Main">
          <NavLinks />
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button variant="brand-outline" size="sm" className="h-10 px-3.5">
            Get Demo
          </Button>
          <Button variant="brand-ghost" size="sm" className="h-10 px-3.5">
            Contact Sales
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-foreground"
            aria-label="Search"
          >
            <Search className="size-5" />
          </Button>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-full max-w-sm border-border bg-background">
            <SheetHeader>
              <SheetTitle className="text-left">
                <UifryLogo />
              </SheetTitle>
            </SheetHeader>
            <nav className="mt-8 flex flex-col gap-6" aria-label="Mobile">
              <NavLinks onNavigate={() => setOpen(false)} />
              <Separator />
              <div className="flex flex-col gap-3">
                <Button variant="brand-outline" className="w-full">
                  Get Demo
                </Button>
                <Button variant="brand-ghost" className="w-full justify-start px-0">
                  Contact Sales
                </Button>
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
