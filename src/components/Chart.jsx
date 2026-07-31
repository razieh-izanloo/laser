import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  Tooltip,
} from "recharts";

const data = [
  {
    month: "فروردین",
    sessions: 30,
  },
  {
    month: "اردیبهشت",
    sessions: 45,
  },
  {
    month: "خرداد",
    sessions: 60,
  },
  {
    month: "تیر",
    sessions: 82,
  },
  {
    month: "مرداد",
    sessions: 74,
  },
  {
    month: "شهریور",
    sessions: 95,
  },
];

export default function Chart() {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-white/70 backdrop-blur-xl border border-white/40 shadow-xl p-6">

      {/* Glow */}

      <div className="absolute -top-24 left-0 w-56 h-56 rounded-full bg-fuchsia-300 blur-3xl opacity-20"></div>

      <div className="relative z-10">

        <div className="flex items-center justify-between mb-8">

          <div>

            <h2 className="text-xl font-bold text-gray-800">
              روند جلسات
            </h2>

            <p className="text-gray-400 text-sm mt-1">
              تعداد جلسات لیزر در ۶ ماه اخیر
            </p>

          </div>

          <div className="bg-violet-100 text-violet-700 rounded-2xl px-4 py-2 font-semibold">
            +18%
          </div>

        </div>

        <div className="h-80">

          <ResponsiveContainer
            width="100%"
            height="100%"
          >

            <AreaChart
              data={data}
            >

              <defs>

                <linearGradient
                  id="gradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >

                  <stop
                    offset="0%"
                    stopColor="#9333ea"
                    stopOpacity={0.7}
                  />

                  <stop
                    offset="100%"
                    stopColor="#ec4899"
                    stopOpacity={0}
                  />

                </linearGradient>

              </defs>

              <CartesianGrid
                strokeDasharray="5 5"
                stroke="#E5E7EB"
              />

              <XAxis
                dataKey="month"
                tick={{
                  fill: "#6B7280",
                  fontSize: 13,
                }}
                axisLine={false}
                tickLine={false}
              />

              <Tooltip
                cursor={false}
                contentStyle={{
                  borderRadius: 20,
                  border: "none",
                  boxShadow:
                    "0 15px 40px rgba(0,0,0,.08)",
                }}
              />

              <Area
                type="monotone"
                dataKey="sessions"
                stroke="#9333ea"
                strokeWidth={4}
                fill="url(#gradient)"
              />

            </AreaChart>

          </ResponsiveContainer>

        </div>

      </div>

    </div>
  );
}