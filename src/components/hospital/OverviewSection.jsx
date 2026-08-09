import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"
import StatCard from "../ui/StatCard"
import Badge from "../ui/Badge"

const weeklyPatients = [
  { day: "Mon", new: 48, returning: 82, emergency: 12 },
  { day: "Tue", new: 62, returning: 95, emergency: 8 },
  { day: "Wed", new: 55, returning: 88, emergency: 15 },
  { day: "Thu", new: 71, returning: 102, emergency: 11 },
  { day: "Fri", new: 59, returning: 91, emergency: 19 },
  { day: "Sat", new: 38, returning: 61, emergency: 24 },
  { day: "Sun", new: 28, returning: 42, emergency: 31 },
]

const revenueData = [
  {
    month: "Jan",
    consultation: 4200000,
    pharmacy: 2800000,
    lab: 1900000,
    insurance: 5100000,
  },
  {
    month: "Feb",
    consultation: 3900000,
    pharmacy: 3100000,
    lab: 2200000,
    insurance: 4800000,
  },
  {
    month: "Mar",
    consultation: 4600000,
    pharmacy: 3400000,
    lab: 2500000,
    insurance: 5600000,
  },
  {
    month: "Apr",
    consultation: 4100000,
    pharmacy: 3200000,
    lab: 2300000,
    insurance: 5200000,
  },
  {
    month: "May",
    consultation: 4800000,
    pharmacy: 3700000,
    lab: 2800000,
    insurance: 6100000,
  },
  {
    month: "Jun",
    consultation: 5200000,
    pharmacy: 4000000,
    lab: 3100000,
    insurance: 6800000,
  },
  {
    month: "Jul",
    consultation: 4900000,
    pharmacy: 3800000,
    lab: 2900000,
    insurance: 6400000,
  },
]

const RECENT_PATIENTS = [
  {
    id: "PAT-00421",
    name: "Chidinma Nwosu",
    age: 34,
    gender: "F",
    condition: "Malaria + Anaemia",
    ward: "Female Medical",
    status: "Admitted",
    since: "2025-07-22",
  },
  {
    id: "PAT-00388",
    name: "Musa Abdullahi",
    age: 52,
    gender: "M",
    condition: "Hypertensive Crisis",
    ward: "ICU",
    status: "Critical",
    since: "2025-07-23",
  },
  {
    id: "PAT-00399",
    name: "Grace Adeyemi",
    age: 28,
    gender: "F",
    condition: "Post-op C-Section",
    ward: "Maternity",
    status: "Stable",
    since: "2025-07-24",
  },
  {
    id: "PAT-00412",
    name: "Ibrahim Hassan",
    age: 45,
    gender: "M",
    condition: "Type 2 Diabetes",
    ward: "Male Medical",
    status: "Improving",
    since: "2025-07-21",
  },
  {
    id: "PAT-00430",
    name: "Ngozi Okonkwo",
    age: 19,
    gender: "F",
    condition: "Appendicitis",
    ward: "Surgical",
    status: "Pre-op",
    since: "2025-07-25",
  },
]

const PAT_STATUS_COLORS = {
  Admitted: "blue",
  Critical: "red",
  Stable: "green",
  Improving: "cyan",
  "Pre-op": "purple",
}

const fmt = (n) => `₦${(n / 1000000).toFixed(1)}M`

const TOOLTIP_STYLE = {
  background: "var(--card)",
  border: "1px solid var(--border)",
  borderRadius: "10px",
  fontSize: "12px",
}

