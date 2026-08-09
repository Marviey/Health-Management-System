import { useState } from "react"
import DataTable from "../ui/DataTable"
import Badge from "../ui/Badge"

const HOSPITALS = [
  {
    name: "Hospital Alpha",
    state: "Lagos",
    type: "Teaching",
    patients: 1240,
    status: "Active",
    rating: 4.8,
    compliance: 98,
    registered: "2024-01-15",
  },
  {
    name: "Hospital Beta",
    state: "Abuja",
    type: "General",
    patients: 987,
    status: "Active",
    rating: 4.6,
    compliance: 95,
    registered: "2024-02-08",
  },
  {
    name: "National Eye Centre",
    state: "Kaduna",
    type: "Specialist",
    patients: 642,
    status: "Pending",
    rating: "—",
    compliance: "—",
    registered: "2025-06-02",
  },
  {
    name: "LUTH",
    state: "Lagos",
    type: "Teaching",
    patients: 3840,
    status: "Active",
    rating: 4.9,
    compliance: 99,
    registered: "2023-09-10",
  },
  {
    name: "Aminu Kano Teaching Hospital",
    state: "Kano",
    type: "Teaching",
    patients: 2910,
    status: "Active",
    rating: 4.7,
    compliance: 96,
    registered: "2023-11-20",
  },
  {
    name: "Specialist Hospital Yola",
    state: "Adamawa",
    type: "Specialist",
    patients: 580,
    status: "Suspended",
    rating: 3.2,
    compliance: 61,
    registered: "2024-05-14",
  },
]

const STATUS_COLORS = {
  Active: "green",
  Pending: "yellow",
  Suspended: "red",
}

const FILTERS = ["all", "active", "pending", "suspended"]

export default function HospitalsSection() {
  const [hospitalFilter, setHospitalFilter] = useState("all")

  const filtered =
    hospitalFilter === "all"
      ? HOSPITALS
      : HOSPITALS.filter((h) => h.status.toLowerCase() === hospitalFilter)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setHospitalFilter(f)}
              className="px-4 py-2 rounded-xl text-sm font-semibold capitalize transition-all"
              style={{
                background:
                  hospitalFilter === f ? "var(--primary)" : "var(--muted)",
                color:
                  hospitalFilter === f ? "white" : "var(--muted-foreground)",
              }}
            >
              {f}
            </button>
          ))}
        </div>
        <button className="px-4 py-2 rounded-xl gradient-primary text-white text-sm font-semibold">
          + Invite Hospital
        </button>
      </div>

      <DataTable
        headers={[
          "Hospital",
          "State",
          "Type",
          "Patients",
          "Status",
          "Rating",
          "Compliance",
          "Actions",
        ]}
      >
        {filtered.map((h) => (
          <tr key={h.name} className="border-b border-border last:border-0">
            <td className="px-4 py-3">
              <div className="font-semibold text-sm text-foreground">
                {h.name}
              </div>
              <div className="text-xs text-muted-foreground">
                {h.registered}
              </div>
            </td>
            <td className="px-4 py-3 text-sm text-muted-foreground">
              {h.state}
            </td>
            <td className="px-4 py-3 text-sm text-muted-foreground">
              {h.type}
            </td>
            <td className="px-4 py-3 font-mono text-sm text-foreground">
              {h.patients.toLocaleString()}
            </td>
            <td className="px-4 py-3">
              <Badge color={STATUS_COLORS[h.status]}>{h.status}</Badge>
            </td>
            <td className="px-4 py-3 font-mono text-sm text-foreground">
              {h.rating}/5
            </td>
            <td className="px-4 py-3">
              {typeof h.compliance === "number" ? (
                <ComplianceBar value={h.compliance} />
              ) : (
                <span className="text-muted-foreground text-sm">—</span>
              )}
            </td>
            <td className="px-4 py-3">
              <ActionButtons status={h.status} />
            </td>
          </tr>
        ))}
      </DataTable>
    </div>
  )
}

function ComplianceBar({ value }) {
  return (
    <div className="flex items-center gap-2">
      <div className="w-16 h-1.5 rounded-full bg-muted overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{
            width: `${value}%`,
            background:
              value >= 90 ? "#059669" : value >= 70 ? "#f59e0b" : "#ef4444",
          }}
        />
      </div>
      <span className="font-mono text-xs text-foreground">{value}%</span>
    </div>
  )
}

function ActionButtons({ status }) {
  return (
    <div className="flex gap-1">
      {status === "Pending" && (
        <button className="px-2 py-1 text-xs rounded-lg bg-emerald-500/15 text-emerald-600 hover:bg-emerald-500/25 transition-all font-semibold">
          Approve
        </button>
      )}
      {status === "Active" && (
        <button className="px-2 py-1 text-xs rounded-lg bg-yellow-500/15 text-yellow-600 hover:bg-yellow-500/25 transition-all font-semibold">
          Suspend
        </button>
      )}
      {status === "Suspended" && (
        <button className="px-2 py-1 text-xs rounded-lg bg-blue-500/15 text-blue-600 hover:bg-blue-500/25 transition-all font-semibold">
          Reactivate
        </button>
      )}
      <button className="px-2 py-1 text-xs rounded-lg bg-muted text-muted-foreground hover:bg-border transition-all">
        View
      </button>
    </div>
  )
}
