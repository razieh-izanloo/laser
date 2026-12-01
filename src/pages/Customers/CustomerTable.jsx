import CustomerRow from "./CustomerRow";

const customers = [
  { id: 1, name: "نگین احمدی", phone: "09123456789", sessions: 6, nextSession: "1405/05/15", status: "فعال" },
  { id: 2, name: "سارا محمدی", phone: "09121111111", sessions: 3, nextSession: "1405/05/18", status: "نیاز به مراجعه" },
  { id: 3, name: "الهام رضایی", phone: "09129999999", sessions: 8, nextSession: "-", status: "غیرفعال" },
];

export default function CustomerTable() {
  return (
    <div className="overflow-hidden rounded-2xl bg-white border border-[#EDE7DC]">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-[#F7F4EF]">
            <tr className="text-[#8B8479] text-sm">
              <th className="py-5 px-6 text-right font-medium">زیباجو</th>
              <th className="py-5 font-medium">موبایل</th>
              <th className="py-5 font-medium">جلسات</th>
              <th className="py-5 font-medium">نوبت بعدی</th>
              <th className="py-5 font-medium">وضعیت</th>
              <th className="py-5 font-medium">عملیات</th>
            </tr>
          </thead>

          <tbody>
            {customers.map((customer) => (
              <CustomerRow key={customer.id} customer={customer} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}