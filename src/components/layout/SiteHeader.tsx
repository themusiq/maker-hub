"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Layers } from "lucide-react";
import { HUB_TOOLS } from "@/lib/tools";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-[#252820] bg-[#0F100D]/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-[#F4F1E8] transition-opacity hover:opacity-85"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#32372A] bg-[#161813] text-[#A8C18A]">
            <Layers className="h-4 w-4" strokeWidth={2} />
          </span>
          <span className="text-base font-semibold tracking-tight">
            maker-hub
          </span>
        </Link>

        <nav className="flex items-center gap-2 sm:gap-3" aria-label="주 메뉴">
          {HUB_TOOLS.map((tool) => {
            if (tool.status === "coming-soon") {
              return (
                <span
                  key={tool.id}
                  aria-disabled="true"
                  className="cursor-not-allowed select-none rounded-lg px-3 py-1.5 text-sm font-medium text-[#6B6E64]"
                >
                  {tool.navLabel}
                </span>
              );
            }

            const isActive =
              pathname === tool.href || pathname.startsWith(`${tool.href}/`);

            return (
              <Link
                key={tool.id}
                href={tool.href}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#20231B] text-[#F4F1E8] ring-1 ring-[#3A4030]"
                    : "text-[#B8B4A7] hover:bg-[#191C16] hover:text-[#F4F1E8]"
                }`}
              >
                {tool.navLabel}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
