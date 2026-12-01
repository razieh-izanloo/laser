import { Eye, FileText, Trash2 } from "lucide-react";

import StatusBadge from "./StatusBadge";

export default function CustomerRow({ customer }) {
  return (
    <tr className="border-t border-[#F0ECE3] hover:bg-[#F7F4EF]/60 transition-all">
      <td className="py-5 px-4 w-[124px]">
            <h3 className="font-semibold text-[#262220] truncate">{customer.name}</h3>
      </td>

      <td className="text-center text-[#5C564E] whitespace-nowrap">{customer.phone}</td>

      <td className="text-center">
        <span className="inline-flex items-center justify-center min-w-10 px-3 py-1 rounded-full bg-[#F1E1E0] text-[#9C5B5E] font-bold">
          {customer.sessions}
        </span>
      </td>

      <td className="text-center whitespace-nowrap text-[#5C564E]">{customer.nextSession}</td>

      <td className="text-center">
        <StatusBadge status={customer.status} />
      </td>

      <td className="py-4 px-4">
        <div className="flex items-center justify-center gap-2">
          <button
            title="مشاهده پرونده"
            className="flex items-center gap-2 rounded-xl border border-[#EAD9D8] bg-[#FBF3F2] px-3 py-2 text-sm text-[#9C5B5E] hover:bg-[#9C5B5E] hover:text-white hover:border-[#9C5B5E] transition"
          >
            <Eye size={16} />
            <span className="hidden xl:inline">پرونده</span>
          </button>

          <button
            title="فرم ثبت‌نام"
            className="flex items-center gap-2 rounded-xl border border-[#E9E1CE] bg-[#FBF6EC] px-3 py-2 text-sm text-[#8C6B36] hover:bg-[#B08D57] hover:text-white hover:border-[#B08D57] transition"
          >
            <FileText size={16} />
            <span className="hidden xl:inline">فرم</span>
          </button>

          <button
            title="حذف"
            className="flex items-center gap-2 rounded-xl border border-[#F0D4CE] bg-[#FBF1EF] px-3 py-2 text-sm text-[#B1503F] hover:bg-[#B1503F] hover:text-white hover:border-[#B1503F] transition"
          >
            <Trash2 size={16} />
            <span className="hidden xl:inline">حذف</span>
          </button>
        </div>
      </td>
    </tr>
  );
}