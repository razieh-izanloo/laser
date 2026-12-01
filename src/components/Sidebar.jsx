import {
  LayoutDashboard,
  Users,
  CalendarDays,
  Sparkles,
  CreditCard,
  BarChart3,
  Settings,
  LogOut,
  ChevronLeft,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const menus = [
  { title: "داشبورد", icon: LayoutDashboard, url: '/'},
  { title: "زیباجویان", icon: Users , url: '/customers'},
  // { title: "جلسات لیزر", icon: Sparkles },
  // { title: "نوبت‌ها", icon: CalendarDays, badge: 8 },
  // { title: "پرداخت‌ها", icon: CreditCard },
  // { title: "گزارش‌ها", icon: BarChart3 },
  // { title: "تنظیمات", icon: Settings },
];


export default function Sidebar() {
const navigate = useNavigate()
const { pathname } = useLocation()

  return (
    <aside className="hidden lg:flex flex-col w-72 h-screen sticky top-0 bg-white border-l border-[#EDE7DC]">
      {/* Logo */}
      <div className="px-8 pt-10 pb-8">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-2xl bg-[#a58284] flex items-center justify-center shrink-0">
            <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
              <circle cx="14" cy="14" r="12" stroke="#F4ECDC" strokeWidth="1.4" />
              <circle cx="14" cy="14" r="8" stroke="#B08D57" strokeWidth="1.4" strokeOpacity="0.7" />
              <circle cx="14" cy="14" r="3.2" fill="#C97D74" />
            </svg>
          </div>

          <div>
            <h1 className="text-2xl font-black text-[#262220] tracking-tight">
              ژونل
            </h1>
            <p className="text-xs text-[#9A9186] mt-1">
              پنل مدیریت مرکز لیزر
            </p>
          </div>
        </div>
      </div>

      {/* Menu */}
      <div className="flex-1 px-5 space-y-1.5">
        {menus.map((item) => {
          const Icon = item.icon;
          return (
            <button
              onClick={()=> navigate(item.url)}
              key={item.title}
              className={`w-full h-[52px] rounded-xl flex items-center justify-between px-4 transition-colors duration-200 group ${
                (pathname === item.url)
                  ? "bg-[#9C5B5E] text-white"
                  : "text-[#5C564E] hover:bg-[#F7F4EF]"
              }`}
            >
              <div className="flex items-center gap-3.5">
                <Icon size={19} strokeWidth={1.8} />
                <span className="font-medium text-[15px]">{item.title}</span>
              </div>

              <div className="flex items-center gap-2">
                {item.badge && (
                  <span
                    className={`min-w-[22px] h-[22px] px-1 rounded-full text-[11px] font-semibold flex items-center justify-center ${
                      item.active ? "bg-white/25 text-white" : "bg-[#F1E1E0] text-[#9C5B5E]"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
                {(!item.active &&  !item.url) && (
                  <ChevronLeft size={16} className="opacity-0 group-hover:opacity-100 transition text-[#B4ADA1]" />
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Footer */}
      <div className="p-5">
        <div className="rounded-2xl bg-[#9c5b5e] p-5 text-white">
          <h3 className="font-bold text-sm">مدیر سیستم</h3>
          <p className="text-xs text-white/60 mt-1">خوش آمدید</p>

          <button className="mt-4 w-full h-10 rounded-xl bg-white/10 hover:bg-white/15 flex items-center justify-center gap-2 transition text-sm">
            <LogOut size={16} />
            خروج از حساب
          </button>
        </div>
      </div>
    </aside>
  );
}