import { TrendingUp } from "lucide-react";

export default function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  color = "from-violet-600 to-fuchsia-500",
  change = "+12%",
}) {
  return (
    <div
      className="
      relative
      overflow-hidden
      rounded-3xl
      border
      border-white/40
      bg-white/70
      backdrop-blur-xl
      shadow-lg
      hover:shadow-2xl
      hover:-translate-y-1
      transition-all
      duration-300
      p-6
    "
    >
      {/* Glow */}
      <div className="absolute -top-10 -left-10 h-36 w-36 rounded-full bg-violet-300/30 blur-3xl" />

      <div className="relative z-10 flex items-start justify-between">
        {/* Text */}
        <div>

          <p className="text-sm text-gray-500 font-medium">
            {title}
          </p>

          <h2 className="mt-3 text-4xl font-black text-gray-800">
            {value}
          </h2>

          <p className="mt-2 text-sm text-gray-400">
            {subtitle}
          </p>

        </div>

        {/* Icon */}
        <div
          className={`
            h-16
            w-16
            rounded-3xl
            bg-gradient-to-br
            ${color}
            flex
            items-center
            justify-center
            text-white
            shadow-lg
          `}
        >
          <Icon size={30} />
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 mt-8 flex items-center justify-between">

        <div className="flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-emerald-700">

          <TrendingUp size={16} />

          <span className="text-xs font-semibold">
            {change}
          </span>

        </div>

        <span className="text-xs text-gray-400">
          نسبت به ماه قبل
        </span>

      </div>
    </div>
  );
}