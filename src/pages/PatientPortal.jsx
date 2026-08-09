import { useState } from "react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import DashboardLayout from "../components/DashboardLayout"

const NAV_ITEMS = [
  { id: "overview", icon: "🏠", label: "My Health Summary" },
  { id: "records", icon: "📋", label: "Medical Records" },
  { id: "appointments", icon: "📅", label: "Appointments", badge: 1 },
  { id: "timeline", icon: "🕐", label: "Health Timeline" },
  { id: "prescriptions", icon: "💊", label: "Prescriptions" },
  { id: "laboratory", icon: "🔬", label: "Lab Results" },
  { id: "imaging", icon: "🩻", label: "Medical Imaging" },
  { id: "bills", icon: "🧾", label: "Bills & Payments" },
  { id: "vaccination", icon: "💉", label: "Vaccinations" },
  { id: "sharing", icon: "🔗", label: "Record Sharing" },
  { id: "insurance", icon: "🛡️", label: "Insurance" },
  { id: "profile", icon: "👤", label: "My Profile" },
]

const bpData = [
  { date: "Jan", systolic: 122, diastolic: 80 },
  { date: "Feb", systolic: 118, diastolic: 78 },
  { date: "Mar", systolic: 124, diastolic: 82 },
  { date: "Apr", systolic: 115, diastolic: 75 },
  { date: "May", systolic: 119, diastolic: 79 },
  { date: "Jun", systolic: 124, diastolic: 82 },
  { date: "Jul", systolic: 124, diastolic: 82 },
]

const TIMELINE_EVENTS = [
  {
    date: "Jul 25, 2025",
    type: "Admission",
    title: "Admitted — Malaria + Anaemia",
    hospital: "Hospital Alpha",
    icon: "🏥",
    color: "#ef4444",
  },
  {
    date: "Jul 22, 2025",
    type: "Lab Result",
    title: "Full Blood Count + Malaria RDT",
    hospital: "Hospital Alpha",
    icon: "🔬",
    color: "#0284c7",
    result: "Positive for P. falciparum · PCV 28%",
  },
  {
    date: "Jul 22, 2025",
    type: "Consultation",
    title: "Outpatient Consultation — Dr. Emeka Obi",
    hospital: "Hospital Alpha",
    icon: "👨‍⚕️",
    color: "#059669",
  },
  {
    date: "May 14, 2025",
    type: "Vaccination",
    title: "Yellow Fever Vaccination",
    hospital: "Hospital Beta",
    icon: "💉",
    color: "#f59e0b",
    result: "Certificate issued",
  },
  {
    date: "Mar 3, 2025",
    type: "Prescription",
    title: "Ferrous Sulphate 200mg × 30 days",
    hospital: "Hospital Alpha",
    icon: "💊",
    color: "#7c3aed",
  },
  {
    date: "Jan 12, 2025",
    type: "Appointment",
    title: "Annual Health Review",
    hospital: "Hospital Alpha",
    icon: "📅",
    color: "#0891b2",
  },
  {
    date: "Nov 8, 2024",
    type: "Referral",
    title: "Referred from Hospital Beta → Alpha",
    hospital: "Hospital Beta",
    icon: "↗️",
    color: "#ec4899",
    result: "Accepted · Completed",
  },
]

const LAB_RESULTS = [
  {
    test: "Full Blood Count",
    date: "2025-07-22",
    status: "Completed",
    result: "Abnormal",
    hospital: "Hospital Alpha",
  },
  {
    test: "Malaria RDT",
    date: "2025-07-22",
    status: "Completed",
    result: "Positive",
    hospital: "Hospital Alpha",
  },
  {
    test: "Liver Function Test",
    date: "2025-03-15",
    status: "Completed",
    result: "Normal",
    hospital: "Hospital Beta",
  },
  {
    test: "Fasting Blood Sugar",
    date: "2025-01-12",
    status: "Completed",
    result: "Normal",
    hospital: "Hospital Alpha",
  },
]

