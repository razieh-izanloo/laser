import {
  Search,
  Calendar,
  Filter,
  RotateCcw,
} from "lucide-react";

export default function CustomerFilters() {
  return (
    <div
      className="
      rounded-[30px]
      bg-white/70
      backdrop-blur-xl
      border
      border-white/60
      shadow-xl
      p-6
    "
    >
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-5">

        {/* Search */}

        <div className="relative xl:col-span-2">

          <Search
            size={20}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            placeholder="جستجوی نام یا شماره موبایل..."
            className="
            w-full
            h-14
            rounded-2xl
            bg-gray-50
            pr-12
            pl-4
            outline-none
            border
            border-gray-100
            focus:border-violet-400
            transition
          "
          />

        </div>

        {/* Status */}

        <select
          className="
          h-14
          rounded-2xl
          bg-gray-50
          border
          border-gray-100
          px-4
          outline-none
        "
        >
          <option>همه وضعیت‌ها</option>
          <option>فعال</option>
          <option>نیاز به مراجعه</option>
          <option>غیرفعال</option>
        </select>

        {/* Date */}

        <div className="relative">

          <Calendar
            size={20}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="date"
            className="
            w-full
            h-14
            rounded-2xl
            bg-gray-50
            border
            border-gray-100
            pr-12
            px-4
            outline-none
          "
          />

        </div>

        {/* Reset */}

        <button
          className="
          h-14
          rounded-2xl
          bg-gradient-to-r
          from-violet-600
          to-fuchsia-500
          text-white
          font-bold
          flex
          items-center
          justify-center
          gap-3
          hover:scale-105
          transition
        "
        >
          <RotateCcw size={18} />

          ریست فیلتر

        </button>

      </div>
    </div>
  );
}