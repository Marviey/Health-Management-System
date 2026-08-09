export default function Statistics() {
  return (
    <section
      className="py-20"
      style={{
        background:
          "linear-gradient(135deg, #060e1c 0%, #0a1e38 50%, #083448 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              value: "2,400+",
              label: "Hospitals on Network",
              icon: "🏥",
              sub: "Across 6 states",
            },
            {
              value: "18.7M",
              label: "Patient Records",
              icon: "📋",
              sub: "Centrally stored & secured",
            },
            {
              value: "34,500",
              label: "Active Clinicians",
              icon: "👨‍⚕️",
              sub: "Doctors, nurses & staff",
            },
            {
              value: "₦2.1B",
              label: "Claims Processed",
              icon: "🧾",
              sub: "Monthly insurance volume",
            },
            {
              value: "99.98%",
              label: "Platform Uptime",
              icon: "⚡",
              sub: "24/7 monitoring",
            },
            {
              value: "4.2M",
              label: "Appointments/Year",
              icon: "📅",
              sub: "Across all hospitals",
            },
            {
              value: "680K",
              label: "Lab Results/Month",
              icon: "🔬",
              sub: "Uploaded & shared",
            },
            {
              value: "3x",
              label: "Faster Outbreak Response",
              icon: "🚨",
              sub: "vs. pre-HIE baseline",
            },
          ].map((s) => (
            <div key={s.label} className="text-center group">
              <div className="text-3xl mb-3">{s.icon}</div>
              <div className="stat-number text-4xl font-extrabold text-white mb-1 group-hover:text-cyan-400 transition-colors">
                {s.value}
              </div>
              <div className="font-semibold text-slate-200 text-sm mb-1">
                {s.label}
              </div>
              <div className="text-slate-400 text-xs">{s.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
