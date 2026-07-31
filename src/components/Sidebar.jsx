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

const menus = [
  {
    title: "داشبورد",
    icon: LayoutDashboard,
    active: true,
  },
  {
    title: "زیباجویان",
    icon: Users,
  },
  // {
  //   title: "جلسات لیزر",
  //   icon: Sparkles,
  // },
  // {
  //   title: "نوبت‌ها",
  //   icon: CalendarDays,
  //   badge: 8,
  // },
  // {
  //   title: "پرداخت‌ها",
  //   icon: CreditCard,
  // },
  // {
  //   title: "گزارش‌ها",
  //   icon: BarChart3,
  // },
  // {
  //   title: "تنظیمات",
  //   icon: Settings,
  // },
];

export default function Sidebar() {
  return (
    <aside
      className="
      hidden
      lg:flex
      flex-col
      w-72
      h-screen
      sticky
      top-0
      bg-white/70
      backdrop-blur-2xl
      border-l
      border-white/40
      shadow-2xl
      overflow-hidden
    "
    >
      {/* Glow */}

      <div className="absolute -top-24 -left-24 w-60 h-60 rounded-full bg-fuchsia-300 blur-3xl opacity-20"></div>

      {/* Logo */}

      <div className="relative z-10 px-8 pt-10 pb-8">

        <div className="flex items-center gap-3">

          <div
            className="
            w-14
            h-14
            rounded-3xl
            bg-gradient-to-r
            from-violet-600
            to-pink-500
            text-white
            flex
            items-center
            justify-center
            text-2xl
            font-black
          "
          >
            ژ
          </div>

          <div>

            <h1
              className="
              text-3xl
              font-black
              bg-gradient-to-r
              from-violet-700
              to-pink-500
              bg-clip-text
              text-transparent
            "
            >
              ژونل
            </h1>

            <p className="text-xs text-gray-400 mt-1">
              پنل مدیریت مرکز لیزر
            </p>

          </div>

        </div>

      </div>

      {/* Menu */}

      <div className="flex-1 px-5 space-y-2 relative z-10">

        {menus.map((item) => {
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
                justify-between
                px-4
                transition-all
                duration-300
                group

                ${
                  item.active
                    ? "bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white shadow-lg"
                    : "hover:bg-violet-50 text-gray-700"
                }
              `}
            >
              <div className="flex items-center gap-4">

                <Icon size={21} />

                <span className="font-medium">
                  {item.title}
                </span>

              </div>

              <div className="flex items-center gap-2">

                {item.badge && (
                  <span
                    className="
                    w-7
                    h-7
                    rounded-full
                    bg-white/20
                    text-xs
                    flex
                    items-center
                    justify-center
                  "
                  >
                    {item.badge}
                  </span>
                )}

                {!item.active && (
                  <ChevronLeft
                    size={17}
                    className="
                    opacity-0
                    group-hover:opacity-100
                    transition
                  "
                  />
                )}

              </div>

            </button>
          );
        })}
      </div>

      {/* Footer */}

      <div className="relative z-10 p-5">

        <div
          className="
          rounded-3xl
          bg-gradient-to-r
          from-violet-600
          to-fuchsia-500
          p-5
          text-white
        "
        >
          <h3 className="font-bold">
            مدیر سیستم
          </h3>

          <p className="text-sm text-white/80 mt-1">
            خوش آمدید 🌸
          </p>

          <button
            className="
            mt-5
            w-full
            h-11
            rounded-xl
            bg-white/20
            hover:bg-white/30
            flex
            items-center
            justify-center
            gap-2
            transition
          "
          >
            <LogOut size={18} />

            خروج از حساب

          </button>

        </div>

      </div>
    </aside>
  );
}