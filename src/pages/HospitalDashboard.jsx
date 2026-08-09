import { useState } from "react"
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"
import DashboardLayout from "../components/DashboardLayout"

const NAV_ITEMS = [
  { id: "overview", icon: "📊", label: "Dashboard Overview" },
  { id: "patients", icon: "👥", label: "Patients" },
  { id: "emr", icon: "📋", label: "Medical Records" },
  { id: "appointments", icon: "📅", label: "Appointments", badge: 8 },
  { id: "admissions", icon: "🛏️", label: "Admissions" },
  { id: "doctor", icon: "👨‍⚕️", label: "Doctor Portal" },
  { id: "nurse", icon: "👩‍⚕️", label: "Nurse Station" },
  { id: "laboratory", icon: "🔬", label: "Laboratory", badge: 12 },
  { id: "pharmacy", icon: "💊", label: "Pharmacy" },
  { id: "billing", icon: "🧾", label: "Billing & Payments" },
  { id: "referrals", icon: "↗️", label: "Referrals" },
  { id: "staff", icon: "👔", label: "Staff Management" },
  { id: "inventory", icon: "📦", label: "Drug Inventory", badge: 3 },
  { id: "surgery", icon: "🔪", label: "Surgery" },
  { id: "analytics", icon: "📈", label: "Analytics" },
  { id: "settings", icon: "⚙️", label: "Settings" },
]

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

const APPOINTMENTS = [
  {
    id: "APT-0841",
    patient: "Chidinma Nwosu",
    time: "09:00",
    doctor: "Dr. Emeka Obi",
    type: "Consultation",
    status: "Confirmed",
  },
  {
    id: "APT-0842",
    patient: "Musa Abdullahi",
    time: "09:30",
    doctor: "Dr. Amina Bello",
    type: "Follow-up",
    status: "Confirmed",
  },
  {
    id: "APT-0843",
    patient: "Grace Adeyemi",
    time: "10:00",
    doctor: "Dr. Tunde Fashola",
    type: "Surgery",
    status: "Pending",
  },
  {
    id: "APT-0844",
    patient: "Ibrahim Hassan",
    time: "10:30",
    doctor: "Dr. Emeka Obi",
    type: "Laboratory",
    status: "Confirmed",
  },
  {
    id: "APT-0845",
    patient: "Ngozi Okonkwo",
    time: "11:00",
    doctor: "Dr. Funmi Adesanya",
    type: "Dental",
    status: "Cancelled",
  },
  {
    id: "APT-0846",
    patient: "Aisha Garba",
    time: "11:30",
    doctor: "Dr. Amina Bello",
    type: "Vaccination",
    status: "Confirmed",
  },
  {
    id: "APT-0847",
    patient: "Oluwaseun Adebayo",
    time: "14:00",
    doctor: "Dr. Tunde Fashola",
    type: "Eye",
    status: "Pending",
  },
  {
    id: "APT-0848",
    patient: "Fatima Yusuf",
    time: "14:30",
    doctor: "Dr. Funmi Adesanya",
    type: "Consultation",
    status: "Confirmed",
  },
]

