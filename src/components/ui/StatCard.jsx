export default function StatCard({ icon, label, value, sub, color, delta }) {
  return (
    <div className="glass-card p-5 hover:shadow-lg transition-all group">
      <div className="flex items-start justify-between mb-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
          style={{ background: `${color}18` }}
        >
          {icon}
        </div>
        {delta && (
          <span
            className={`text-xs font-mono font-semibold ${delta.startsWith("+") ? "text-emerald-500" : "text-red-500"}`}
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
}
