import { Eye, Search, PlusCircle, Phone } from "lucide-react";

const customers = [
  { id: 1, name: "نگین احمدی", phone: "09121234567", sessions: 6, lastVisit: "1404/03/18", status: "فعال" },
  { id: 2, name: "سارا محمدی", phone: "09190000000", sessions: 3, lastVisit: "1404/03/15", status: "درحال درمان" },
  { id: 3, name: "الهام رضایی", phone: "09351111111", sessions: 8, lastVisit: "1404/03/10", status: "پایان درمان" },
];

const badge = (status) => {
  switch (status) {
    case "فعال":
      return "bg-[#E8EEE4] text-[#587E52]";
    case "درحال درمان":
      return "bg-[#F1E1E0] text-[#9C5B5E]";
    default:
      return "bg-[#F0EDE7] text-[#8B8479]";
  }
};

export default function CustomerTable() {
  return (
    <div className="rounded-2xl bg-white border border-[#EDE7DC] overflow-hidden">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 p-6">
        <div>
          <h2 className="text-xl font-bold text-[#262220]">زیباجویان</h2>
          <p className="text-[#B4ADA1] text-sm mt-1">آخرین مراجعه‌کنندگان مرکز</p>
        </div>

        <div className="relative w-full lg:w-80">
          <Search size={18} className="absolute top-3 right-3 text-[#B4ADA1]" />
          <input
            type="text"
            placeholder="جستجوی زیباجو..."
            className="w-full h-11 rounded-xl border border-[#EDE7DC] bg-[#F7F4EF] pl-4 pr-10 outline-none focus:ring-2 focus:ring-[#9C5B5E]/20 focus:bg-white transition"
          />
        </div>
      </div>

      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-[#F7F4EF] text-[#8B8479] text-sm">
              <th className="py-4 font-medium">نام</th>
              <th className="font-medium">شماره تماس</th>
              <th className="font-medium">جلسات</th>
              <th className="font-medium">آخرین مراجعه</th>
              <th className="font-medium">وضعیت</th>
              <th className="font-medium">عملیات</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer) => (
              <tr key={customer.id} className="border-b border-[#F0ECE3] last:border-none hover:bg-[#F7F4EF]/60 transition">
                <td className="py-5 font-semibold text-[#262220]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#9C5B5E] text-white flex items-center justify-center font-bold text-sm">
                      {customer.name.charAt(0)}
                    </div>
                    {customer.name}
                  </div>
                </td>
                <td className="text-[#5C564E]">
                  <div className="flex items-center gap-2">
                    <Phone size={15} />
                    {customer.phone}
                  </div>
                </td>
                <td className="text-[#5C564E]">{customer.sessions}</td>
                <td className="text-[#5C564E]">{customer.lastVisit}</td>
                <td>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${badge(customer.status)}`}>
                    {customer.status}
                  </span>
                </td>
                <td>
                  <div className="flex gap-2 justify-center">
                    <button className="w-9 h-9 rounded-lg bg-[#F7F4EF] hover:bg-[#F1E1E0] flex items-center justify-center transition">
                      <Eye size={16} />
                    </button>
                    <button className="w-9 h-9 rounded-lg bg-[#E8EEE4] hover:bg-[#DCE8D8] flex items-center justify-center transition">
                      <PlusCircle size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="lg:hidden p-4 space-y-4">
        {customers.map((customer) => (
          <div key={customer.id} className="rounded-xl border border-[#EDE7DC] p-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-[#262220]">{customer.name}</h3>
              <span className={`px-3 py-1 rounded-full text-xs ${badge(customer.status)}`}>
                {customer.status}
              </span>
            </div>

            <div className="mt-3 text-sm text-[#8B8479] space-y-1.5">
              <p>📱 {customer.phone}</p>
              <p>جلسات: {customer.sessions}</p>
              <p>آخرین مراجعه: {customer.lastVisit}</p>
            </div>

            <div className="flex gap-3 mt-5">
              <button className="flex-1 h-11 rounded-xl bg-[#9C5B5E] text-white">مشاهده</button>
              <button className="flex-1 h-11 rounded-xl bg-[#6F8F6A] text-white">ثبت جلسه</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}