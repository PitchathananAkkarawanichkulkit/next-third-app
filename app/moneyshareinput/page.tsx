import Image from "next/image";
import grow from "@/assets/images/grow.png";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <div className="flex flex-col items-center w-full">
      <h1 className="text-4xl font-bold text-center mt-10 text-blue-600">
        American Share แชร์เงินกันเถอะ
      </h1>

      <h2 className="text-2xl font-semibold text-center mt-5 text-gray-700">
        (ป้อนข้อมูลเพื่อคำนวณเงินที่ต้องจ่ายให้เพื่อนในกลุ่มของคุณ)
      </h2>
      <Image src={grow} alt="Grow" className="w-1/2 mt-10" />

      <div className="mt-10 w-3/5 px-4">
        <label className="block text-lg font-medium text-gray-700 mb-2">
          ป้อนเงิน
        </label>
        <input
          type="number"
          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="จำนวนเงิน"
        />

        <label className="block text-lg font-medium text-gray-700 mb-2">
          ป้อนจำนวนเพื่อน
        </label>
        <input
          type="number"
          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="จำนวนเพื่อน"
        />

        <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-5">
          คำนวณ
        </button>
      </div>
      <Footer />
    </div>
  );
}
