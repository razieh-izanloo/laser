import {
  Bell,
  CalendarDays,
  Phone,
  AlertCircle,
  ChevronLeft,
} from "lucide-react";

const colors = {
  warning: {
    bg: "bg-yellow-50",
    icon: "bg-yellow-100 text-yellow-600",
    badge: "bg-yellow-100 text-yellow-700",
  },
  success: {
    bg: "bg-emerald-50",
    icon: "bg-emerald-100 text-emerald-600",
    badge: "bg-emerald-100 text-emerald-700",
  },
  danger: {
    bg: "bg-red-50",
    icon: "bg-red-100 text-red-600",
    badge: "bg-red-100 text-red-700",
  },
  primary: {
    bg: "bg-violet-50",
    icon: "bg-violet-100 text-violet-600",
    badge: "bg-violet-100 text-violet-700",
  },
};

export default function ReminderCard({
  title,
  description,
  date,
  type = "primary",
}) {
  const style = colors[type];

  return (
    <div
      className={`
      relative
      overflow-hidden
      rounded-3xl
      border
      border-white/50
      backdrop-blur-xl
      shadow-lg
      p-5
      ${style.bg}
      transition-all
      duration-300
      hover:-translate-y-1
      hover:shadow-2xl
    `}
    >
      {/* Glow */}

      <div className="absolute -top-16 -left-16 w-36 h-36 rounded-full bg-white/40 blur-3xl"></div>

      <div className="relative z-10">

        {/* Header */}

        <div className="flex items-center justify-between">

          <div
            className={`
            w-12
            h-12
            rounded-2xl
            flex
            items-center
            justify-center
            ${style.icon}
          `}
          >
            <Bell size={22} />
          </div>

          <span
            className={`
            px-3
            py-1
            rounded-full
            text-xs
            font-semibold
            ${style.badge}
          `}
          >
            یادآوری
          </span>

        </div>

        {/* Title */}

        <h3 className="mt-5 text-lg font-bold text-gray-800">
          {title}
        </h3>

        {/* Description */}

        <p className="mt-2 text-sm text-gray-500 leading-7">
          {description}
        </p>

        {/* Date */}

        <div className="mt-5 flex items-center gap-2 text-gray-500 text-sm">

          <CalendarDays size={17} />

          {date}

        </div>

        {/* Buttons */}

        <div className="mt-6 flex gap-3">

          <button
            className="
            flex-1
            h-11
            rounded-xl
            bg-gradient-to-r
            from-violet-600
            to-fuchsia-500
            text-white
            flex
            items-center
            justify-center
            gap-2
            hover:scale-[1.02]
            transition
          "
          >
            مشاهده

            <ChevronLeft size={18} />

          </button>

          <button
            className="
            w-11
            rounded-xl
            bg-white
            shadow
            hover:bg-violet-50
            flex
            items-center
            justify-center
          "
          >
            <Phone size={18} />
          </button>

        </div>

      </div>
    </div>
  );
}