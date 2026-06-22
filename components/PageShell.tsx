import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import PrimaryNav from "@/components/PrimaryNav";

type PageShellProps = {
  eyebrow: string;
  title: string;
  description: string;
  primaryAction?: ReactNode;
  secondaryAction?: ReactNode;
  children: ReactNode;
  illustration?: {
    src: string | StaticImageData;
    alt: string;
  };
};

export default function PageShell({
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
  children,
  illustration,
}: PageShellProps) {
  return (
    <main className="relative min-h-screen overflow-hidden px-4 py-4 sm:px-6 lg:px-8 lg:py-6">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-5rem] top-[-5rem] h-72 w-72 rounded-full bg-sky-300/20 blur-3xl" />
        <div className="absolute right-[-4rem] top-24 h-80 w-80 rounded-full bg-indigo-300/20 blur-3xl" />
        <div className="absolute bottom-[-6rem] left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-200/30 blur-3xl" />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100vh-2rem)] max-w-6xl flex-col overflow-hidden rounded-[2rem] border border-white/70 bg-white/75 shadow-[0_24px_90px_rgba(15,23,42,0.14)] backdrop-blur-xl">
        <header className="flex flex-col gap-4 border-b border-slate-200/80 px-6 py-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-lg font-bold text-white shadow-lg shadow-blue-500/25">
              AS
            </span>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
                American Share
              </p>
              <p className="text-sm text-slate-500">แชร์เงินให้ลงตัวในไม่กี่คลิก</p>
            </div>
          </Link>

          <PrimaryNav />
        </header>

        <section className="grid flex-1 gap-8 px-6 py-8 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:px-10 lg:py-10">
          <div className="flex flex-col gap-6">
            <span className="w-fit rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              {eyebrow}
            </span>

            <div className="space-y-4">
              <h1 className="max-w-xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                {title}
              </h1>
              <p className="max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
                {description}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {primaryAction}
              {secondaryAction}
            </div>
          </div>

          <div className="flex items-center justify-center">
            <div className="w-full max-w-2xl">{children}</div>
          </div>
        </section>

        {illustration ? (
          <div className="border-t border-slate-200/80 px-6 py-6 sm:px-8">
            <div className="overflow-hidden rounded-[1.5rem] border border-slate-200 bg-gradient-to-br from-slate-50 to-blue-50 p-4 shadow-inner">
              <Image
                src={illustration.src}
                alt={illustration.alt}
                width={960}
                height={480}
                className="h-auto w-full rounded-[1rem] object-cover"
              />
            </div>
          </div>
        ) : null}

        <Footer />
      </div>
    </main>
  );
}
