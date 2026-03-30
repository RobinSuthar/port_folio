"use client";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/logo";
import { useScroll } from "@/hooks/use-scroll";
import { Button } from "@/components/ui/button";
import { MobileNav } from "@/components/mobile-nav";
import Link from "next/link";
import { Star } from "lucide-react";
import { redirect } from "next/navigation";

export const navLinks = [
  {
    label: "Resume",
    href: "/resume",
  },
  {
    label: "Blog",
    href: "/blog",
  },
  {
    label: "About",
    href: "#",
  },
];

export function Header() {
  const scrolled = useScroll(10);

  return (
    <div
      className={cn("sticky top-0 z-50 w-full border-transparent border-b", {
        "border-border bg-background/95 backdrop-blur-sm supports-backdrop-filter:bg-background/50":
          scrolled,
      })}
    >
      <nav className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-4">
        <Button
          onClick={() => {
            redirect("/");
          }}
          size={"sm"}
          variant={"outline"}
        >
          Me
        </Button>
        <div className="hidden items-center gap-2 md:flex">
          {navLinks.map((link) => (
            <Button asChild key={link.label} size="sm" variant="ghost">
              <a href={link.href}>{link.label}</a>
            </Button>
          ))}
          <Button
            size="sm"
            variant="outline"
            className="flex flex-row items-center"
          >
            Github
            <Star className="text-primary" />
          </Button>
        </div>
        <MobileNav />
      </nav>
    </div>
  );
}