const PRESCRIPTIONS = [
  {
    drug: "Artemether + Lumefantrine 80/480mg",
    prescriber: "Dr. Emeka Obi",
    date: "2025-07-22",
    status: "Active",
    instructions: "4 tabs twice daily × 3 days",
    dispensed: "Hospital Alpha Pharmacy",
  },
  {
    drug: "Ferrous Sulphate 200mg",
    prescriber: "Dr. Amina Bello",
    date: "2025-03-03",
    status: "Completed",
    instructions: "1 tab three times daily × 30 days",
    dispensed: "Hospital Alpha Pharmacy",
  },
  {
    drug: "Metronidazole 400mg",
    prescriber: "Dr. Tunde Fashola",
    date: "2024-11-20",
    status: "Completed",
    instructions: "1 tab three times daily × 7 days",
    dispensed: "Hospital Beta Pharmacy",
  },
]

const BILLS = [
  {
    id: "INV-2025-0841",
    date: "2025-07-22",
    description: "Consultation + Lab + Medication",
    hospital: "Hospital Alpha",
    amount: 42500,
    status: "Unpaid",
  },
  {
    id: "INV-2025-0512",
    date: "2025-05-14",
    description: "Yellow Fever Vaccination",
    hospital: "Hospital Beta",
    amount: 8000,
    status: "Paid",
  },
  {
    id: "INV-2025-0188",
    date: "2025-03-03",
    description: "Consultation + Prescription",
    hospital: "Hospital Alpha",
    amount: 15000,
    status: "Paid",
  },
  {
    id: "INV-2024-1124",
    date: "2024-11-08",
    description: "Emergency consultation + referral",
    hospital: "Hospital Beta",
    amount: 28000,
    status: "Insurance Claimed",
  },
]

