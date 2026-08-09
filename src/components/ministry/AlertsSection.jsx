import Badge from "../ui/Badge"

const ALERTS = [
  {
    level: "HIGH",
    disease: "Cerebrospinal Meningitis",
    location: "Kano, Jigawa",
    cases: 342,
    deaths: 18,
    date: "2025-07-20",
    status: "Active",
  },
  {
    level: "MEDIUM",
    disease: "Cholera",
    location: "Bayelsa, Rivers",
    cases: 89,
    deaths: 4,
    date: "2025-07-22",
    status: "Active",
  },
  {
    level: "LOW",
    disease: "Mpox",
    location: "Lagos",
    cases: 12,
    deaths: 0,
    date: "2025-07-24",
    status: "Monitoring",
  },
]

const LEVEL_COLOR = { HIGH: "red", MEDIUM: "yellow", LOW: "blue" }

export default function AlertsSection() {
  return (
    <div className="space-y-4">
      {ALERTS.map((alert) => (
        <div
          key={alert.disease}
          className="glass-card p-5 border-l-4"
          style={{
            borderLeftColor:
              alert.level === "HIGH"
                ? "#ef4444"
                : alert.level === "MEDIUM"
                  ? "#f59e0b"
                  : "#0284c7",
          }}
        >
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🦠</span>
              <div>
                <div className="font-bold text-foreground">{alert.disease}</div>
                <div className="text-sm text-muted-foreground">
                  📍 {alert.location}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge color={LEVEL_COLOR[alert.level]}>{alert.level}</Badge>
              <Badge color="green">{alert.status}</Badge>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <div className="text-xs text-muted-foreground">
                Confirmed Cases
              </div>
              <div className="stat-number text-lg font-bold text-foreground">
                {alert.cases}
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Deaths</div>
              <div className="stat-number text-lg font-bold text-red-500">
                {alert.deaths}
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">
                First Reported
              </div>
              <div className="font-mono text-sm text-foreground">
                {alert.date}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
