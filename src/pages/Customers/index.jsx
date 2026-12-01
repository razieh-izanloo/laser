import CustomerHeader from "./CustomerHeader";
import CustomerFilters from "./CustomerFilters";
import CustomerTable from "./CustomerTable";
import Pagination from "./Pagination";
import DashboardLayout from "../../layouts/DashboardLayout";
import StatCard from "./StateCard";
import { CalendarDays, PhoneCall, UserPlus, Users } from "lucide-react";

export default function CustomerPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <CustomerHeader />

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          <StatCard
            title="کل زیباجویان"
            value="245"
            subtitle="18 نفر این ماه"
            icon={Users}
            iconBg="bg-[#F1E1E0]"
            iconColor="text-[#9C5B5E]"
          />

          <StatCard
            title="مراجعه امروز"
            value="12"
            subtitle="4 نوبت باقی مانده"
            icon={CalendarDays}
            iconBg="bg-[#EDE9E4]"
            iconColor="text-[#262220]"
          />

          <StatCard
            title="نیاز به تماس"
            value="18"
            subtitle="بعد از 45 روز"
            icon={PhoneCall}
            iconBg="bg-[#F4ECDC]"
            iconColor="text-[#B08D57]"
          />

          <StatCard
            title="ثبت این ماه"
            value="34"
            subtitle="زیباجوی جدید"
            icon={UserPlus}
            iconBg="bg-[#E8EEE4]"
            iconColor="text-[#6F8F6A]"
          />
        </div>

        <CustomerFilters />
        <CustomerTable />
        <Pagination />
      </div>
    </DashboardLayout>
  );
}