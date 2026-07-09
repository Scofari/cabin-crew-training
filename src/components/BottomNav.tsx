"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems } from "@/lib/navigation";

export function BottomNav() {
  const pathname = usePathname();
  const primary = navItems.slice(0, 9);
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/96 px-2 py-2 shadow-[0_-12px_30px_rgba(15,42,67,0.08)] backdrop-blur lg:hidden" aria-label="Mobile navigation">
      <div className="grid grid-cols-5 gap-1">
        {primary.slice(0, 5).map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`focus-ring rounded-md px-1 py-2 text-center text-[11px] font-bold ${active ? "bg-academy-red text-white" : "text-slate-600"}`}
            >
              {item.short}
            </Link>
          );
        })}
      </div>
      <div className="mt-1 grid grid-cols-4 gap-1">
        {primary.slice(5).map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`focus-ring rounded-md px-1 py-2 text-center text-[11px] font-bold ${active ? "bg-academy-navy text-white" : "text-slate-600"}`}
            >
              {item.short}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
