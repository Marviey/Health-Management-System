import { useState } from "react"
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"
import StatCard from "../ui/StatCard"

const hospitalGrowth = [
  { month: "Jan", hospitals: 1820 },
  { month: "Feb", hospitals: 1940 },
  { month: "Mar", hospitals: 2050 },
  { month: "Apr", hospitals: 2120 },
  { month: "May", hospitals: 2210 },
  { month: "Jun", hospitals: 2340 },
  { month: "Jul", hospitals: 2400 },
]

const patientGrowth = [
  { month: "Jan", patients: 14200000 },
  { month: "Feb", patients: 14900000 },
  { month: "Mar", patients: 15600000 },
  { month: "Apr", patients: 16100000 },
  { month: "May", patients: 17000000 },
  { month: "Jun", patients: 18100000 },
  { month: "Jul", patients: 18700000 },
]

const diseaseTrends = [
  {
    month: "Jan",
    malaria: 42000,
    typhoid: 18000,
    hypertension: 31000,
    diabetes: 22000,
    tb: 8400,
  },
  {
    month: "Feb",
    malaria: 38000,
    typhoid: 16000,
    hypertension: 33000,
    diabetes: 23000,
    tb: 7800,
  },
  {
    month: "Mar",
    malaria: 51000,
    typhoid: 21000,
    hypertension: 35000,
    diabetes: 24000,
    tb: 9100,
  },
  {
    month: "Apr",
    malaria: 61000,
    typhoid: 28000,
    hypertension: 34000,
    diabetes: 25000,
    tb: 9800,
  },
  {
    month: "May",
    malaria: 74000,
    typhoid: 24000,
    hypertension: 36000,
    diabetes: 26000,
    tb: 10200,
  },
  {
    month: "Jun",
    malaria: 82000,
    typhoid: 19000,
    hypertension: 38000,
    diabetes: 27500,
    tb: 11000,
  },
  {
    month: "Jul",
    malaria: 69000,
    typhoid: 22000,
    hypertension: 39000,
    diabetes: 28000,
    tb: 10400,
  },
]

const admissionsMonthly = [
  { month: "Jan", emergency: 12400, elective: 31200, maternity: 8800 },
  { month: "Feb", emergency: 11800, elective: 29400, maternity: 9200 },
  { month: "Mar", emergency: 13600, elective: 32800, maternity: 9800 },
  { month: "Apr", emergency: 14200, elective: 34100, maternity: 10200 },
  { month: "May", emergency: 13100, elective: 31900, maternity: 9600 },
  { month: "Jun", emergency: 15400, elective: 36200, maternity: 10800 },
  { month: "Jul", emergency: 14800, elective: 35100, maternity: 10400 },
]

const topDiseases = [
  { name: "Malaria", value: 28, color: "#0284c7" },
  { name: "Hypertension", value: 22, color: "#059669" },
  { name: "Typhoid", value: 16, color: "#f59e0b" },
  { name: "Diabetes", value: 18, color: "#7c3aed" },
  { name: "Tuberculosis", value: 9, color: "#ef4444" },
  { name: "Others", value: 7, color: "#94a3b8" },
]

const fmt = (n) =>
  n >= 1000000
    ? `${(n / 1000000).toFixed(1)}M`
    : n >= 1000
      ? `${(n / 1000).toFixed(0)}K`
      : String(n)

const TOOLTIP_STYLE = {
  background: "var(--card)",
  border: "1px solid var(--border)",
  borderRadius: "10px",
  fontSize: "12px",
}

