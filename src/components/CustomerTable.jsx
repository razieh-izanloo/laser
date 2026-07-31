import {
  Eye,
  Search,
  PlusCircle,
  Phone,
} from "lucide-react";

const customers = [
  {
    id: 1,
    name: "نگین احمدی",
    phone: "09121234567",
    sessions: 6,
    lastVisit: "1404/03/18",
    status: "فعال",
  },
  {
    id: 2,
    name: "سارا محمدی",
    phone: "09190000000",
    sessions: 3,
    lastVisit: "1404/03/15",
    status: "درحال درمان",
  },
  {
    id: 3,
    name: "الهام رضایی",
    phone: "09351111111",
    sessions: 8,
    lastVisit: "1404/03/10",
    status: "پایان درمان",
  },
];

const badge = (status) => {
  switch (status) {
    case "فعال":
      return "bg-emerald-100 text-emerald-700";

    case "درحال درمان":
      return "bg-violet-100 text-violet-700";

    default:
      return "bg-gray-100 text-gray-600";
  }
};

export default function CustomerTable() {
  return (
    <div className="rounded-3xl bg-white/70 backdrop-blur-xl border border-white/40 shadow-xl overflow-hidden">

      {/* Header */}

      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 p-6">

        <div>

          <h2 className="text-xl font-bold text-gray-800">
            زیباجویان
          </h2>

          <p className="text-gray-400 text-sm mt-1">
            آخرین مراجعه‌کنندگان مرکز
          </p>

        </div>

        <div className="relative w-full lg:w-80">

          <Search
            size={18}
            className="absolute top-3 right-3 text-gray-400"
          />

          <input
            type="text"
            placeholder="جستجوی زیباجو..."
            className="w-full h-11 rounded-2xl border border-gray-200 bg-white pl-4 pr-10 outline-none focus:ring-2 focus:ring-violet-300"
          />

        </div>

      </div>

      {/* Desktop */}

      <div className="hidden lg:block overflow-x-auto">

        <table className="w-full">

          <thead>

            <tr className="bg-violet-50 text-gray-600">

              <th className="py-4">نام</th>

              <th>شماره تماس</th>

              <th>جلسات</th>

              <th>آخرین مراجعه</th>

              <th>وضعیت</th>

              <th>عملیات</th>

            </tr>

          </thead>

          <tbody>

            {customers.map((customer) => (

              <tr
                key={customer.id}
                className="border-b last:border-none hover:bg-violet-50/40 transition"
              >

                <td className="py-5 font-semibold">

                  <div className="flex items-center gap-3">

                    <div className="w-11 h-11 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white flex items-center justify-center font-bold">

                      {customer.name.charAt(0)}

                    </div>

                    {customer.name}

                  </div>

                </td>

                <td>

                  <div className="flex items-center gap-2">

                    <Phone size={16} />

                    {customer.phone}

                  </div>

                </td>

                <td>{customer.sessions}</td>

                <td>{customer.lastVisit}</td>

                <td>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${badge(
                      customer.status
                    )}`}
                  >
                    {customer.status}
                  </span>

                </td>

                <td>

                  <div className="flex gap-2 justify-center">

                    <button className="w-10 h-10 rounded-xl bg-violet-100 hover:bg-violet-200 flex items-center justify-center">

                      <Eye size={18} />

                    </button>

                    <button className="w-10 h-10 rounded-xl bg-emerald-100 hover:bg-emerald-200 flex items-center justify-center">

                      <PlusCircle size={18} />

                    </button>

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      {/* Mobile */}

      <div className="lg:hidden p-4 space-y-4">

        {customers.map((customer) => (

          <div
            key={customer.id}
            className="rounded-2xl border bg-white p-4 shadow-sm"
          >

            <div className="flex items-center justify-between">

              <h3 className="font-bold">
                {customer.name}
              </h3>

              <span
                className={`px-3 py-1 rounded-full text-xs ${badge(
                  customer.status
                )}`}
              >
                {customer.status}
              </span>

            </div>

            <div className="mt-3 text-sm text-gray-500 space-y-2">

              <p>
                📱 {customer.phone}
              </p>

              <p>
                جلسات: {customer.sessions}
              </p>

              <p>
                آخرین مراجعه: {customer.lastVisit}
              </p>

            </div>

            <div className="flex gap-3 mt-5">

              <button className="flex-1 h-11 rounded-xl bg-violet-600 text-white">

                مشاهده

              </button>

              <button className="flex-1 h-11 rounded-xl bg-emerald-500 text-white">

                ثبت جلسه

              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}