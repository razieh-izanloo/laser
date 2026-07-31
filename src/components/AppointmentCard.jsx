import {
  CalendarDays,
  Clock3,
  Phone,
  ChevronLeft,
} from "lucide-react";

const statusStyles = {
  done: {
    text: "انجام شد",
    className:
      "bg-emerald-100 text-emerald-700",
  },
  waiting: {
    text: "در انتظار",
    className:
      "bg-amber-100 text-amber-700",
  },
  cancelled: {
    text: "لغو شد",
    className:
      "bg-red-100 text-red-600",
  },
};

export default function AppointmentCard({
  name,
  time,
  phone,
  status = "waiting",
}) {
  const currentStatus =
    statusStyles[status] || statusStyles.waiting;

  return (
    <div
      className="
      group
      relative
      overflow-hidden
      rounded-3xl
      bg-white/70
      backdrop-blur-xl
      border
      border-white/40
      shadow-lg
      hover:shadow-2xl
      transition-all
      duration-300
      p-5
      "
    >
      {/* Glow */}
      <div className="absolute -top-14 -left-10 w-32 h-32 rounded-full bg-fuchsia-200 blur-3xl opacity-30 group-hover:opacity-60 transition" />

      <div className="relative z-10">

        {/* Header */}

        <div className="flex items-center justify-between">

          <span
            className={`text-xs px-3 py-1 rounded-full font-medium ${currentStatus.className}`}
          >
            {currentStatus.text}
          </span>

          <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white flex items-center justify-center">

            <CalendarDays size={22} />

          </div>

        </div>

        {/* Name */}

        <h3 className="mt-5 text-lg font-bold text-gray-800">
          {name}
        </h3>

        {/* Time */}

        <div className="mt-4 flex items-center gap-2 text-gray-500">

          <Clock3 size={17} />

          <span className="text-sm">
            {time}
          </span>

        </div>

        {/* Phone */}

        <div className="mt-3 flex items-center gap-2 text-gray-500">

          <Phone size={17} />

          <span className="text-sm">
            {phone}
          </span>

        </div>

        {/* Button */}

        <button
          className="
          mt-6
          w-full
          rounded-2xl
          bg-gradient-to-r
          from-violet-600
          to-fuchsia-500
          text-white
          py-3
          font-medium
          flex
          items-center
          justify-center
          gap-2
          hover:scale-[1.02]
          active:scale-95
          transition
          "
        >
          مشاهده پرونده

          <ChevronLeft size={18} />
        </button>

      </div>
    </div>
  );
}