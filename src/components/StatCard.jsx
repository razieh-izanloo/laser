import { TrendingUp } from "lucide-react";

export default function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  color = "bg-[#9C5B5E]",
  change = "+12%",
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#EDE7DC] bg-white p-6">
      {/* نشان زینتی */}
      <svg
        className="absolute -top-6 -left-6 opacity-[0.06]"
        width="140"
        height="140"
        viewBox="0 0 140 140"
      >
        <circle cx="70" cy="70" r="68" stroke="#262220" strokeWidth="1.5" fill="none" />
        <circle cx="70" cy="70" r="48" stroke="#262220" strokeWidth="1.5" fill="none" />
      </svg>

      <div className="relative z-10 flex items-start justify-between">
        <div>
          <p className="text-sm text-[#8B8479] font-medium">{title}</p>
          <h2 className="mt-3 text-4xl font-black text-[#262220] tracking-tight">{value}</h2>
          <p className="mt-2 text-sm text-[#B4ADA1]">{subtitle}</p>
        </div>

        <div className={`h-14 w-14 rounded-2xl ${color} flex items-center justify-center text-white shrink-0`}>
          <Icon size={26} />
        </div>
      </div>

      <div className="relative z-10 mt-8 flex items-center justify-between">
        <div className="flex items-center gap-1.5 rounded-full bg-[#E8EEE4] px-3 py-1 text-[#587E52]">
          <TrendingUp size={14} />
          <span className="text-xs font-semibold">{change}</span>
        </div>
        <span className="text-xs text-[#B4ADA1]">نسبت به ماه قبل</span>
      </div>
    </div>
  );
}