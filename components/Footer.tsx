import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/80 px-6 py-5 text-center text-sm text-slate-500 sm:px-8">
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link href="/" className="transition hover:text-blue-700">
          หน้าแรก
        </Link>
        <Link href="/moneyshareinput" className="transition hover:text-blue-700">
          กรอกข้อมูล
        </Link>
        <Link href="/moneyshareoutput" className="transition hover:text-blue-700">
          ผลลัพธ์
        </Link>
      </div>

      <p className="mt-3">
        Copyright © 2026 - All rights reserved. Made with <span className="text-rose-500">❤️</span> by ben
      </p>
    </footer>
  );
}
