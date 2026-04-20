import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const data = [
  { day: "Mon", xp: 40 },
  { day: "Tue", xp: 80 },
  { day: "Wed", xp: 55 },
  { day: "Thu", xp: 120 },
  { day: "Fri", xp: 95 },
  { day: "Sat", xp: 140 },
  { day: "Sun", xp: 110 },
];

export default function XPChart() {
  return (
    <div className="panel p-6">
      <p className="text-sm uppercase tracking-[0.2em] text-amber-300/80">Analytics</p>
      <h3 className="mt-2 text-xl font-bold">Weekly XP gain</h3>

      <div className="mt-6 h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
            <XAxis dataKey="day" stroke="rgba(255,255,255,0.45)" />
            <YAxis stroke="rgba(255,255,255,0.45)" />
            <Tooltip
              contentStyle={{
                background: "rgba(17, 17, 26, 0.95)",
                border: "1px solid rgba(168,85,247,0.2)",
                borderRadius: "16px",
                color: "#fff",
              }}
            />
            <Area
              type="monotone"
              dataKey="xp"
              stroke="rgba(196,132,252,1)"
              fill="rgba(196,132,252,0.22)"
              strokeWidth={3}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}