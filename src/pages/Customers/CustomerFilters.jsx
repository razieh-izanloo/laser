import { Search, Calendar, RotateCcw } from "lucide-react";

export default function CustomerFilters() {
  return (
    <div className="rounded-2xl bg-white border border-[#EDE7DC] p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-5">
        <div className="relative xl:col-span-2">
          <Search size={19} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#B4ADA1]" />
          <input
            placeholder="جستجوی نام یا شماره موبایل..."
            className="w-full h-13 h-[52px] rounded-xl bg-[#F7F4EF] pr-12 pl-4 outline-none border border-transparent focus:border-[#9C5B5E]/40 focus:bg-white transition"
          />
        </div>

        <select className="h-13 h-[52px] rounded-xl bg-[#F7F4EF] border border-transparent px-4 outline-none focus:border-[#9C5B5E]/40 focus:bg-white transition">
          <option>همه وضعیت‌ها</option>
          <option>فعال</option>
          <option>نیاز به مراجعه</option>
          <option>غیرفعال</option>
        </select>

        <div className="relative">
          <Calendar size={19} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#B4ADA1]" />
          <input
            type="date"
            className="w-full h-13 h-[52px] rounded-xl bg-[#F7F4EF] border border-transparent pr-12 px-4 outline-none focus:border-[#9C5B5E]/40 focus:bg-white transition"
          />
        </div>

        <button className="h-13 h-[52px] rounded-xl bg-[#a58284] hover:bg-[#3A342F] text-white font-bold flex items-center justify-center gap-3 transition">
          <RotateCcw size={17} />
          ریست فیلتر
        </button>
      </div>
    </div>
  );
}