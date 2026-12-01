import { Bell, CalendarDays, Phone, ChevronLeft } from "lucide-react";

const colors = {
  warning: { bg: "bg-[#FBF6EC]", icon: "bg-[#F4ECDC] text-[#B08D57]", badge: "bg-[#F4ECDC] text-[#8C6B36]" },
  success: { bg: "bg-[#F3F6F1]", icon: "bg-[#E8EEE4] text-[#6F8F6A]", badge: "bg-[#E8EEE4] text-[#587E52]" },
  danger: { bg: "bg-[#FBF1EF]", icon: "bg-[#F5E2DE] text-[#B1503F]", badge: "bg-[#F5E2DE] text-[#9A4534]" },
  primary: { bg: "bg-[#FBF3F2]", icon: "bg-[#F1E1E0] text-[#9C5B5E]", badge: "bg-[#F1E1E0] text-[#9C5B5E]" },
};

export default function ReminderCard({ title, description, date, type = "primary" }) {
  const style = colors[type];

  return (
    <div className={`rounded-2xl border border-[#EDE7DC] p-5 ${style.bg}`}>
      <div className="flex items-center justify-between">
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${style.icon}`}>
          <Bell size={20} />
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${style.badge}`}>
          یادآوری
        </span>
      </div>

      <h3 className="mt-5 text-lg font-bold text-[#262220]">{title}</h3>
      <p className="mt-2 text-sm text-[#8B8479] leading-7">{description}</p>

      <div className="mt-5 flex items-center gap-2 text-[#8B8479] text-sm">
        <CalendarDays size={16} />
        {date}
      </div>

      <div className="mt-6 flex gap-3">
        <button className="flex-1 h-11 rounded-xl bg-[#9C5B5E] hover:bg-[#7E4649] text-white flex items-center justify-center gap-2 transition">
          مشاهده
          <ChevronLeft size={17} />
        </button>
        <button className="w-11 rounded-xl bg-white border border-[#EDE7DC] hover:bg-[#F7F4EF] flex items-center justify-center transition">
          <Phone size={17} />
        </button>
      </div>
    </div>
  );
}