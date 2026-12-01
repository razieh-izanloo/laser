import DashboardLayout from "../layouts/DashboardLayout";

import StatCard from "../components/StatCard";
import AppointmentCard from "../components/AppointmentCard";
import ReminderCard from "../components/ReminderCard";
import CustomerTable from "../components/CustomerTable";
import Chart from "../components/Chart";

import { Users, CalendarDays, Sparkles, Wallet } from "lucide-react";

export default function Dashboard() {
  return (
    <DashboardLayout>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard title="زیباجویان فعال" value="248" subtitle="در حال درمان" icon={Users} color="bg-[#9C5B5E]" change="+8%" />
        <StatCard title="نوبت‌های امروز" value="12" subtitle="۳ نوبت باقی‌مانده" icon={CalendarDays} color="bg-[#262220]" change="+3%" />
        <StatCard title="جلسات این ماه" value="95" subtitle="نسبت به ماه قبل" icon={Sparkles} color="bg-[#B08D57]" change="+18%" />
        <StatCard title="درآمد ماهانه" value="۱۲۴ م" subtitle="تومان" icon={Wallet} color="bg-[#6F8F6A]" change="+12%" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-8">
        <div className="xl:col-span-2">
          <Chart />
        </div>

        <ReminderCard
          title="تماس با زیباجو"
          description="۴۵ روز از آخرین جلسه گذشته است."
          date="امروز"
          type="warning"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-8">
        <AppointmentCard name="نگین احمدی" phone="09121234567" time="10:30" status="waiting" />
        <AppointmentCard name="سارا محمدی" phone="09190000000" time="12:00" status="done" />
        <AppointmentCard name="الهام رضایی" phone="09351111111" time="14:15" status="waiting" />
      </div>

      <div className="mt-8">
        <CustomerTable />
      </div>
    </DashboardLayout>
  );
}