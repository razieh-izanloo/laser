import {
    Delete,
  Eye,
  FileText,
  Sparkles,
} from "lucide-react";

import StatusBadge from "./StatusBadge";

export default function CustomerRow({ customer }) {
  return (
    <tr className="border-t border-gray-100 hover:bg-violet-50/40 transition-all">

      {/* نام */}
      <td className="py-5 px-4 w-[240px]">

        <div className="flex items-center gap-3">

          <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white flex items-center justify-center font-bold shadow">

            {customer.name.charAt(0)}

          </div>

          <div className="min-w-0">

            <h3 className="font-semibold text-gray-800 truncate">
              {customer.name}
            </h3>

            <p className="text-xs text-gray-400 truncate">
              پرونده فعال
            </p>

          </div>

        </div>

      </td>

      {/* موبایل */}

      <td className="text-center text-gray-600 whitespace-nowrap">

        {customer.phone}

      </td>

      {/* جلسات */}

      <td className="text-center">

        <span className="inline-flex items-center justify-center min-w-10 px-3 py-1 rounded-full bg-violet-100 text-violet-700 font-bold">

          {customer.sessions}

        </span>

      </td>

      {/* نوبت بعد */}

      <td className="text-center whitespace-nowrap text-gray-600">

        {customer.nextSession}

      </td>

      {/* وضعیت */}

      <td className="text-center">

        <StatusBadge status={customer.status} />

      </td>

      {/* عملیات */}

      <td className="py-4 px-4">

        <div className="flex items-center justify-center gap-2">

          <button
            title="مشاهده پرونده"
            className="
              flex items-center gap-2
              rounded-xl
              border
              border-violet-200
              bg-violet-50
              px-3
              py-2
              text-sm
              text-violet-700
              hover:bg-violet-600
              hover:text-white
              transition
            "
          >
            <Eye size={16} />
            <span className="hidden xl:inline">
              پرونده
            </span>
          </button>

          <button
            title="فرم ثبت‌نام"
            className="
              flex items-center gap-2
              rounded-xl
              border
              border-sky-200
              bg-sky-50
              px-3
              py-2
              text-sm
              text-sky-700
              hover:bg-sky-600
              hover:text-white
              transition
            "
          >
            <FileText size={16} />
            <span className="hidden xl:inline">
              فرم
            </span>
          </button>

          <button
            title="ثبت جلسه"
            className="
              flex items-center gap-2
              rounded-xl
              border
              border-pink-200
              bg-pink-50
              px-3
              py-2
              text-sm
              text-pink-700
              hover:bg-pink-600
              hover:text-white
              transition
            "
          >
            <Delete size={16} />
            <span className="hidden xl:inline">
              حذف
            </span>
          </button>

        </div>

      </td>

    </tr>
  );
}