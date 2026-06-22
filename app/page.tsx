import Link from "next/link";
import grow from "@/assets/images/grow.png";
import PageShell from "@/components/PageShell";

export default function Page() {
  return (
    <PageShell
      eyebrow="Welcome"
      title="American Share"
      description="เว็บคำนวณเงินแชร์สำหรับแก๊งเพื่อน ช่วยหารเงินให้ลงตัว รวดเร็ว และดูผลลัพธ์ได้ทันที"
      primaryAction={
        <Link
          href="/moneyshareinput"
          className="rounded-full bg-blue-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          เริ่มคำนวณ
        </Link>
      }
      secondaryAction={
        <Link
          href="/moneyshareoutput?amount=1200&friends=3&moneyshare=400.00"
          className="rounded-full border border-slate-200 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-700"
        >
          ดูตัวอย่างผลลัพธ์
        </Link>
      }
      illustration={{ src: grow, alt: "Illustration of growth" }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-semibold text-blue-700">Step 1</p>
          <p className="mt-2 text-lg font-semibold text-slate-900">กรอกยอดเงิน</p>
          <p className="mt-1 text-sm leading-6 text-slate-600">ใส่จำนวนเงินที่ต้องการแชร์</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-semibold text-emerald-600">Step 2</p>
          <p className="mt-2 text-lg font-semibold text-slate-900">ดูผลลัพธ์</p>
          <p className="mt-1 text-sm leading-6 text-slate-600">รู้ทันทีว่าต้องจ่ายคนละเท่าไหร่</p>
        </div>
      </div>
    </PageShell>
  );
}
