import { ArrowUpRight } from "lucide-react";

export default function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  iconColor = "text-violet-600",
  iconBg = "bg-violet-100",
}) {
  return (
    <div
      className="
      group
      relative
      overflow-hidden
      rounded-[28px]
      border border-white/60
      bg-white/80
      backdrop-blur-xl
      p-6
      shadow-lg
      transition-all
      duration-300
      hover:-translate-y-1
      hover:shadow-2xl
    "
    >
      {/* Glow */}
      <div className="absolute -left-10 -top-10 h-32 w-32 rounded-full bg-violet-100 opacity-40 blur-3xl"></div>

      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>

          <h2 className="mt-3 text-4xl font-black text-gray-800">
            {value}
          </h2>

          <div className="mt-4 flex items-center gap-1 text-xs font-medium text-emerald-600">
            <ArrowUpRight size={14} />
            {subtitle}
          </div>
        </div>

        <div
          className={`
            h-14
            w-14
            rounded-2xl
            ${iconBg}
            flex
            items-center
            justify-center
            transition-all
            group-hover:scale-110
          `}
        >
          <Icon size={28} className={iconColor} />
        </div>
      </div>
    </div>
  );
}