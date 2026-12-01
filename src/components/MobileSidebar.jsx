import {
  X,
  LayoutDashboard,
  Users,
  CalendarDays,
  Sparkles,
  CreditCard,
  BarChart3,
  Settings,
  LogOut,
} from "lucide-react";

const menuItems = [
  { title: "داشبورد", icon: LayoutDashboard, active: true },
  { title: "زیباجویان", icon: Users },
  // { title: "جلسات لیزر", icon: Sparkles },
  // { title: "نوبت‌ها", icon: CalendarDays },
  // { title: "پرداخت‌ها", icon: CreditCard },
  // { title: "گزارش‌ها", icon: BarChart3 },
  // { title: "تنظیمات", icon: Settings },
];

export default function MobileSidebar({ isOpen, onClose }) {
  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/30 backdrop-blur-sm z-40 transition-all duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      />

      <aside
        className={`fixed top-0 right-0 h-screen w-72 bg-white border-l border-[#EDE7DC] shadow-2xl z-50 transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="h-24 flex items-center justify-between px-6 border-b border-[#EDE7DC]">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#a58284] flex items-center justify-center shrink-0">
              <svg width="20" height="20" viewBox="0 0 28 28" fill="none">
                <circle cx="14" cy="14" r="12" stroke="#F4ECDC" strokeWidth="1.6" />
                <circle cx="14" cy="14" r="7.5" stroke="#B08D57" strokeWidth="1.6" strokeOpacity="0.7" />
                <circle cx="14" cy="14" r="3" fill="#C97D74" />
              </svg>
            </div>
            <div>
              <h2 className="text-xl font-black text-[#262220]">ژونل</h2>
              <p className="text-xs text-[#9A9186]">پنل مدیریت مرکز لیزر</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-10 h-10 rounded-xl bg-[#F7F4EF] flex items-center justify-center hover:bg-[#F5E2DE] hover:text-[#B1503F] transition"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-5 space-y-1.5">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.title}
                className={`w-full h-[52px] rounded-xl flex items-center gap-3.5 px-4 transition-colors ${
                  item.active
                    ? "bg-[#9C5B5E] text-white"
                    : "text-[#5C564E] hover:bg-[#F7F4EF]"
                }`}
              >
                <Icon size={20} strokeWidth={1.8} />
                <span className="font-medium text-[15px]">{item.title}</span>
              </button>
            );
          })}
        </div>

        <div className="absolute bottom-5 right-5 left-5">
          <button className="w-full h-13 h-[52px] rounded-xl bg-[#F5E2DE] text-[#9A4534] hover:bg-[#F1D5D0] flex items-center justify-center gap-3 transition font-medium">
            <LogOut size={18} />
            خروج از حساب
          </button>
        </div>
      </aside>
    </>
  );
}