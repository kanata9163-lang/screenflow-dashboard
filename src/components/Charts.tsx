"use client";

import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  LineChart,
  Line,
} from "recharts";

// GA4 color palette
const GA_COLORS = ["#4285f4", "#ea4335", "#fbbc04", "#34a853", "#ff6d01", "#46bdc6", "#7baaf7", "#f07b72"];

function formatTime(seconds: number): string {
  if (seconds >= 3600) return `${(seconds / 3600).toFixed(1)}h`;
  if (seconds >= 60) return `${Math.round(seconds / 60)}m`;
  return `${seconds}s`;
}

const GA4Tooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white rounded-lg shadow-lg border border-[#dadce0] px-3 py-2 text-[12px]">
      <p className="font-medium text-[#3c4043] mb-1">{label}</p>
      {payload.map((p: any, i: number) => (
        <div key={i} className="flex items-center gap-2 py-0.5">
          <div className="w-[10px] h-[10px] rounded-sm" style={{ background: p.color }} />
          <span className="text-[#5f6368]">{p.name}:</span>
          <span className="font-medium text-[#202124]">{typeof p.value === "number" ? p.value.toLocaleString() : p.value}</span>
        </div>
      ))}
    </div>
  );
};

// GA4 line chart (main overview chart)
interface ActivityChartProps {
  data: { hour: number; count: number }[];
}

export function ActivityChart({ data }: ActivityChartProps) {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
        <CartesianGrid stroke="#e8eaed" strokeDasharray="none" vertical={false} />
        <XAxis
          dataKey="hour"
          tickFormatter={(h) => `${String(h).padStart(2, "0")}`}
          tick={{ fontSize: 11, fill: "#80868b" }}
          axisLine={{ stroke: "#e8eaed" }}
          tickLine={false}
        />
        <YAxis
          tick={{ fontSize: 11, fill: "#80868b" }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip content={<GA4Tooltip />} />
        <Line
          type="monotone"
          dataKey="count"
          name="撮影数"
          stroke="#4285f4"
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4, fill: "#4285f4", stroke: "#fff", strokeWidth: 2 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

// GA4 donut chart
interface CategoryChartProps {
  data: { name: string; minutes: number; color: string }[];
}

const CATEGORY_LABELS: Record<string, string> = {
  coding: "コーディング",
  meeting: "会議",
  email: "メール",
  chat: "チャット",
  research: "調査",
  document: "ドキュメント",
  design: "デザイン",
  other: "その他",
};

export function CategoryChart({ data }: CategoryChartProps) {
  const chartData = data.map((d, i) => ({
    ...d,
    displayName: CATEGORY_LABELS[d.name] || d.name,
    color: GA_COLORS[i % GA_COLORS.length],
  }));

  return (
    <div className="flex items-center">
      <div className="w-[160px] h-[160px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={45}
              outerRadius={70}
              paddingAngle={1}
              dataKey="minutes"
              nameKey="displayName"
              strokeWidth={0}
            >
              {chartData.map((entry, index) => (
                <Cell key={index} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null;
                const d = payload[0].payload;
                return (
                  <div className="bg-white rounded shadow-lg border border-[#dadce0] px-3 py-2 text-[12px]">
                    <span className="font-medium text-[#202124]">{d.displayName}: {d.minutes}分</span>
                  </div>
                );
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="ml-3 space-y-1.5">
        {chartData.map((d, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="w-[10px] h-[10px] rounded-sm flex-shrink-0" style={{ background: d.color }} />
            <span className="text-[12px] text-[#3c4043]">{d.displayName}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// GA4 horizontal bar chart
interface AppUsageChartProps {
  data: { name: string; seconds: number; color: string }[];
}

export function AppUsageChart({ data }: AppUsageChartProps) {
  const chartData = data.map((d, i) => ({
    ...d,
    color: GA_COLORS[i % GA_COLORS.length],
  }));

  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={chartData} layout="vertical" margin={{ top: 0, right: 5, left: 0, bottom: 0 }}>
        <CartesianGrid horizontal={false} stroke="#e8eaed" />
        <XAxis
          type="number"
          tickFormatter={formatTime}
          tick={{ fontSize: 11, fill: "#80868b" }}
          axisLine={{ stroke: "#e8eaed" }}
          tickLine={false}
        />
        <YAxis
          type="category"
          dataKey="name"
          width={70}
          tick={{ fontSize: 12, fill: "#3c4043" }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip content={({ active, payload }) => {
          if (!active || !payload?.length) return null;
          const d = payload[0].payload;
          return (
            <div className="bg-white rounded shadow-lg border border-[#dadce0] px-3 py-2 text-[12px]">
              <span className="font-medium text-[#202124]">{d.name}: {formatTime(d.seconds)}</span>
            </div>
          );
        }} />
        <Bar dataKey="seconds" radius={[0, 2, 2, 0]} barSize={16}>
          {chartData.map((entry, index) => (
            <Cell key={index} fill={entry.color} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

// GA4 area chart for trends
interface WeeklyTrendChartProps {
  data: { date: string; screenshots: number; activeMinutes: number }[];
}

export function WeeklyTrendChart({ data }: WeeklyTrendChartProps) {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
        <CartesianGrid stroke="#e8eaed" strokeDasharray="none" vertical={false} />
        <XAxis
          dataKey="date"
          tick={{ fontSize: 10, fill: "#80868b" }}
          axisLine={{ stroke: "#e8eaed" }}
          tickLine={false}
        />
        <YAxis tick={{ fontSize: 11, fill: "#80868b" }} axisLine={false} tickLine={false} />
        <Tooltip content={<GA4Tooltip />} />
        <Legend
          iconType="square"
          iconSize={10}
          formatter={(v: string) => <span className="text-[12px] text-[#3c4043]">{v}</span>}
        />
        <Line type="monotone" dataKey="screenshots" name="撮影数" stroke="#4285f4" strokeWidth={2} dot={false} />
        <Line type="monotone" dataKey="activeMinutes" name="稼働時間(分)" stroke="#34a853" strokeWidth={2} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}
