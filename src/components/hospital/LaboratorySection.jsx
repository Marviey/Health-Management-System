import DataTable from "../ui/DataTable"
import Badge from "../ui/Badge"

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

const STATUS_COLORS = {
  Completed: "green",
  "In Progress": "blue",
  Pending: "yellow",
}
const PRIORITY_COLORS = { Normal: "gray", Urgent: "orange", CRITICAL: "red" }

const STATS = [
  { label: "Pending", value: "18", color: "#f59e0b" },
  { label: "In Progress", value: "7", color: "#0284c7" },
  { label: "Completed Today", value: "27", color: "#059669" },
  { label: "Critical Results", value: "2", color: "#ef4444" },
]

export default function LaboratorySection() {
  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-4 gap-4">
        {STATS.map((s) => (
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
          <div className="font-bold text-foreground">Active Lab Requests</div>
          <button className="px-3 py-1.5 rounded-lg gradient-primary text-white text-xs font-semibold">
            + New Request
          </button>
        </div>
        <DataTable
          headers={[
            "Lab ID",
            "Patient",
            "Test",
            "Requesting Doctor",
            "Time",
            "Priority",
            "Status",
            "Actions",
          ]}
        >
          {LAB_REQUESTS.map((l) => (
            <tr key={l.id} className="border-b border-border last:border-0">
              <td className="px-4 py-3 font-mono text-xs text-primary">
                {l.id}
              </td>
              <td className="px-4 py-3 font-semibold text-sm text-foreground">
                {l.patient}
              </td>
              <td className="px-4 py-3 text-sm text-foreground">{l.test}</td>
              <td className="px-4 py-3 text-sm text-muted-foreground">
                {l.doctor}
              </td>
              <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                {l.time}
              </td>
              <td className="px-4 py-3">
                <Badge color={PRIORITY_COLORS[l.priority]}>{l.priority}</Badge>
              </td>
              <td className="px-4 py-3">
                <Badge color={STATUS_COLORS[l.status]}>{l.status}</Badge>
              </td>
              <td className="px-4 py-3">
                <button className="px-2 py-1 text-xs rounded bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-all">
                  {l.status === "Completed" ? "View Result" : "Update"}
                </button>
              </td>
            </tr>
          ))}
        </DataTable>
      </div>
    </div>
  )
}
