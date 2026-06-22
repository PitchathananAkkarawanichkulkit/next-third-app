import Link from "next/link";
import PageShell from "@/components/PageShell";

type SearchParams = Promise<{
  amount?: string;
  friends?: string;
  moneyshare?: string;
}>;

function formatCurrency(value: number) {
  return new Intl.NumberFormat("th-TH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export default async function Page({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const amountValue = Number(params.amount);
  const friendsValue = Number(params.friends);
  const moneyshareValue = Number(params.moneyshare);

  const hasValidData =
    params.amount !== undefined &&
    params.friends !== undefined &&
    params.moneyshare !== undefined &&
    !Number.isNaN(amountValue) &&
    !Number.isNaN(friendsValue) &&
    !Number.isNaN(moneyshareValue);

  return (
    <PageShell
      eyebrow="Step 2"
      title="ผลลัพธ์การแชร์เงิน"
      description="หน้านี้จะแสดงจำนวนเงินทั้งหมด จำนวนเพื่อน และเงินที่แต่ละคนต้องจ่าย"
      primaryAction={
        <Link
          href="/moneyshareinput"
          className="rounded-full bg-blue-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          คำนวณใหม่
        </Link>
      }
      secondaryAction={
        <Link
          href="/"
          className="rounded-full border border-slate-200 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-700"
        >
          กลับหน้าแรก
        </Link>
      }
    >
      <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)] sm:p-8">
        {hasValidData ? (
          <>
            <div className="rounded-3xl bg-gradient-to-br from-emerald-50 to-blue-50 p-5 ring-1 ring-emerald-100">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-600">
                ผลสรุป
              </p>
              <p className="mt-2 text-3xl font-bold text-slate-900">
                {formatCurrency(moneyshareValue)} บาท/คน
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                จากยอดรวม {formatCurrency(amountValue)} บาท หารด้วย {friendsValue} คน
              </p>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm text-slate-500">ยอดรวม</p>
                <p className="mt-1 text-xl font-semibold text-slate-900">
                  {formatCurrency(amountValue)} บาท
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm text-slate-500">จำนวนเพื่อน</p>
                <p className="mt-1 text-xl font-semibold text-slate-900">
                  {friendsValue} คน
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm text-slate-500">ต่อคน</p>
                <p className="mt-1 text-xl font-semibold text-blue-600">
                  {formatCurrency(moneyshareValue)} บาท
                </p>
              </div>
            </div>
          </>
        ) : (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-6 text-left">
            <p className="text-2xl font-bold text-slate-900">ยังไม่มีข้อมูลสำหรับคำนวณ</p>
            <p className="mt-3 text-base leading-7 text-slate-600">
              กรุณาไปที่หน้ากรอกข้อมูล แล้วใส่ยอดเงินกับจำนวนเพื่อนก่อน ระบบจะพาคุณมาหน้านี้พร้อมผลลัพธ์ทันที
            </p>
          </div>
        )}
      </div>
    </PageShell>
  );
}
