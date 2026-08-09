export default function About() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
              About The Platform
            </div>
            <h2 className="text-4xl font-extrabold text-foreground mb-6 leading-tight">
              A National Infrastructure for
              <br />
              <span className="gradient-text">Connected Healthcare</span>
            </h2>
            <p className="text-muted-foreground mb-5 leading-relaxed">
              The UHM-EMR Platform is a State and National Health Information
              Exchange (HIE) built to unify fragmented hospital systems under
              one secure, interoperable network. Every hospital remains
              operationally independent, while patient records flow securely
              across the ecosystem.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Designed for Ministries of Health, healthcare investors, HMOs, and
              large hospital networks, the platform eliminates duplicate
              testing, reduces adverse events, and empowers national-level
              public health monitoring.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  icon: "🎯",
                  title: "Our Vision",
                  desc: "Universal health coverage through connected records and data-driven care.",
                },
                {
                  icon: "🚀",
                  title: "Our Mission",
                  desc: "Empower every hospital, clinician, and patient with seamless digital health tools.",
                },
                {
                  icon: "📋",
                  title: "Our Objectives",
                  desc: "Reduce medical errors, eliminate duplicate tests, and enable national surveillance.",
                },
                {
                  icon: "💡",
                  title: "Our Impact",
                  desc: "Serving millions of Nigerians across multiple states with real-time health data.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="glass-card p-4 hover:shadow-md transition-all group"
                >
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <div className="font-semibold text-sm mb-1 text-foreground group-hover:text-primary transition-colors">
                    {item.title}
                  </div>
                  <div className="text-xs text-muted-foreground leading-relaxed">
                    {item.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=700&fit=crop&auto=format"
              alt="Healthcare team reviewing patient records on digital platform"
              className="rounded-2xl shadow-2xl w-full object-cover"
              style={{ height: "480px" }}
            />
            <div className="absolute -bottom-6 -left-6 glass-card p-4 shadow-xl max-w-xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center text-white text-lg">
                  🛡️
                </div>
                <div>
                  <div className="font-bold text-sm text-foreground">
                    ISO 27001 Certified
                  </div>
                  <div className="text-xs text-muted-foreground">
                    End-to-end encryption & compliance
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
