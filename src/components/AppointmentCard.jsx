import { CalendarDays, Clock3, Phone, ChevronLeft } from "lucide-react";

const statusStyles = {
  done: { text: "انجام شد", className: "bg-[#E8EEE4] text-[#587E52]" },
  waiting: { text: "در انتظار", className: "bg-[#F4ECDC] text-[#8C6B36]" },
  cancelled: { text: "لغو شد", className: "bg-[#F5E2DE] text-[#9A4534]" },
};

export default function AppointmentCard({ name, time, phone, status = "waiting" }) {
  const currentStatus = statusStyles[status] || statusStyles.waiting;

  return (
    <div className="rounded-2xl bg-white border border-[#EDE7DC] hover:border-[#DCD3C4] transition-all duration-300 p-5">
      <div className="flex items-center justify-between">
        <span className={`text-xs px-3 py-1 rounded-full font-medium ${currentStatus.className}`}>
          {currentStatus.text}
        </span>

        <div className="w-11 h-11 rounded-xl bg-[#262220] text-white flex items-center justify-center">
          <CalendarDays size={19} />
        </div>
      </div>

      <h3 className="mt-5 text-lg font-bold text-[#262220]">{name}</h3>

      <div className="mt-4 flex items-center gap-2 text-[#8B8479]">
        <Clock3 size={16} />
        <span className="text-sm">{time}</span>
      </div>

      <div className="mt-2.5 flex items-center gap-2 text-[#8B8479]">
        <Phone size={16} />
        <span className="text-sm">{phone}</span>
      </div>

      <button className="mt-6 w-full rounded-xl bg-[#9C5B5E] hover:bg-[#7E4649] text-white py-3 font-medium flex items-center justify-center gap-2 transition">
        مشاهده پرونده
        <ChevronLeft size={17} />
      </button>
    </div>
  );
}