export default function OverviewSection() {
  return (
    <div className="space-y-6">
      {/* Stats grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        <StatCard
          icon="🏥"
          label="Registered Hospitals"
          value="2,400"
          sub="Across 6 states"
          color="#0284c7"
          delta="+12%"
        />
        <StatCard
          icon="⏳"
          label="Pending Applications"
          value="47"
          sub="Awaiting review"
          color="#f59e0b"
          delta="+8"
        />
        <StatCard
          icon="✅"
          label="Active Hospitals"
          value="2,318"
          sub="Fully operational"
          color="#059669"
          delta="+3.1%"
        />
        <StatCard
          icon="⛔"
          label="Suspended"
          value="35"
          sub="Compliance issues"
          color="#ef4444"
        />
        <StatCard
          icon="👥"
          label="Total Patients"
          value="18.7M"
          sub="National registry"
          color="#7c3aed"
          delta="+4.2%"
        />
        <StatCard
          icon="👨‍⚕️"
          label="Doctors"
          value="34,500"
          sub="Licensed & verified"
          color="#0891b2"
          delta="+820"
        />
        <StatCard
          icon="👩‍⚕️"
          label="Nurses"
          value="98,200"
          sub="Active nationwide"
          color="#ec4899"
          delta="+2.1%"
        />
        <StatCard
          icon="💰"
          label="Revenue Tracked"
          value="₦48.2B"
          sub="Monthly insurance volume"
          color="#f59e0b"
          delta="+6.8%"
        />
        <StatCard
          icon="🔴"
          label="Active Sessions"
          value="12,481"
          sub="Right now"
          color="#ef4444"
        />
        <StatCard
          icon="🦠"
          label="Disease Alerts"
          value="2"
          sub="Active outbreaks"
          color="#f97316"
        />
      </div>

      {/* Charts row 1 */}
      <div className="grid lg:grid-cols-2 gap-4">
        <div className="glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="font-bold text-foreground">
                Hospital Network Growth
              </div>
              <div className="text-xs text-muted-foreground">
                Registered hospitals — 2025
              </div>
            </div>
            <span className="badge bg-primary/10 text-primary border border-primary/20">
              2025 YTD
            </span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={hospitalGrowth}>
              <defs>
                <linearGradient id="hosp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0284c7" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#0284c7" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
              />
              <YAxis tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} />
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Area
                type="monotone"
                dataKey="hospitals"
                stroke="#0284c7"
                strokeWidth={2}
                fill="url(#hosp)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="font-bold text-foreground">
                Patient Registry Growth
              </div>
              <div className="text-xs text-muted-foreground">
                Registered patients — 2025
              </div>
            </div>
            <span className="badge bg-emerald-500/10 text-emerald-600 border border-emerald-500/20">
              +31.7%
            </span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={patientGrowth}>
              <defs>
                <linearGradient id="pat" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#059669" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#059669" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
              />
              <YAxis
                tick={{
                  fontSize: 11,
                  fill: "var(--muted-foreground)",
                  tickFormatter: (v) => fmt(v),
                }}
              />
              <Tooltip
                formatter={(v) => [fmt(v), "Patients"]}
                contentStyle={TOOLTIP_STYLE}
              />
              <Area
                type="monotone"
                dataKey="patients"
                stroke="#059669"
                strokeWidth={2}
                fill="url(#pat)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts row 2 */}
      <div className="grid lg:grid-cols-3 gap-4">
        <div className="glass-card p-5 lg:col-span-2">
          <div className="font-bold text-foreground mb-1">Disease Trends</div>
          <div className="text-xs text-muted-foreground mb-4">
            Top 5 diseases — monthly cases
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={diseaseTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
              />
              <YAxis
                tick={{
                  fontSize: 11,
                  fill: "var(--muted-foreground)",
                  tickFormatter: (v) => fmt(v),
                }}
              />
              <Tooltip
                formatter={(v) => [fmt(v), ""]}
                contentStyle={TOOLTIP_STYLE}
              />
              <Legend
                iconType="circle"
                iconSize={8}
                wrapperStyle={{ fontSize: "11px" }}
              />
              <Line
                type="monotone"
                dataKey="malaria"
                stroke="#0284c7"
                strokeWidth={2}
                dot={false}
                name="Malaria"
              />
              <Line
                type="monotone"
                dataKey="hypertension"
                stroke="#059669"
                strokeWidth={2}
                dot={false}
                name="Hypertension"
              />
              <Line
                type="monotone"
                dataKey="typhoid"
                stroke="#f59e0b"
                strokeWidth={2}
                dot={false}
                name="Typhoid"
              />
              <Line
                type="monotone"
                dataKey="diabetes"
                stroke="#7c3aed"
                strokeWidth={2}
                dot={false}
                name="Diabetes"
              />
              <Line
                type="monotone"
                dataKey="tb"
                stroke="#ef4444"
                strokeWidth={2}
                dot={false}
                name="TB"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card p-5">
          <div className="font-bold text-foreground mb-1">Top Diseases</div>
          <div className="text-xs text-muted-foreground mb-4">
            National distribution
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={topDiseases}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={70}
                paddingAngle={3}
                dataKey="value"
              >
                {topDiseases.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(v) => [`${v}%`, ""]}
                contentStyle={TOOLTIP_STYLE}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5">
            {topDiseases.map((d) => (
              <div
                key={d.name}
                className="flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-1.5">
                  <div
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ background: d.color }}
                  />
                  <span className="text-muted-foreground">{d.name}</span>
                </div>
                <span className="font-mono font-semibold text-foreground">
                  {d.value}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Admissions */}
      <div className="glass-card p-5">
        <div className="font-bold text-foreground mb-1">Monthly Admissions</div>
        <div className="text-xs text-muted-foreground mb-4">
          Emergency, Elective & Maternity — 2025
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={admissionsMonthly}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
            />
            <YAxis
              tick={{
                fontSize: 11,
                fill: "var(--muted-foreground)",
                tickFormatter: (v) => fmt(v),
              }}
            />
            <Tooltip
              formatter={(v) => [fmt(v), ""]}
              contentStyle={TOOLTIP_STYLE}
            />
            <Legend
              iconType="square"
              iconSize={10}
              wrapperStyle={{ fontSize: "11px" }}
            />
            <Bar
              dataKey="emergency"
              fill="#ef4444"
              radius={[4, 4, 0, 0]}
              name="Emergency"
            />
            <Bar
              dataKey="elective"
              fill="#0284c7"
              radius={[4, 4, 0, 0]}
              name="Elective"
            />
            <Bar
              dataKey="maternity"
              fill="#ec4899"
              radius={[4, 4, 0, 0]}
              name="Maternity"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
