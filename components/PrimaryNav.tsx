"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "หน้าแรก" },
  { href: "/moneyshareinput", label: "กรอกข้อมูล" },
  { href: "/moneyshareoutput", label: "ผลลัพธ์" },
];

export default function PrimaryNav() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-wrap gap-2">
      {links.map((link) => {
        const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);

        return (
          <Link
            key={link.href}
            href={link.href}
            className={[
              "rounded-full border px-4 py-2 text-sm font-medium transition",
              active
                ? "border-blue-600 bg-blue-600 text-white shadow-sm"
                : "border-slate-200 bg-white/90 text-slate-600 hover:border-blue-300 hover:text-blue-700",
            ].join(" ")}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
