import { useState } from "react";

import Sidebar from "../components/Sidebar";
import MobileSidebar from "../components/MobileSidebar";
import Header from "../components/Header";

const DashboardLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-gradient-to-br from-[#faf7ff] via-[#fff7fc] to-[#f4f7ff]"
    >
      {/* Mobile Sidebar */}
      <MobileSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex">

        {/* Desktop Sidebar */}
        <Sidebar />

        {/* Main */}
        <main className="flex-1 min-h-screen overflow-hidden">

          {/* Header */}
          <Header
            onMenuClick={() => setSidebarOpen(true)}
          />

          {/* Content */}
          <div className="p-4 md:p-6 lg:p-8">

            {children}

          </div>

        </main>

      </div>
    </div>
  );
};

export default DashboardLayout;