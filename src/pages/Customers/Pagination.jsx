import { ChevronRight, ChevronLeft } from "lucide-react";

export default function Pagination() {
  return (
    <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-5">
      <p className="text-[#8B8479] text-sm">نمایش 1 تا 10 از 245 زیباجو</p>

      <div className="flex items-center gap-2">
        <button className="w-11 h-11 rounded-xl bg-white border border-[#EDE7DC] hover:bg-[#F7F4EF] transition">
          <ChevronRight className="mx-auto" size={19} />
        </button>

        <button className="w-11 h-11 rounded-xl bg-[#9C5B5E] text-white font-medium">
          1
        </button>

        <button className="w-11 h-11 rounded-xl bg-white border border-[#EDE7DC] hover:bg-[#F7F4EF] transition">
          2
        </button>

        <button className="w-11 h-11 rounded-xl bg-white border border-[#EDE7DC] hover:bg-[#F7F4EF] transition">
          3
        </button>

        <button className="w-11 h-11 rounded-xl bg-white border border-[#EDE7DC] hover:bg-[#F7F4EF] transition">
          4
        </button>

        <button className="w-11 h-11 rounded-xl bg-white border border-[#EDE7DC] hover:bg-[#F7F4EF] transition">
          <ChevronLeft className="mx-auto" size={19} />
        </button>
      </div>
    </div>
  );
}