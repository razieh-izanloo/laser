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
  {
    title: "داشبورد",
    icon: LayoutDashboard,
    active: true,
  },
  {
    title: "زیباجویان",
    icon: Users,
  },
  {
    title: "جلسات لیزر",
    icon: Sparkles,
  },
  {
    title: "نوبت‌ها",
    icon: CalendarDays,
  },
  {
    title: "پرداخت‌ها",
    icon: CreditCard,
  },
  {
    title: "گزارش‌ها",
    icon: BarChart3,
  },
  {
    title: "تنظیمات",
    icon: Settings,
  },
];

export default function MobileSidebar({
  isOpen,
  onClose,
}) {
  return (
    <>
      {/* Overlay */}

      <div
        onClick={onClose}
        className={`
        fixed inset-0
        bg-black/40
        backdrop-blur-sm
        z-40
        transition-all
        duration-300

        ${
          isOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible"
        }
      `}
      />

      {/* Sidebar */}

      <aside
        className={`
        fixed
        top-0
        right-0
        h-screen
        w-72
        bg-white/80
        backdrop-blur-2xl
        border-l
        border-white/40
        shadow-2xl
        z-50
        transition-transform
        duration-300

        ${
          isOpen
            ? "translate-x-0"
            : "translate-x-full"
        }
      `}
      >
        {/* Header */}

        <div className="h-24 flex items-center justify-between px-6 border-b">

          <div>

            <h2 className="text-2xl font-black bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent">
              ژونل
            </h2>

            <p className="text-xs text-gray-400 mt-1">
              پنل مدیریت مرکز لیزر
            </p>

          </div>

          <button
            onClick={onClose}
            className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center hover:bg-red-100 transition"
          >
            <X size={20} />
          </button>
        </div>

        {/* Menu */}

        <div className="p-5 space-y-2">

          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.title}
                className={`
                w-full
                h-14
                rounded-2xl
                flex
                items-center
                gap-4
                px-4
                transition-all

                ${
                  item.active
                    ? "bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white shadow-lg"
                    : "hover:bg-violet-50 text-gray-700"
                }
              `}
              >
                <Icon size={22} />

                <span className="font-medium">
                  {item.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Footer */}

        <div className="absolute bottom-5 right-5 left-5">

          <button
            className="
            w-full
            h-14
            rounded-2xl
            bg-red-50
            text-red-600
            hover:bg-red-100
            flex
            items-center
            justify-center
            gap-3
            transition
          "
          >
            <LogOut size={20} />

            خروج از حساب
          </button>

        </div>
      </aside>
    </>
  );
}