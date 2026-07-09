import type { Metadata, Viewport } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import "./globals.css";
import { BottomNav } from "@/components/BottomNav";
import { PwaRegister } from "@/components/PwaRegister";
import { primaryNavItems, secondaryNavItems } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Cabin Crew Academy",
  description: "Emirates-style preparation for international cabin crew English, safety vocabulary, service, and interview practice.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    title: "Crew Academy",
    statusBarStyle: "default"
  }
};

export const viewport: Viewport = {
  themeColor: "#9f1239",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen pb-24 md:pb-0">
          <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
            <div className="mx-auto flex max-w-7xl items-center gap-6 px-4 py-3">
              <Link href="/" className="focus-ring shrink-0 rounded-md">
                <span className="block text-base font-black leading-tight text-academy-red sm:text-lg">Cabin Crew Academy</span>
                <span className="hidden text-xs font-medium text-slate-600 sm:block">International cabin crew preparation</span>
              </Link>
              <nav className="hidden min-w-0 flex-1 items-center justify-end gap-1 lg:flex" aria-label="Primary navigation">
                {primaryNavItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="focus-ring whitespace-nowrap rounded-md px-3 py-2 text-sm font-bold text-slate-700 hover:bg-rose-50 hover:text-academy-red"
                  >
                    {item.label}
                  </Link>
                ))}
                <details className="group relative">
                  <summary className="focus-ring flex cursor-pointer list-none items-center gap-1 rounded-md px-3 py-2 text-sm font-bold text-slate-700 hover:bg-rose-50 hover:text-academy-red">
                    More
                    <span className="text-xs transition group-open:rotate-180">v</span>
                  </summary>
                  <div className="absolute right-0 mt-2 max-h-96 w-56 overflow-y-auto rounded-lg border border-slate-200 bg-white p-2 shadow-soft">
                    {secondaryNavItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="focus-ring block rounded-md px-3 py-2 text-sm font-bold text-slate-700 hover:bg-rose-50 hover:text-academy-red"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </details>
              </nav>
            </div>
          </header>
          <main className="mx-auto max-w-7xl px-4 py-5 sm:py-8">{children}</main>
          <footer className="mx-auto max-w-7xl px-4 pb-8 pt-2 text-sm text-slate-600">
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
              This app is for vocabulary and preparation only. Always follow official airline training, aircraft manuals, and instructor guidance.
            </div>
          </footer>
          <BottomNav />
          <PwaRegister />
        </div>
      </body>
    </html>
  );
}
