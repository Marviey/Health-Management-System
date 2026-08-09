import Badge from "../ui/Badge"

const STATUS_COLORS = {
  Accepted: "green",
  Pending: "yellow",
  Completed: "blue",
}

export default function ReferralsSection({ hospital }) {
  const REFERRALS = [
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
  ]

  const STATS = [
    { label: "Outgoing", value: 12, color: "#0284c7" },
    { label: "Incoming", value: 7, color: "#059669" },
    { label: "Pending Acceptance", value: 3, color: "#f59e0b" },
  ]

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

      {REFERRALS.map((ref) => (
        <div key={ref.id} className="glass-card p-5">
          <div className="flex items-start justify-between mb-3">
            <div>
              <span className="font-mono text-xs text-primary">{ref.id}</span>
              <div className="font-bold text-foreground mt-0.5">
                {ref.patient}
              </div>
            </div>
            <Badge color={STATUS_COLORS[ref.status]}>{ref.status}</Badge>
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
