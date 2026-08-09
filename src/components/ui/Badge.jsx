export default function Badge({ children, color = "gray", className = "" }) {
  const COLORS = {
    green: "bg-emerald-500/15 text-emerald-600 border-emerald-500/30",
    red: "bg-red-500/15 text-red-600 border-red-500/30",
    yellow: "bg-yellow-500/15 text-yellow-600 border-yellow-500/30",
    blue: "bg-blue-500/15 text-blue-600 border-blue-500/30",
    purple: "bg-purple-500/15 text-purple-600 border-purple-500/30",
    orange: "bg-orange-500/15 text-orange-600 border-orange-500/30",
    cyan: "bg-cyan-500/15 text-cyan-600 border-cyan-500/30",
    gray: "bg-gray-500/15 text-gray-600 border-gray-500/30",
    primary: "bg-primary/10 text-primary border-primary/20",
  }
  return (
    <span className={`badge border ${COLORS[color]} ${className}`}>
      {children}
    </span>
  )
}
