import { ArrowUpRight } from "lucide-react";

export default function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  iconColor = "text-[#9C5B5E]",
  iconBg = "bg-[#F1E1E0]",
}) {
  return (
    <div className="rounded-2xl border border-[#EDE7DC] bg-white p-6 transition-all duration-300 hover:border-[#DCD3C4]">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-[#8B8479]">{title}</p>

          <h2 className="mt-3 text-4xl font-black text-[#262220] tracking-tight">
            {value}
          </h2>

          <div className="mt-4 flex items-center gap-1 text-xs font-medium text-[#587E52]">
            <ArrowUpRight size={14} />
            {subtitle}
          </div>
        </div>

        <div className={`h-14 w-14 rounded-2xl ${iconBg} flex items-center justify-center shrink-0`}>
          <Icon size={26} className={iconColor} />
        </div>
      </div>
    </div>
  );
}