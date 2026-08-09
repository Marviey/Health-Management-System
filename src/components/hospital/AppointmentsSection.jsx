import DataTable from "../ui/DataTable"
import Badge from "../ui/Badge"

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

const STATUS_COLORS = {
  Confirmed: "green",
  Pending: "yellow",
  Cancelled: "red",
}

export default function AppointmentsSection() {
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

      <DataTable
        headers={[
          "Apt. ID",
          "Patient",
          "Time",
          "Doctor",
          "Type",
          "Status",
          "Actions",
        ]}
      >
        {APPOINTMENTS.map((a) => (
          <tr key={a.id} className="border-b border-border last:border-0">
            <td className="px-4 py-3 font-mono text-xs text-primary">{a.id}</td>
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
              <Badge color="primary">{a.type}</Badge>
            </td>
            <td className="px-4 py-3">
              <Badge color={STATUS_COLORS[a.status]}>{a.status}</Badge>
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
      </DataTable>
    </div>
  )
}
