import CustomerRow from "./CustomerRow";

const customers = [
  {
    id: 1,
    name: "نگین احمدی",
    phone: "09123456789",
    sessions: 6,
    nextSession: "1405/05/15",
    status: "فعال",
  },
  {
    id: 2,
    name: "سارا محمدی",
    phone: "09121111111",
    sessions: 3,
    nextSession: "1405/05/18",
    status: "نیاز به مراجعه",
  },
  {
    id: 3,
    name: "الهام رضایی",
    phone: "09129999999",
    sessions: 8,
    nextSession: "-",
    status: "غیرفعال",
  },
];

export default function CustomerTable() {
  return (
    <div className="overflow-hidden rounded-[30px] bg-white/70 backdrop-blur-xl shadow-xl border border-white/50">

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead className="bg-violet-50">

            <tr className="text-gray-600 text-sm">

              <th className="py-5 px-6 text-right">زیباجو</th>

              <th className="py-5">موبایل</th>

              <th className="py-5">جلسات</th>

              <th className="py-5">نوبت بعدی</th>

              <th className="py-5">وضعیت</th>

              <th className="py-5">عملیات</th>

            </tr>

          </thead>

          <tbody>

            {customers.map((customer) => (
              <CustomerRow
                key={customer.id}
                customer={customer}
              />
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}