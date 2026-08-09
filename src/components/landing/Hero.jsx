const STATS = [
  { value: "2,400+", label: "Hospitals Connected", icon: "🏥" },
  { value: "18.7M", label: "Patient Records", icon: "👥" },
  { value: "34,500", label: "Active Clinicians", icon: "👨‍⚕️" },
  { value: "99.98%", label: "Uptime SLA", icon: "⚡" },
]

export default function Hero({ navigate }) {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-16"
      style={{
        background:
          "linear-gradient(135deg, #060e1c 0%, #0a1e38 35%, #083448 65%, #0a2a40 100%)",
      }}
    >
      {/* Animated background orbs */}
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 animate-float"
        style={{ background: "radial-gradient(circle, #0284c7, transparent)" }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full opacity-10 animate-float"
        style={{
          background: "radial-gradient(circle, #059669, transparent)",
          animationDelay: "2s",
        }}
      />
      <div
        className="absolute top-1/2 right-1/3 w-48 h-48 rounded-full opacity-8 animate-float"
        style={{
          background: "radial-gradient(circle, #0891b2, transparent)",
          animationDelay: "1s",
        }}
      />

      {/* Grid lines */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(rgba(56,189,248,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.5) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left */}
        <div className="animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Trusted by 6 State Ministries of Health
          </div>

          <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight text-white mb-6">
            Unified National
            <br />
            <span className="gradient-text">Health Management</span>
            <br />
            Platform
          </h1>

          <p className="text-lg text-slate-300 mb-8 max-w-lg leading-relaxed">
            A State & National Health Information Exchange connecting hospitals
            through one secure, centralized network. From patient registration
            to discharge — every record, every role, every hospital.
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <button
              onClick={() => navigate("register")}
              className="px-7 py-3.5 rounded-xl gradient-primary text-white font-bold shadow-lg hover:opacity-90 transition-all text-base"
            >
              Register Your Hospital
            </button>
            <button
              onClick={() => scrollTo("how-it-works")}
              className="px-7 py-3.5 rounded-xl border border-slate-500 text-slate-200 font-semibold hover:bg-white/10 transition-all text-base flex items-center gap-2"
            >
              <span className="w-7 h-7 rounded-full border border-slate-400 flex items-center justify-center text-xs">
                ▶
              </span>
              See How It Works
            </button>
          </div>

          {/* Mini stats */}
          <div className="flex flex-wrap gap-6">
            {STATS.map((s) => (
              <div key={s.label}>
                <div className="stat-number text-2xl font-bold text-white">
                  {s.value}
                </div>
                <div className="text-xs text-slate-400">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — platform card */}
        <div className="relative flex justify-center">
          <div
            className="glass-card w-full max-w-sm p-5 shadow-2xl animate-float"
            style={{
              background: "rgba(255,255,255,0.06)",
              borderColor: "rgba(56,189,248,0.2)",
            }}
          >
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center text-white text-xs font-bold">
                  HIE
                </div>
                <span className="text-white font-semibold text-sm">
                  Health Exchange Status
                </span>
              </div>
              <span className="badge bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                ● LIVE
              </span>
            </div>

            {/* Connected hospitals */}
            {["Hospital Alpha", "Hospital Beta"].map((h, i) => (
              <div
                key={h}
                className="flex items-center justify-between p-3 rounded-lg mb-2"
                style={{
                  background: "rgba(56,189,248,0.07)",
                  border: "1px solid rgba(56,189,248,0.15)",
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs"
                    style={{
                      background: i === 0 ? "#0284c7" : "#059669",
                      color: "white",
                    }}
                  >
                    {h.split(" ")[1][0]}
                  </div>
                  <div>
                    <div className="text-white text-xs font-semibold">{h}</div>
                    <div className="text-slate-400 text-[10px] font-mono">
                      {i === 0 ? "1,240 patients" : "987 patients"}
                    </div>
                  </div>
                </div>
                <span className="text-emerald-400 text-[10px] font-mono">
                  ACTIVE
                </span>
              </div>
            ))}

            {/* HIE arrow */}
            <div className="text-center py-3">
              <div className="inline-flex items-center gap-2 text-cyan-400 text-xs font-mono">
                <div className="h-px w-12 bg-cyan-500/50" />
                HIE SECURE EXCHANGE
                <div className="h-px w-12 bg-cyan-500/50" />
              </div>
            </div>

            {/* Recent activity */}
            {[
              {
                time: "14:32",
                event: "Record shared: PAT-00421 → Hospital Beta",
                color: "#22d3ee",
              },
              {
                time: "14:18",
                event: "New admission: Emergency — PAT-00388",
                color: "#f59e0b",
              },
              {
                time: "14:05",
                event: "Lab results uploaded: PAT-00399",
                color: "#34d399",
              },
              {
                time: "13:51",
                event: "Referral accepted: Hospital Alpha → Beta",
                color: "#a78bfa",
              },
            ].map((item) => (
              <div
                key={item.time}
                className="flex items-start gap-2 py-1.5 border-b border-white/5 last:border-0"
              >
                <span className="font-mono text-[10px] text-slate-400 w-10 shrink-0">
                  {item.time}
                </span>
                <span className="text-[10px] text-slate-300 leading-tight">
                  {item.event}
                </span>
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0 mt-1"
                  style={{ background: item.color }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-400">
        <span className="text-xs font-mono">SCROLL</span>
        <div className="w-px h-10 bg-gradient-to-b from-slate-400 to-transparent" />
      </div>
    </section>
  )
}
