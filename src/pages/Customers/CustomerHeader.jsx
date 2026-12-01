import { UserPlus, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export default function CustomerHeader() {
  return (
    <div className="rounded-2xl bg-[#a58284] p-8 relative overflow-hidden">
      <svg className="absolute -left-10 -bottom-10 opacity-[0.06]" width="220" height="220" viewBox="0 0 220 220">
        <circle cx="110" cy="110" r="108" stroke="#F4ECDC" strokeWidth="1.5" fill="none" />
        <circle cx="110" cy="110" r="76" stroke="#F4ECDC" strokeWidth="1.5" fill="none" />
      </svg>

      <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
            <Sparkles className="text-[#C97D74]" size={26} />
          </div>

          <div>
            <h1 className="text-3xl font-black text-white">زیباجویان</h1>
            <p className="text-white/60 mt-1">مدیریت اطلاعات، پرونده و جلسات زیباجویان</p>
          </div>
        </div>

        <Link
          to="/addCustomer"
          className="h-13 h-[52px] px-7 rounded-xl bg-white text-[#262220] font-bold flex items-center gap-3 hover:bg-[#F4ECDC] transition"
        >
          <UserPlus size={20} />
          افزودن زیباجوی جدید
        </Link>
      </div>
    </div>
  );
}