const STATS = [
  {
    label: "Connected Hospitals",
    value: "2,400",
    icon: "🔗",
    color: "#0284c7",
  },
  {
    label: "Population Coverage",
    value: "68.2M",
    icon: "👥",
    color: "#059669",
  },
  { label: "Active Disease Zones", value: "2", icon: "🦠", color: "#ef4444" },
]

const MAP_DOTS = [
  { x: "48%", y: "35%", label: "Abuja (FCT)", color: "#7c3aed", hospitals: 89 },
  { x: "25%", y: "72%", label: "Lagos", color: "#0284c7", hospitals: 420 },
  { x: "62%", y: "22%", label: "Kano", color: "#059669", hospitals: 188 },
  { x: "38%", y: "58%", label: "Enugu", color: "#0891b2", hospitals: 124 },
  { x: "72%", y: "45%", label: "Maiduguri", color: "#f59e0b", hospitals: 67 },
  { x: "20%", y: "45%", label: "Ibadan", color: "#ec4899", hospitals: 198 },
  {
    x: "55%",
    y: "75%",
    label: "Port Harcourt",
    color: "#34d399",
    hospitals: 156,
  },
]

export default function GISSection() {
  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-3 gap-4">
        {STATS.map((s) => (
          <div key={s.label} className="glass-card p-4 flex items-center gap-4">
            <div className="text-2xl">{s.icon}</div>
            <div>
              <div className="stat-number text-xl font-extrabold text-foreground">
                {s.value}
              </div>
              <div className="text-xs text-muted-foreground">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="glass-card p-5 h-96 flex items-center justify-center relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, #0a1e38 0%, #0f2a4a 50%, #0a2240 100%)",
            opacity: 0.95,
          }}
        />
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(rgba(56,189,248,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.5) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {MAP_DOTS.map((dot) => (
          <div
            key={dot.label}
            className="absolute group cursor-pointer"
            style={{
              left: dot.x,
              top: dot.y,
              transform: "translate(-50%, -50%)",
            }}
          >
            <div
              className="w-4 h-4 rounded-full animate-pulse-glow"
              style={{
                background: dot.color,
                boxShadow: `0 0 12px ${dot.color}`,
              }}
            />
            <div className="absolute left-5 top-0 hidden group-hover:block bg-card border border-border rounded-lg px-3 py-2 shadow-xl min-w-max z-10">
              <div className="font-bold text-xs text-foreground">
                {dot.label}
              </div>
              <div className="text-xs text-muted-foreground">
                {dot.hospitals} hospitals
              </div>
            </div>
          </div>
        ))}

        <div className="relative text-center pointer-events-none">
          <div className="text-slate-400 text-sm">
            Nigeria National Hospital GIS Map
          </div>
          <div className="text-slate-500 text-xs mt-1">
            Hover dots for hospital details
          </div>
        </div>
      </div>
    </div>
  )
}
