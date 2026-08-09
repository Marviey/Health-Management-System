export default function CTA({ navigate }) {
  return (
    <section
      className="py-20 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #060e1c 0%, #0a1e38 50%, #0a2a3a 100%)",
      }}
    >
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(56,189,248,0.8) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="relative max-w-3xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-extrabold text-white mb-4">
          Join the National Health Network
        </h2>
        <p className="text-slate-300 mb-8 text-lg">
          Register your hospital today and connect to Nigeria's most advanced
          health information exchange.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={() => navigate("register")}
            className="px-8 py-4 rounded-xl gradient-primary text-white font-bold text-base shadow-lg hover:opacity-90 transition-all"
          >
            Register Hospital Now
          </button>
          <button
            onClick={() => navigate("login")}
            className="px-8 py-4 rounded-xl border border-slate-500 text-slate-200 font-bold text-base hover:bg-white/10 transition-all"
          >
            Sign In to Dashboard
          </button>
        </div>
      </div>
    </section>
  )
}
