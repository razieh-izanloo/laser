import { useState } from "react";

import Sidebar from "../components/Sidebar";
import MobileSidebar from "../components/MobileSidebar";
import Header from "../components/Header";

const DashboardLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div dir="rtl" className="min-h-screen bg-[#F7F4EF]">
      <MobileSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex">
        <Sidebar />

        <main className="flex-1 min-h-screen overflow-hidden">
          <Header onMenuClick={() => setSidebarOpen(true)} />

          <div className="p-4 md:p-6 lg:p-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;