const LAB_REQUESTS = [
  {
    id: "LAB-0221",
    patient: "Chidinma Nwosu",
    test: "Full Blood Count",
    doctor: "Dr. Emeka Obi",
    time: "08:45",
    status: "Completed",
    priority: "Normal",
  },
  {
    id: "LAB-0222",
    patient: "Musa Abdullahi",
    test: "Malaria RDT",
    doctor: "Dr. Amina Bello",
    time: "09:12",
    status: "In Progress",
    priority: "Urgent",
  },
  {
    id: "LAB-0223",
    patient: "Ibrahim Hassan",
    test: "Typhoid (Widal)",
    doctor: "Dr. Emeka Obi",
    time: "09:30",
    status: "Pending",
    priority: "Normal",
  },
  {
    id: "LAB-0224",
    patient: "Aisha Garba",
    test: "Urinalysis",
    doctor: "Dr. Funmi Adesanya",
    time: "10:05",
    status: "Pending",
    priority: "Normal",
  },
  {
    id: "LAB-0225",
    patient: "EMERGENCY PAT",
    test: "Blood Group & Crossmatch",
    doctor: "Dr. Tunde Fashola",
    time: "10:22",
    status: "In Progress",
    priority: "CRITICAL",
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

const INVENTORY_ALERTS = [
  {
    drug: "Artesunate 200mg Inj.",
    batch: "BAT-2024-0812",
    stock: 8,
    min: 50,
    expiry: "2025-10-01",
    status: "Critical",
  },
  {
    drug: "Amoxicillin 500mg Cap.",
    batch: "BAT-2024-0756",
    stock: 24,
    min: 100,
    expiry: "2025-08-15",
    status: "Low",
  },
  {
    drug: "IV Fluid NS 0.9%",
    batch: "BAT-2025-0121",
    stock: 45,
    min: 120,
    expiry: "2026-03-20",
    status: "Low",
  },
  {
    drug: "Metronidazole 500mg",
    batch: "BAT-2024-0901",
    stock: 112,
    min: 100,
    expiry: "2025-09-30",
    status: "Expiring",
  },
]

const fmt = (n) => `₦${(n / 1000000).toFixed(1)}M`

const APT_STATUS_COLORS = {
  Confirmed: "bg-emerald-500/15 text-emerald-600 border-emerald-500/30",
  Pending: "bg-yellow-500/15 text-yellow-600 border-yellow-500/30",
  Cancelled: "bg-red-500/15 text-red-600 border-red-500/30",
}
const LAB_STATUS_COLORS = {
  Completed: "bg-emerald-500/15 text-emerald-600 border-emerald-500/30",
  "In Progress": "bg-blue-500/15 text-blue-600 border-blue-500/30",
  Pending: "bg-yellow-500/15 text-yellow-600 border-yellow-500/30",
}
const LAB_PRIORITY_COLORS = {
  Normal: "bg-gray-500/10 text-gray-500 border-gray-500/20",
  Urgent: "bg-orange-500/15 text-orange-600 border-orange-500/30",
  CRITICAL: "bg-red-500/20 text-red-600 border-red-500/40",
}
const PAT_STATUS_COLORS = {
  Admitted: "bg-blue-500/15 text-blue-600 border-blue-500/30",
  Critical: "bg-red-500/20 text-red-600 border-red-500/40",
  Stable: "bg-emerald-500/15 text-emerald-600 border-emerald-500/30",
  Improving: "bg-cyan-500/15 text-cyan-600 border-cyan-500/30",
  "Pre-op": "bg-purple-500/15 text-purple-600 border-purple-500/30",
}
const INV_STATUS_COLORS = {
  Critical: "bg-red-500/20 text-red-600 border-red-500/40",
  Low: "bg-yellow-500/15 text-yellow-600 border-yellow-500/30",
  Expiring: "bg-orange-500/15 text-orange-600 border-orange-500/30",
}

export default function HospitalDashboard({
  navigate,
  hospital,
  darkMode,
  setDarkMode,
}) {
  const [activeSection, setActiveSection] = useState("overview")
  const color = hospital === "Alpha" ? "#0284c7" : "#059669"

  const StatCard = ({ icon, label, value, sub, delta, color: c }) => (
    <div className="glass-card p-5 hover:shadow-lg transition-all">
      <div className="flex items-start justify-between mb-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
          style={{ background: `${c}18` }}
        >
          {icon}
        </div>
        {delta && (
          <span
            className={`text-xs font-mono ${delta.startsWith("+") ? "text-emerald-500" : "text-red-500"}`}
          >
            {delta}
          </span>
        )}
      </div>
      <div className="stat-number text-2xl font-extrabold text-foreground mb-0.5">
        {value}
      </div>
      <div className="text-sm font-semibold text-foreground mb-1">{label}</div>
      {sub && <div className="text-xs text-muted-foreground">{sub}</div>}
    </div>
  )

  const renderContent = () => {
    if (activeSection === "overview") {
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
                  <YAxis
                    tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: "10px",
                      fontSize: "12px",
                    }}
                  />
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
              <div className="font-bold text-foreground mb-1">
                Monthly Revenue
              </div>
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
                            stopColor={
                              [color, "#ec4899", "#0891b2", "#059669"][i]
                            }
                            stopOpacity={0.3}
                          />
                          <stop
                            offset="95%"
                            stopColor={
                              [color, "#ec4899", "#0891b2", "#059669"][i]
                            }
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
                    contentStyle={{
                      background: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: "10px",
                      fontSize: "12px",
                    }}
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
              <div className="font-bold text-foreground">
                Current Inpatients
              </div>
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
                  <tr
                    key={p.id}
                    className="border-b border-border last:border-0"
                  >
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
                      <span
                        className={`badge border ${PAT_STATUS_COLORS[p.status]}`}
                      >
                        {p.status}
                      </span>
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

    if (activeSection === "appointments") {
      return (
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex-1 glass-card p-4 flex items-center gap-3">
              <span className="text-xl">📅</span>
              <div>
                <div className="font-bold text-foreground">
                  Today: July 25, 2025
                </div>
                <div className="text-xs text-muted-foreground">
                  38 appointments scheduled · 8 pending confirmation
                </div>
              </div>
            </div>
            <button className="px-4 py-2.5 rounded-xl gradient-primary text-white text-sm font-bold">
              + New Appointment
            </button>
          </div>

          <div className="glass-card overflow-hidden">
            <table className="w-full data-table">
              <thead>
                <tr className="border-b border-border">
                  {[
                    "Apt. ID",
                    "Patient",
                    "Time",
                    "Doctor",
                    "Type",
                    "Status",
                    "Actions",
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
                {APPOINTMENTS.map((a) => (
                  <tr
                    key={a.id}
                    className="border-b border-border last:border-0"
                  >
                    <td className="px-4 py-3 font-mono text-xs text-primary">
                      {a.id}
                    </td>
                    <td className="px-4 py-3 font-semibold text-sm text-foreground">
                      {a.patient}
                    </td>
                    <td className="px-4 py-3 font-mono text-sm text-foreground">
                      {a.time}
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">
                      {a.doctor}
                    </td>
                    <td className="px-4 py-3">
                      <span className="badge bg-primary/10 text-primary border border-primary/20">
                        {a.type}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`badge border ${APT_STATUS_COLORS[a.status]}`}
                      >
                        {a.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        <button className="px-2 py-1 text-xs rounded bg-muted hover:bg-border text-muted-foreground transition-all">
                          View
                        </button>
                        <button className="px-2 py-1 text-xs rounded bg-muted hover:bg-border text-muted-foreground transition-all">
                          Reschedule
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )
    }

    if (activeSection === "laboratory") {
      return (
        <div className="space-y-4">
          <div className="grid sm:grid-cols-4 gap-4">
            {[
              { label: "Pending", value: "18", color: "#f59e0b" },
              { label: "In Progress", value: "7", color: "#0284c7" },
              { label: "Completed Today", value: "27", color: "#059669" },
              { label: "Critical Results", value: "2", color: "#ef4444" },
            ].map((s) => (
              <div key={s.label} className="glass-card p-4 text-center">
                <div
                  className="stat-number text-3xl font-extrabold mb-1"
                  style={{ color: s.color }}
                >
                  {s.value}
                </div>
                <div className="text-sm text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="glass-card overflow-hidden">
            <div className="p-4 border-b border-border flex justify-between">
              <div className="font-bold text-foreground">
                Active Lab Requests
              </div>
              <button className="px-3 py-1.5 rounded-lg gradient-primary text-white text-xs font-semibold">
                + New Request
              </button>
            </div>
            <table className="w-full data-table">
              <thead>
                <tr className="border-b border-border">
                  {[
                    "Lab ID",
                    "Patient",
                    "Test",
                    "Requesting Doctor",
                    "Time",
                    "Priority",
                    "Status",
                    "Actions",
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
                {LAB_REQUESTS.map((l) => (
                  <tr
                    key={l.id}
                    className="border-b border-border last:border-0"
                  >
                    <td className="px-4 py-3 font-mono text-xs text-primary">
                      {l.id}
                    </td>
                    <td className="px-4 py-3 font-semibold text-sm text-foreground">
                      {l.patient}
                    </td>
                    <td className="px-4 py-3 text-sm text-foreground">
                      {l.test}
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">
                      {l.doctor}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                      {l.time}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`badge border ${LAB_PRIORITY_COLORS[l.priority]}`}
                      >
                        {l.priority}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`badge border ${LAB_STATUS_COLORS[l.status]}`}
                      >
                        {l.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button className="px-2 py-1 text-xs rounded bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-all">
                        {l.status === "Completed" ? "View Result" : "Update"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )
    }

    if (activeSection === "inventory") {
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-lg text-foreground">
              Drug Inventory Alerts
            </h3>
            <button className="px-4 py-2 rounded-xl gradient-primary text-white text-sm font-semibold">
              + Create Purchase Order
            </button>
          </div>

          {INVENTORY_ALERTS.map((item) => (
            <div
              key={item.drug}
              className="glass-card p-5 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                  style={{
                    background:
                      item.status === "Critical"
                        ? "#ef444420"
                        : item.status === "Low"
                          ? "#f59e0b20"
                          : "#f9730020",
                  }}
                >
                  💊
                </div>
                <div>
                  <div className="font-semibold text-foreground">
                    {item.drug}
                  </div>
                  <div className="text-xs text-muted-foreground font-mono">
                    Batch: {item.batch} · Expires: {item.expiry}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <div
                    className="stat-number text-2xl font-bold"
                    style={{
                      color: item.status === "Critical" ? "#ef4444" : "#f59e0b",
                    }}
                  >
                    {item.stock}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Current stock
                  </div>
                </div>
                <div className="text-center">
                  <div className="stat-number text-lg font-bold text-muted-foreground">
                    {item.min}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Min required
                  </div>
                </div>
                <div className="w-24">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted-foreground">Level</span>
                    <span className="font-mono">
                      {Math.round((item.stock / item.min) * 100)}%
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${Math.min(100, Math.round((item.stock / item.min) * 100))}%`,
                        background:
                          item.status === "Critical" ? "#ef4444" : "#f59e0b",
                      }}
                    />
                  </div>
                </div>
                <span
                  className={`badge border ${INV_STATUS_COLORS[item.status]}`}
                >
                  {item.status}
                </span>
                <button className="px-3 py-1.5 text-xs rounded-lg bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-all font-semibold">
                  Order Stock
                </button>
              </div>
            </div>
          ))}

          <div className="glass-card p-5">
            <div className="font-bold text-foreground mb-4">
              Quick Stock Search
            </div>
            <input
              placeholder="Search drug name, batch number, or barcode..."
              className="w-full px-4 py-3 rounded-xl border border-border bg-muted text-foreground text-sm focus:outline-none focus:border-primary transition-colors"
            />
          </div>
        </div>
      )
    }

    if (activeSection === "emr") {
      const pat = RECENT_PATIENTS[0]
      return (
        <div className="space-y-4">
          <div className="glass-card p-5 flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl font-bold text-white"
                style={{ background: color }}
              >
                CN
              </div>
              <div>
                <div className="font-extrabold text-lg text-foreground">
                  {pat.name}
                </div>
                <div className="font-mono text-sm text-primary">{pat.id}</div>
                <div className="text-sm text-muted-foreground mt-1">
                  Age 34 · Female · Blood Group: O+ve · Genotype: AA
                </div>
                <div className="flex gap-2 mt-2">
                  <span className="badge bg-primary/10 text-primary border border-primary/20">
                    Inpatient
                  </span>
                  <span className="badge bg-red-500/10 text-red-500 border border-red-500/20">
                    ⚠ Penicillin Allergy
                  </span>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="px-3 py-1.5 text-xs rounded-lg bg-primary/10 text-primary border border-primary/20 font-semibold hover:bg-primary/20 transition-all">
                Share Record
              </button>
              <button className="px-3 py-1.5 text-xs rounded-lg bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 font-semibold hover:bg-emerald-500/20 transition-all">
                Discharge
              </button>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-4">
            <div className="glass-card p-5">
              <div className="font-bold text-foreground mb-4">
                Latest Vitals
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  {
                    label: "Temperature",
                    value: "38.4°C",
                    icon: "🌡️",
                    alert: true,
                  },
                  {
                    label: "Blood Pressure",
                    value: "124/82 mmHg",
                    icon: "🫀",
                    alert: false,
                  },
                  { label: "Pulse", value: "98 bpm", icon: "💓", alert: true },
                  {
                    label: "O₂ Saturation",
                    value: "96%",
                    icon: "🫁",
                    alert: false,
                  },
                  { label: "Weight", value: "62 kg", icon: "⚖️", alert: false },
                  {
                    label: "Blood Sugar",
                    value: "5.4 mmol/L",
                    icon: "💉",
                    alert: false,
                  },
                ].map((v) => (
                  <div
                    key={v.label}
                    className="p-3 rounded-xl bg-muted flex items-center gap-3"
                  >
                    <span className="text-xl">{v.icon}</span>
                    <div>
                      <div
                        className={`font-bold text-sm ${v.alert ? "text-orange-500" : "text-foreground"}`}
                      >
                        {v.value}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {v.label}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card p-5">
              <div className="font-bold text-foreground mb-4">
                Active Prescriptions
              </div>
              <div className="space-y-3">
                {[
                  {
                    drug: "Artemether + Lumefantrine 80/480mg",
                    dose: "4 tabs twice daily × 3 days",
                    route: "Oral",
                    status: "Active",
                  },
                  {
                    drug: "Ferrous Sulphate 200mg",
                    dose: "1 tab three times daily",
                    route: "Oral",
                    status: "Active",
                  },
                  {
                    drug: "Paracetamol 1g IV",
                    dose: "Every 6 hours PRN for fever",
                    route: "IV",
                    status: "PRN",
                  },
                ].map((rx) => (
                  <div
                    key={rx.drug}
                    className="p-3 rounded-xl border border-border"
                  >
                    <div className="font-semibold text-sm text-foreground">
                      {rx.drug}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      {rx.dose} · {rx.route}
                    </div>
                    <span className="badge mt-1 bg-emerald-500/10 text-emerald-600 border border-emerald-500/20">
                      {rx.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="glass-card p-5">
            <div className="font-bold text-foreground mb-4">Clinical Notes</div>
            <div className="space-y-3">
              {[
                {
                  time: "09:15, Jul 25",
                  author: "Dr. Emeka Obi",
                  note: "Patient presented with high grade fever (38.4°C), headache, and malaise for 3 days. RDT positive for P. falciparum malaria. PCV: 28% — moderate anaemia. Commenced ACT and haematinics. IV fluids for hydration.",
                },
                {
                  time: "06:00, Jul 25",
                  author: "Nurse Adaeze O.",
                  note: "Night observations: Temperature spiked to 39.1°C at 02:00, managed with paracetamol IV. Settled to 38.2°C by 04:30. Patient tolerated oral medications. IV site patent.",
                },
              ].map((note) => (
                <div
                  key={note.time}
                  className="p-4 rounded-xl bg-muted border-l-2 border-primary"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-sm text-foreground">
                      {note.author}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      {note.time}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {note.note}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <textarea
                placeholder="Add clinical note..."
                rows={3}
                className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:border-primary transition-colors resize-none"
              />
              <button className="mt-2 px-4 py-2 rounded-xl gradient-primary text-white text-sm font-semibold hover:opacity-90 transition-all">
                Save Note
              </button>
            </div>
          </div>
        </div>
      )
    }

    if (activeSection === "referrals") {
      return (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <div className="text-muted-foreground text-sm">
              Outgoing & incoming referrals for Hospital {hospital}
            </div>
            <button className="px-4 py-2 rounded-xl gradient-primary text-white text-sm font-bold">
              + Create Referral
            </button>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { label: "Outgoing", value: 12, color: "#0284c7" },
              { label: "Incoming", value: 7, color: "#059669" },
              { label: "Pending Acceptance", value: 3, color: "#f59e0b" },
            ].map((s) => (
              <div key={s.label} className="glass-card p-4 text-center">
                <div
                  className="stat-number text-3xl font-extrabold mb-1"
                  style={{ color: s.color }}
                >
                  {s.value}
                </div>
                <div className="text-sm text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>

          {[
            {
              id: "REF-0142",
              patient: "Ngozi Okonkwo",
              from: `Hospital ${hospital}`,
              to: hospital === "Alpha" ? "Hospital Beta" : "Hospital Alpha",
              reason: "Specialist surgery — appendicitis",
              diagnosis: "Acute appendicitis",
              status: "Pending",
              date: "2025-07-25",
            },
            {
              id: "REF-0138",
              patient: "Emeka Kalu",
              from: hospital === "Alpha" ? "Hospital Beta" : "Hospital Alpha",
              to: `Hospital ${hospital}`,
              reason: "ICU admission — cardiac event",
              diagnosis: "STEMI",
              status: "Accepted",
              date: "2025-07-23",
            },
            {
              id: "REF-0130",
              patient: "Halima Musa",
              from: `Hospital ${hospital}`,
              to: "National Eye Centre",
              reason: "Specialist eye care — cataracts",
              diagnosis: "Bilateral cataracts",
              status: "Completed",
              date: "2025-07-18",
            },
          ].map((ref) => (
            <div key={ref.id} className="glass-card p-5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <span className="font-mono text-xs text-primary">
                    {ref.id}
                  </span>
                  <div className="font-bold text-foreground mt-0.5">
                    {ref.patient}
                  </div>
                </div>
                <span
                  className={`badge border ${ref.status === "Accepted" ? "bg-emerald-500/15 text-emerald-600 border-emerald-500/30" : ref.status === "Pending" ? "bg-yellow-500/15 text-yellow-600 border-yellow-500/30" : "bg-blue-500/15 text-blue-600 border-blue-500/30"}`}
                >
                  {ref.status}
                </span>
              </div>
              <div className="grid sm:grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="text-muted-foreground">From: </span>
                  <span className="text-foreground">{ref.from}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">To: </span>
                  <span className="text-foreground">{ref.to}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Diagnosis: </span>
                  <span className="text-foreground">{ref.diagnosis}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Reason: </span>
                  <span className="text-foreground">{ref.reason}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )
    }

    return (
      <div className="flex flex-col items-center justify-center h-64 glass-card">
        <div className="text-4xl mb-4">
          {NAV_ITEMS.find((n) => n.id === activeSection)?.icon}
        </div>
        <div className="font-bold text-foreground mb-2">
          {NAV_ITEMS.find((n) => n.id === activeSection)?.label}
        </div>
        <div className="text-muted-foreground text-sm">
          Module ready for implementation
        </div>
      </div>
    )
  }

  return (
    <DashboardLayout
      navigate={navigate}
      darkMode={darkMode}
      setDarkMode={setDarkMode}
      title={`Hospital ${hospital}`}
      subtitle="HOSPITAL PORTAL"
      accentColor={color}
      logoText={`H${hospital[0]}`}
      navItems={NAV_ITEMS}
      activeSection={activeSection}
      setActiveSection={setActiveSection}
      topActions={
        <div className="flex items-center gap-2">
          <button
            onClick={() =>
              navigate(
                hospital === "Alpha" ? "hospital-beta" : "hospital-alpha",
              )
            }
            className="px-3 py-1.5 rounded-lg border border-border text-xs text-muted-foreground hover:text-foreground hover:bg-muted transition-all"
          >
            Switch to Hospital {hospital === "Alpha" ? "Beta" : "Alpha"}
          </button>
        </div>
      }
    >
      {renderContent()}
    </DashboardLayout>
  )
}
