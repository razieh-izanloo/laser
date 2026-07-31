import DashboardLayout from "../layouts/DashboardLayout";

import StatCard from "../components/StatCard";
import AppointmentCard from "../components/AppointmentCard";
import ReminderCard from "../components/ReminderCard";
import CustomerTable from "../components/CustomerTable";
import Chart from "../components/Chart";

import {
  Users,
  CalendarDays,
  Sparkles,
  Wallet,
} from "lucide-react";

export default function Dashboard() {
  return (
    <DashboardLayout>
      {/* کارت‌ها */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

        {/* StatCard */}

      </div>

      {/* نمودار */}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-8">

        <div className="xl:col-span-2">
          <Chart />
        </div>

        <ReminderCard
          title="تماس با زیباجو"
          description="۴۵ روز از آخرین جلسه گذشته است."
          date="امروز"
        />

      </div>

      {/* نوبت‌ها */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-8">

        <AppointmentCard
          name="نگین احمدی"
          phone="09121234567"
          time="10:30"
        />

      </div>

      {/* جدول */}

      <div className="mt-8">

        <CustomerTable />

      </div>

    </DashboardLayout>
  );
}