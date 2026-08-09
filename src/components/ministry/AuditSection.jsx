import DataTable from "../ui/DataTable"
import Badge from "../ui/Badge"

const AUDIT_LOGS = [
  {
    user: "Dr. Amina Bello",
    action: "VIEWED",
    resource: "Patient Record PAT-00421",
    hospital: "Hospital Alpha",
    ip: "102.89.23.14",
    time: "14:32:18",
  },
  {
    user: "Admin Chidi O.",
    action: "APPROVED",
    resource: "Hospital Beta Registration",
    hospital: "Ministry",
    ip: "197.211.62.8",
    time: "13:41:05",
  },
  {
    user: "Nurse Fatima A.",
    action: "EDITED",
    resource: "Vitals — PAT-00388",
    hospital: "Hospital Beta",
    ip: "102.90.11.22",
    time: "12:58:44",
  },
  {
    user: "Pharmacist Emeka N.",
    action: "DISPENSED",
    resource: "Rx-00812 — Amoxicillin 500mg",
    hospital: "Hospital Alpha",
    ip: "102.89.23.41",
    time: "11:24:33",
  },
  {
    user: "System",
    action: "BACKUP",
    resource: "Daily backup — 2.4 GB",
    hospital: "All Hospitals",
    ip: "SYSTEM",
    time: "02:00:00",
  },
]

const ACTION_COLORS = {
  VIEWED: "blue",
  APPROVED: "green",
  EDITED: "yellow",
  DISPENSED: "purple",
  BACKUP: "gray",
}

export default function AuditSection() {
  return (
    <div className="space-y-4">
      <div className="glass-card p-4 flex flex-wrap gap-3 items-center">
        <input
          placeholder="Search logs..."
          className="px-4 py-2 rounded-xl border border-border bg-muted text-foreground text-sm focus:outline-none focus:border-primary flex-1 min-w-40"
        />
        <select className="px-4 py-2 rounded-xl border border-border bg-muted text-foreground text-sm focus:outline-none">
          <option>All Actions</option>
          <option>VIEWED</option>
          <option>EDITED</option>
          <option>APPROVED</option>
          <option>DISPENSED</option>
        </select>
        <select className="px-4 py-2 rounded-xl border border-border bg-muted text-foreground text-sm focus:outline-none">
          <option>All Hospitals</option>
          <option>Hospital Alpha</option>
          <option>Hospital Beta</option>
          <option>Ministry</option>
        </select>
        <button className="px-4 py-2 rounded-xl gradient-primary text-white text-sm font-semibold">
          Export CSV
        </button>
      </div>

      <DataTable
        headers={[
          "Time",
          "User",
          "Action",
          "Resource",
          "Hospital",
          "IP Address",
        ]}
      >
        {AUDIT_LOGS.map((log, i) => (
          <tr key={i} className="border-b border-border last:border-0">
            <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
              {log.time}
            </td>
            <td className="px-4 py-3 text-sm text-foreground font-medium">
              {log.user}
            </td>
            <td className="px-4 py-3">
              <Badge color={ACTION_COLORS[log.action]}>{log.action}</Badge>
            </td>
            <td className="px-4 py-3 text-sm text-foreground">
              {log.resource}
            </td>
            <td className="px-4 py-3 text-sm text-muted-foreground">
              {log.hospital}
            </td>
            <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
              {log.ip}
            </td>
          </tr>
        ))}
      </DataTable>
    </div>
  )
}