export default function OverviewSection({ color, setActiveSection }) {
  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        <StatCard
          icon="👥"
          label="Today's Patients"
          value="147"
          sub="As of 14:32"
          color={color}
          delta="+12"
        />
        <StatCard
          icon="📅"
          label="Appointments"
          value="38"
          sub="Today's schedule"
          color="#f59e0b"
        />
        <StatCard
          icon="🛏️"
          label="Admissions"
          value="23"
          sub="Current inpatients"
          color="#7c3aed"
        />
        <StatCard
          icon="🚪"
          label="Discharges"
          value="11"
          sub="Today"
          color="#059669"
        />
        <StatCard
          icon="🚨"
          label="Emergency"
          value="6"
          sub="Active cases"
          color="#ef4444"
          delta="+2"
        />
        <StatCard
          icon="💰"
          label="Today's Revenue"
          value="₦2.4M"
          sub="Across all services"
          color="#0284c7"
          delta="+8.2%"
        />
        <StatCard
          icon="💊"
          label="Pharmacy Sales"
          value="₦842K"
          sub="Today"
          color="#ec4899"
        />
        <StatCard
          icon="🔬"
          label="Lab Requests"
          value="52"
          sub="Today's tests"
          color="#0891b2"
        />
        <StatCard
          icon="🛏️"
          label="Available Beds"
          value="34/120"
          sub="Bed occupancy: 71.7%"
          color="#f59e0b"
        />
        <StatCard
          icon="👔"
          label="Staff on Duty"
          value="84"
          sub="Present today"
          color="#059669"
        />
      </div>

      {/* Quick actions */}
      <div className="glass-card p-5">
        <div className="font-bold text-foreground mb-4">Quick Actions</div>
        <div className="flex flex-wrap gap-3">
          {[
            { label: "New Patient", icon: "➕", color: color },
            { label: "Book Appointment", icon: "📅", color: "#f59e0b" },
            { label: "Emergency Admit", icon: "🚨", color: "#ef4444" },
            { label: "Lab Request", icon: "🔬", color: "#0891b2" },
            { label: "Issue Prescription", icon: "💊", color: "#7c3aed" },
            { label: "Generate Invoice", icon: "🧾", color: "#059669" },
            { label: "Refer Patient", icon: "↗️", color: "#ec4899" },
          ].map((action) => (
            <button
              key={action.label}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all hover:-translate-y-0.5 hover:shadow-md"
              style={{
                background: `${action.color}18`,
                color: action.color,
                border: `1px solid ${action.color}30`,
              }}
            >
              {action.icon} {action.label}
            </button>
          ))}
        </div>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-4">
        <div className="glass-card p-5">
          <div className="font-bold text-foreground mb-1">
            Weekly Patient Flow
          </div>
          <div className="text-xs text-muted-foreground mb-4">
            New, returning & emergency — this week
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weeklyPatients}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis
                dataKey="day"
                tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
              />
              <YAxis tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} />
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Legend
                iconType="square"
                iconSize={8}
                wrapperStyle={{ fontSize: "11px" }}
              />
              <Bar
                dataKey="new"
                fill={color}
                radius={[4, 4, 0, 0]}
                name="New"
              />
              <Bar
                dataKey="returning"
                fill="#0891b2"
                radius={[4, 4, 0, 0]}
                name="Returning"
              />
              <Bar
                dataKey="emergency"
                fill="#ef4444"
                radius={[4, 4, 0, 0]}
                name="Emergency"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card p-5">
          <div className="font-bold text-foreground mb-1">Monthly Revenue</div>
          <div className="text-xs text-muted-foreground mb-4">
            By service category — 2025
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={revenueData}>
              <defs>
                {["consultation", "pharmacy", "lab", "insurance"].map(
                  (k, i) => (
                    <linearGradient
                      key={k}
                      id={`rev-${k}`}
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="5%"
                        stopColor={[color, "#ec4899", "#0891b2", "#059669"][i]}
                        stopOpacity={0.3}
                      />
                      <stop
                        offset="95%"
                        stopColor={[color, "#ec4899", "#0891b2", "#059669"][i]}
                        stopOpacity={0.02}
                      />
                    </linearGradient>
                  ),
                )}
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
                  tickFormatter: fmt,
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
              <Area
                type="monotone"
                dataKey="insurance"
                stroke="#059669"
                fill="url(#rev-insurance)"
                strokeWidth={1.5}
                name="Insurance"
              />
              <Area
                type="monotone"
                dataKey="consultation"
                stroke={color}
                fill={`url(#rev-consultation)`}
                strokeWidth={1.5}
                name="Consultation"
              />
              <Area
                type="monotone"
                dataKey="pharmacy"
                stroke="#ec4899"
                fill="url(#rev-pharmacy)"
                strokeWidth={1.5}
                name="Pharmacy"
              />
              <Area
                type="monotone"
                dataKey="lab"
                stroke="#0891b2"
                fill="url(#rev-lab)"
                strokeWidth={1.5}
                name="Laboratory"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent patients */}
      <div className="glass-card overflow-hidden">
        <div className="p-4 border-b border-border flex items-center justify-between">
          <div className="font-bold text-foreground">Current Inpatients</div>
          <button
            className="text-xs text-primary font-semibold hover:underline"
            onClick={() => setActiveSection("patients")}
          >
            View all →
          </button>
        </div>
        <table className="w-full data-table">
          <thead>
            <tr className="border-b border-border">
              {[
                "Patient ID",
                "Name",
                "Age/Gender",
                "Condition",
                "Ward",
                "Status",
                "Admitted",
              ].map((h) => (
                <th
                  key={h}
                  className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {RECENT_PATIENTS.map((p) => (
              <tr key={p.id} className="border-b border-border last:border-0">
                <td className="px-4 py-3 font-mono text-xs text-primary">
                  {p.id}
                </td>
                <td className="px-4 py-3 font-semibold text-sm text-foreground">
                  {p.name}
                </td>
                <td className="px-4 py-3 text-sm text-muted-foreground">
                  {p.age} / {p.gender}
                </td>
                <td className="px-4 py-3 text-sm text-foreground">
                  {p.condition}
                </td>
                <td className="px-4 py-3 text-sm text-muted-foreground">
                  {p.ward}
                </td>
                <td className="px-4 py-3">
                  <Badge color={PAT_STATUS_COLORS[p.status]}>{p.status}</Badge>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                  {p.since}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