export default function PatientPortal({ navigate, darkMode, setDarkMode }) {
  const [activeSection, setActiveSection] = useState("overview")
  const [shareModal, setShareModal] = useState(false)

  const renderContent = () => {
    if (activeSection === "overview") {
      return (
        <div className="space-y-6">
          {/* Patient header */}
          <div className="glass-card p-6 flex flex-col sm:flex-row items-start gap-5">
            <div className="w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center text-white text-2xl font-extrabold shrink-0">
              CN
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-xl font-extrabold text-foreground">
                    Chidinma Nwosu
                  </h2>
                  <div className="font-mono text-sm text-primary mt-0.5">
                    PAT-00421 · NHN-082-4419-2201
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="px-3 py-1.5 rounded-xl border border-border text-xs text-muted-foreground hover:bg-muted transition-all">
                    📱 QR Code
                  </button>
                  <button
                    onClick={() => setShareModal(true)}
                    className="px-3 py-1.5 rounded-xl gradient-primary text-white text-xs font-semibold hover:opacity-90 transition-all"
                  >
                    🔗 Share Record
                  </button>
                </div>
              </div>
              <div className="grid sm:grid-cols-3 gap-3 mt-4">
                {[
                  { label: "Date of Birth", value: "March 14, 1991 (34 yrs)" },
                  { label: "Blood Group", value: "O Positive" },
                  { label: "Genotype", value: "AA" },
                  { label: "Primary Hospital", value: "Hospital Alpha" },
                  { label: "Insurance", value: "NHIA — Active" },
                  { label: "Allergies", value: "⚠️ Penicillin" },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="text-xs text-muted-foreground">
                      {item.label}
                    </div>
                    <div className="text-sm font-semibold text-foreground">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Status cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                label: "Current Status",
                value: "Admitted",
                icon: "🏥",
                color: "#ef4444",
                sub: "Hospital Alpha · Ward: Female Medical",
              },
              {
                label: "Next Appointment",
                value: "Aug 2, 2025",
                icon: "📅",
                color: "#0284c7",
                sub: "Dr. Emeka Obi · Follow-up",
              },
              {
                label: "Active Medications",
                value: "2",
                icon: "💊",
                color: "#7c3aed",
                sub: "See prescriptions",
              },
              {
                label: "Unpaid Bills",
                value: "₦42,500",
                icon: "🧾",
                color: "#f59e0b",
                sub: "1 invoice pending",
              },
            ].map((s) => (
              <div key={s.label} className="glass-card p-5">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-xl mb-3"
                  style={{ background: `${s.color}18` }}
                >
                  {s.icon}
                </div>
                <div className="stat-number text-xl font-extrabold text-foreground mb-0.5">
                  {s.value}
                </div>
                <div className="text-sm font-semibold text-foreground mb-1">
                  {s.label}
                </div>
                <div className="text-xs text-muted-foreground">{s.sub}</div>
              </div>
            ))}
          </div>

          {/* BP chart */}
          <div className="glass-card p-5">
            <div className="font-bold text-foreground mb-1">
              Blood Pressure Trend
            </div>
            <div className="text-xs text-muted-foreground mb-4">
              Systolic & Diastolic — 2025 (mmHg)
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <LineChart data={bpData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                />
                <YAxis
                  domain={[60, 140]}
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
                <Line
                  type="monotone"
                  dataKey="systolic"
                  stroke="#ef4444"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                  name="Systolic"
                />
                <Line
                  type="monotone"
                  dataKey="diastolic"
                  stroke="#0284c7"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                  name="Diastolic"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Share modal */}
          {shareModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
              <div className="glass-card p-6 shadow-2xl max-w-sm w-full mx-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-foreground">
                    Share Medical Record
                  </h3>
                  <button
                    onClick={() => setShareModal(false)}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    ✕
                  </button>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Select the hospital you want to grant access to your medical
                  records. You can revoke access at any time.
                </p>
                <div className="space-y-2 mb-4">
                  {["Hospital Alpha", "Hospital Beta"].map((h) => (
                    <label
                      key={h}
                      className="flex items-center gap-3 p-3 rounded-xl border border-border cursor-pointer hover:bg-muted transition-all"
                    >
                      <input type="checkbox" className="accent-primary" />
                      <span className="font-semibold text-sm text-foreground">
                        {h}
                      </span>
                    </label>
                  ))}
                </div>
                <div className="space-y-2 mb-4">
                  <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    Share scope
                  </div>
                  {[
                    "Medical History",
                    "Lab Results",
                    "Imaging",
                    "Prescriptions",
                    "Vaccinations",
                  ].map((scope) => (
                    <label
                      key={scope}
                      className="flex items-center gap-2 text-sm"
                    >
                      <input
                        type="checkbox"
                        defaultChecked
                        className="accent-primary"
                      />
                      <span className="text-foreground">{scope}</span>
                    </label>
                  ))}
                </div>
                <div className="p-3 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-xs text-yellow-700 dark:text-yellow-400 mb-4">
                  ⚠️ By authorizing, the selected hospital will have read access
                  to your records. All access is logged.
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => setShareModal(false)}
                    className="flex-1 py-2.5 rounded-xl border border-border text-muted-foreground text-sm hover:bg-muted transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => setShareModal(false)}
                    className="flex-1 py-2.5 rounded-xl gradient-primary text-white text-sm font-bold hover:opacity-90 transition-all"
                  >
                    Authorize Access
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )
    }

    if (activeSection === "timeline") {
      return (
        <div className="space-y-4">
          <div className="glass-card p-4 flex items-center gap-3">
            <span className="text-xl">🕐</span>
            <div>
              <div className="font-bold text-foreground">
                Chronological Health Timeline
              </div>
              <div className="text-xs text-muted-foreground">
                All medical events across all connected hospitals
              </div>
            </div>
          </div>

          <div className="relative pl-8">
            <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-border to-transparent" />
            <div className="space-y-4">
              {TIMELINE_EVENTS.map((event, i) => (
                <div key={i} className="relative">
                  <div
                    className="absolute -left-5 top-4 w-4 h-4 rounded-full border-2 border-background"
                    style={{ background: event.color }}
                  />
                  <div className="glass-card p-4 hover:shadow-md transition-all">
                    <div className="flex items-start justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{event.icon}</span>
                        <div>
                          <div className="font-semibold text-sm text-foreground">
                            {event.title}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {event.hospital}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-mono text-xs text-muted-foreground">
                          {event.date}
                        </div>
                        <span
                          className="badge mt-1 text-[10px]"
                          style={{
                            background: `${event.color}18`,
                            color: event.color,
                            border: `1px solid ${event.color}30`,
                          }}
                        >
                          {event.type}
                        </span>
                      </div>
                    </div>
                    {event.result && (
                      <div className="text-xs text-muted-foreground mt-1 pl-7">
                        {event.result}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )
    }

    if (activeSection === "laboratory") {
      return (
        <div className="space-y-4">
          <div className="glass-card overflow-hidden">
            <div className="p-4 border-b border-border font-bold text-foreground">
              My Lab Results
            </div>
            <table className="w-full data-table">
              <thead>
                <tr className="border-b border-border">
                  {[
                    "Test",
                    "Date",
                    "Hospital",
                    "Result",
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
                {LAB_RESULTS.map((r) => (
                  <tr
                    key={r.test + r.date}
                    className="border-b border-border last:border-0"
                  >
                    <td className="px-4 py-3 font-semibold text-sm text-foreground">
                      {r.test}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                      {r.date}
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">
                      {r.hospital}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`badge border ${r.result === "Normal" ? "bg-emerald-500/15 text-emerald-600 border-emerald-500/30" : r.result === "Positive" ? "bg-red-500/15 text-red-600 border-red-500/30" : "bg-yellow-500/15 text-yellow-600 border-yellow-500/30"}`}
                      >
                        {r.result}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="badge bg-emerald-500/15 text-emerald-600 border border-emerald-500/30">
                        {r.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        <button className="px-2 py-1 text-xs rounded bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-all">
                          View
                        </button>
                        <button className="px-2 py-1 text-xs rounded bg-muted text-muted-foreground hover:bg-border transition-all">
                          Download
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

    if (activeSection === "prescriptions") {
      return (
        <div className="space-y-4">
          {PRESCRIPTIONS.map((rx) => (
            <div key={rx.drug} className="glass-card p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/15 flex items-center justify-center text-xl">
                    💊
                  </div>
                  <div>
                    <div className="font-bold text-foreground">{rx.drug}</div>
                    <div className="text-xs text-muted-foreground">
                      Prescribed by {rx.prescriber} · {rx.date}
                    </div>
                  </div>
                </div>
                <span
                  className={`badge border ${rx.status === "Active" ? "bg-emerald-500/15 text-emerald-600 border-emerald-500/30" : "bg-gray-500/15 text-gray-600 border-gray-500/30"}`}
                >
                  {rx.status}
                </span>
              </div>
              <div className="grid sm:grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="text-muted-foreground">Instructions: </span>
                  <span className="text-foreground">{rx.instructions}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Dispensed by: </span>
                  <span className="text-foreground">{rx.dispensed}</span>
                </div>
              </div>
              <div className="flex gap-2 mt-3">
                <button className="px-3 py-1.5 text-xs rounded-lg bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-all">
                  View Prescription
                </button>
                <button className="px-3 py-1.5 text-xs rounded-lg bg-muted text-muted-foreground hover:bg-border transition-all">
                  Download PDF
                </button>
              </div>
            </div>
          ))}
        </div>
      )
    }

    if (activeSection === "bills") {
      return (
        <div className="space-y-4">
          <div className="glass-card overflow-hidden">
            <div className="p-4 border-b border-border flex justify-between">
              <div className="font-bold text-foreground">My Bills</div>
              <span className="badge bg-yellow-500/15 text-yellow-600 border border-yellow-500/30">
                1 Unpaid
              </span>
            </div>
            <table className="w-full data-table">
              <thead>
                <tr className="border-b border-border">
                  {[
                    "Invoice ID",
                    "Date",
                    "Description",
                    "Hospital",
                    "Amount",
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
                {BILLS.map((b) => (
                  <tr
                    key={b.id}
                    className="border-b border-border last:border-0"
                  >
                    <td className="px-4 py-3 font-mono text-xs text-primary">
                      {b.id}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                      {b.date}
                    </td>
                    <td className="px-4 py-3 text-sm text-foreground">
                      {b.description}
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">
                      {b.hospital}
                    </td>
                    <td className="px-4 py-3 font-mono text-sm font-bold text-foreground">
                      ₦{b.amount.toLocaleString()}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`badge border ${b.status === "Paid" ? "bg-emerald-500/15 text-emerald-600 border-emerald-500/30" : b.status === "Unpaid" ? "bg-red-500/15 text-red-600 border-red-500/30" : "bg-blue-500/15 text-blue-600 border-blue-500/30"}`}
                      >
                        {b.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        {b.status === "Unpaid" && (
                          <button className="px-2 py-1 text-xs rounded gradient-primary text-white font-semibold hover:opacity-90 transition-all">
                            Pay Now
                          </button>
                        )}
                        <button className="px-2 py-1 text-xs rounded bg-muted text-muted-foreground hover:bg-border transition-all">
                          Receipt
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

    if (activeSection === "vaccination") {
      return (
        <div className="space-y-4">
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { label: "Vaccinations Received", value: "14", color: "#059669" },
              { label: "Due Soon", value: "2", color: "#f59e0b" },
              { label: "Certificates Issued", value: "3", color: "#0284c7" },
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
              name: "Yellow Fever",
              date: "2025-05-14",
              hospital: "Hospital Beta",
              status: "Done",
              cert: true,
            },
            {
              name: "COVID-19 (Booster 2)",
              date: "2024-10-22",
              hospital: "Hospital Alpha",
              status: "Done",
              cert: true,
            },
            {
              name: "Hepatitis B (Complete Series)",
              date: "2023-08-10",
              hospital: "Hospital Alpha",
              status: "Done",
              cert: false,
            },
            {
              name: "Influenza 2025–26",
              date: "—",
              hospital: "—",
              status: "Due: Sep 2025",
              cert: false,
            },
            {
              name: "HPV Booster",
              date: "—",
              hospital: "—",
              status: "Due: Nov 2025",
              cert: false,
            },
          ].map((v) => (
            <div
              key={v.name}
              className="glass-card p-4 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
                  style={{
                    background: v.status === "Done" ? "#05996918" : "#f59e0b18",
                  }}
                >
                  💉
                </div>
                <div>
                  <div className="font-semibold text-sm text-foreground">
                    {v.name}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {v.hospital} {v.date !== "—" ? `· ${v.date}` : ""}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`badge border ${v.status === "Done" ? "bg-emerald-500/15 text-emerald-600 border-emerald-500/30" : "bg-yellow-500/15 text-yellow-600 border-yellow-500/30"}`}
                >
                  {v.status}
                </span>
                {v.cert && (
                  <button className="px-2 py-1 text-xs rounded bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-all">
                    Certificate
                  </button>
                )}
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
          Module ready for your data
        </div>
      </div>
    )
  }

  return (
    <DashboardLayout
      navigate={navigate}
      darkMode={darkMode}
      setDarkMode={setDarkMode}
      title="Patient Portal"
      subtitle="MY HEALTH RECORDS"
      accentColor="#0284c7"
      logoText="PAT"
      navItems={NAV_ITEMS}
      activeSection={activeSection}
      setActiveSection={setActiveSection}
    >
      {renderContent()}
    </DashboardLayout>
  )
}
