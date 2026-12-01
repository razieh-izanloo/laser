import { ResponsiveContainer, AreaChart, Area, CartesianGrid, XAxis, Tooltip } from "recharts";

const data = [
  { month: "فروردین", sessions: 30 },
  { month: "اردیبهشت", sessions: 45 },
  { month: "خرداد", sessions: 60 },
  { month: "تیر", sessions: 82 },
  { month: "مرداد", sessions: 74 },
  { month: "شهریور", sessions: 95 },
];

export default function Chart() {
  return (
    <div className="rounded-2xl bg-white border border-[#EDE7DC] p-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-xl font-bold text-[#262220]">روند جلسات</h2>
          <p className="text-[#B4ADA1] text-sm mt-1">تعداد جلسات لیزر در ۶ ماه اخیر</p>
        </div>

        <div className="bg-[#E8EEE4] text-[#587E52] rounded-xl px-4 py-2 font-semibold text-sm">
          +18%
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#9C5B5E" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#9C5B5E" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="4 6" stroke="#EFEAE1" vertical={false} />

            <XAxis
              dataKey="month"
              tick={{ fill: "#9A9186", fontSize: 13 }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip
              cursor={false}
              contentStyle={{
                borderRadius: 14,
                border: "1px solid #EDE7DC",
                boxShadow: "0 15px 40px rgba(38,34,32,.08)",
              }}
            />

            <Area type="monotone" dataKey="sessions" stroke="#9C5B5E" strokeWidth={3} fill="url(#gradient)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}