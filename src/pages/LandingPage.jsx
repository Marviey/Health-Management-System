import { useState, useEffect, useRef } from "react"

const NAV_LINKS = ["Home", "About", "Features", "How It Works", "Contact"]

const FEATURES = [
  {
    icon: "🏥",
    title: "Electronic Medical Records",
    desc: "Complete EMR with consultations, diagnosis, vitals, history, and clinical notes.",
  },
  {
    icon: "🔗",
    title: "Health Information Exchange",
    desc: "Securely share records between hospitals after explicit patient authorization.",
  },
  {
    icon: "📊",
    title: "National Analytics",
    desc: "Real-time dashboards tracking disease trends, admissions, and population health.",
  },
  {
    icon: "📅",
    title: "Appointment Management",
    desc: "Multi-type scheduling with SMS/email reminders, calendars, and waiting lists.",
  },
  {
    icon: "💊",
    title: "Pharmacy & Inventory",
    desc: "Drug dispensing, stock alerts, expiry tracking, and purchase orders.",
  },
  {
    icon: "🔬",
    title: "Laboratory Services",
    desc: "Test requests, result uploads, CBC, imaging, and technician assignment.",
  },
  {
    icon: "🛡️",
    title: "Health Insurance",
    desc: "Policy management, claims processing, coverage verification, pre-authorization.",
  },
  {
    icon: "↗️",
    title: "Patient Referrals",
    desc: "Cross-hospital referrals with diagnosis, attachments, and status tracking.",
  },
  {
    icon: "🧾",
    title: "Billing & Payments",
    desc: "Invoices, multi-method payments (cash, POS, transfer, online), receipts.",
  },
  {
    icon: "🚨",
    title: "Emergency Module",
    desc: "Unknown patient registration, triage priority, critical alerts, contacts.",
  },
  {
    icon: "💉",
    title: "Vaccination Records",
    desc: "Childhood, COVID, Yellow Fever, HPV schedules with certificates and reminders.",
  },
  {
    icon: "🔐",
    title: "Role-Based Access",
    desc: "Granular permissions across 11 roles from Ministry to Patient.",
  },
]

const STEPS = [
  {
    num: "01",
    title: "Hospital Registration",
    desc: "Hospitals apply to join the national network, submitting credentials and documents for Ministry review.",
  },
  {
    num: "02",
    title: "Ministry Approval",
    desc: "The Ministry of Health verifies, approves, and onboards hospitals into the secure HIE network.",
  },
  {
    num: "03",
    title: "Patient Registration",
    desc: "Patients receive a unique Health ID and QR code, creating a centralized, lifelong health record.",
  },
  {
    num: "04",
    title: "Care Delivery",
    desc: "Doctors, nurses, labs, and pharmacies collaborate through unified workflows within the hospital.",
  },
  {
    num: "05",
    title: "Cross-Hospital Sharing",
    desc: "When a patient visits another hospital, they authorize record access — unlocking their full history.",
  },
  {
    num: "06",
    title: "Continuous Analytics",
    desc: "Ministry dashboards track national health indicators, disease outbreaks, and resource utilization in real time.",
  },
]

const STATS = [
  { value: "2,400+", label: "Hospitals Connected", icon: "🏥" },
  { value: "18.7M", label: "Patient Records", icon: "👥" },
  { value: "34,500", label: "Active Clinicians", icon: "👨‍⚕️" },
  { value: "99.98%", label: "Uptime SLA", icon: "⚡" },
]

const TESTIMONIALS = [
  {
    name: "Dr. Amina Bello",
    role: "Chief Medical Officer, Lagos University Teaching Hospital",
    avatar: "AB",
    color: "#0284c7",
    text: "UHM-EMR has transformed how we deliver care. Accessing a patient's full history from any connected hospital within seconds has reduced duplicate testing by 40% and prevented countless adverse drug interactions.",
  },
  {
    name: "Engr. Chidi Okonkwo",
    role: "Director of Health IT, Federal Ministry of Health",
    avatar: "CO",
    color: "#059669",
    text: "The national analytics capabilities give us unprecedented visibility into disease trends and hospital performance. We now respond to outbreaks 3x faster than before, with data-driven resource allocation.",
  },
  {
    name: "Mrs. Fatima Abdullahi",
    role: "Hospital Administrator, Abuja Central Medical Centre",
    avatar: "FA",
    color: "#7c3aed",
    text: "Implementation was seamless. The platform handles everything from pharmacy inventory to insurance claims. Our billing reconciliation time dropped from 5 days to same-day. Outstanding enterprise software.",
  },
]

const FAQS = [
  {
    q: "How is patient data privacy protected across hospitals?",
    a: "Patient records are stored in a centralized, encrypted HIE. Cross-hospital access requires explicit patient authorization via a notification approval flow. Every access event is logged in an immutable audit trail.",
  },
  {
    q: "How long does hospital onboarding take?",
    a: "The registration process typically takes 3–7 business days. Once the Ministry of Health approves submitted documents and credentials, the hospital is immediately onboarded with full access to their isolated workspace.",
  },
  {
    q: "Does the platform support offline functionality?",
    a: "Critical workflows like patient registration and vitals recording support offline mode with secure sync once connectivity is restored. This ensures continuity in areas with intermittent internet access.",
  },
  {
    q: "What integrations are supported?",
    a: "UHM-EMR integrates with NHIS, NHIA insurance schemes, national laboratory networks, medical imaging systems (DICOM), SMS gateways, and major payment processors via a secure REST API.",
  },
  {
    q: "Is the platform compliant with Nigerian health data regulations?",
    a: "Yes. The platform is built to comply with the Nigeria Data Protection Act (NDPA), HIPAA-aligned security standards, and the National Health Information Management Policy Framework.",
  },
]

export default function LandingPage({ navigate, darkMode, setDarkMode }) {
  const [activeSection, setActiveSection] = useState("Home")
  const [menuOpen, setMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState(null)
  const [testimonialIdx, setTestimonialIdx] = useState(0)
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    org: "",
    message: "",
  })
  const heroRef = useRef(null)

  useEffect(() => {
    const interval = setInterval(() => {
      setTestimonialIdx((i) => (i + 1) % TESTIMONIALS.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    setMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* ── NAVBAR ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => scrollTo("home")}
          >
            <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-sm">UHM</span>
            </div>
            <div>
              <div className="font-bold text-sm leading-tight text-foreground">
                UHM-EMR
              </div>
              <div className="text-[10px] text-muted-foreground leading-tight font-mono">
                National Health Platform
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link}
                onClick={() =>
                  scrollTo(link.toLowerCase().replace(/\s+/g, "-"))
                }
                className="px-4 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-all"
              >
                {link}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-all"
            >
              {darkMode ? "☀️" : "🌙"}
            </button>
            <button
              onClick={() => navigate("register")}
              className="hidden md:flex px-4 py-2 rounded-lg border border-primary text-primary text-sm font-semibold hover:bg-primary hover:text-white transition-all"
            >
              Register Hospital
            </button>
            <button
              onClick={() => navigate("login")}
              className="px-4 py-2 rounded-lg gradient-primary text-white text-sm font-semibold shadow-md hover:opacity-90 transition-all"
            >
              Sign In
            </button>
            <button
              className="md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span className="text-xl">{menuOpen ? "✕" : "☰"}</span>
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-border px-6 py-4 space-y-1 bg-card">
            {NAV_LINKS.map((link) => (
              <button
                key={link}
                onClick={() =>
                  scrollTo(link.toLowerCase().replace(/\s+/g, "-"))
                }
                className="block w-full text-left px-4 py-2 rounded-lg text-sm hover:bg-muted transition-all"
              >
                {link}
              </button>
            ))}
            <button
              onClick={() => navigate("register")}
              className="block w-full text-left px-4 py-2 rounded-lg text-sm text-primary font-semibold hover:bg-muted transition-all"
            >
              Register Hospital
            </button>
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section
        id="home"
        ref={heroRef}
        className="relative min-h-screen flex items-center overflow-hidden pt-16"
        style={{
          background:
            "linear-gradient(135deg, #060e1c 0%, #0a1e38 35%, #083448 65%, #0a2a40 100%)",
        }}
      >
        {/* Animated background orbs */}
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 animate-float"
          style={{
            background: "radial-gradient(circle, #0284c7, transparent)",
          }}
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
              A State & National Health Information Exchange connecting
              hospitals through one secure, centralized network. From patient
              registration to discharge — every record, every role, every
              hospital.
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
                      <div className="text-white text-xs font-semibold">
                        {h}
                      </div>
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

      {/* ── ABOUT ── */}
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
                Designed for Ministries of Health, healthcare investors, HMOs,
                and large hospital networks, the platform eliminates duplicate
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

      {/* ── FEATURES ── */}
      <section
        id="features"
        className="py-24"
        style={{
          background:
            "linear-gradient(180deg, var(--muted) 0%, var(--background) 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
              Platform Modules
            </div>
            <h2 className="text-4xl font-extrabold text-foreground mb-4">
              Everything a Modern Hospital Network Needs
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              32 integrated modules covering every aspect of healthcare
              delivery, administration, and national health governance.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="glass-card p-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group cursor-default"
              >
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="font-bold text-sm mb-2 text-foreground group-hover:text-primary transition-colors">
                  {f.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
            {/* More modules badge */}
            <div
              className="glass-card p-5 flex flex-col items-center justify-center text-center"
              style={{
                background:
                  "linear-gradient(135deg, rgba(2,132,199,0.1), rgba(5,150,105,0.1))",
              }}
            >
              <div className="text-4xl font-extrabold gradient-text mb-2">
                +20
              </div>
              <div className="font-bold text-sm text-foreground mb-1">
                More Modules
              </div>
              <div className="text-xs text-muted-foreground">
                Admission, Surgery, Imaging, Timeline, Audit, GIS & more
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
              How It Works
            </div>
            <h2 className="text-4xl font-extrabold text-foreground mb-4">
              From Registration to National Analytics
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Six steps from hospital onboarding to real-time national health
              intelligence.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {STEPS.map((step, i) => (
              <div
                key={step.num}
                className="glass-card p-6 relative overflow-hidden group hover:shadow-lg transition-all"
              >
                <div className="absolute top-4 right-4 font-mono text-5xl font-extrabold text-primary/5 group-hover:text-primary/10 transition-colors">
                  {step.num}
                </div>
                <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center text-white font-bold text-sm mb-4 shadow-md">
                  {step.num}
                </div>
                <h3 className="font-bold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.desc}
                </p>
                {i < STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-8 -right-3 text-primary/40 text-xl z-10">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATISTICS ── */}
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

      {/* ── TESTIMONIALS ── */}
      <section className="py-24 bg-background">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
              Testimonials
            </div>
            <h2 className="text-4xl font-extrabold text-foreground">
              Trusted by Healthcare Leaders
            </h2>
          </div>

          <div className="glass-card p-8 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full gradient-primary" />
            <div className="pl-6">
              <div className="text-4xl text-primary/30 font-serif mb-4">"</div>
              <p className="text-lg text-foreground leading-relaxed mb-6 min-h-[80px] transition-all">
                {TESTIMONIALS[testimonialIdx].text}
              </p>
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-sm"
                  style={{ background: TESTIMONIALS[testimonialIdx].color }}
                >
                  {TESTIMONIALS[testimonialIdx].avatar}
                </div>
                <div>
                  <div className="font-bold text-foreground">
                    {TESTIMONIALS[testimonialIdx].name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {TESTIMONIALS[testimonialIdx].role}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center gap-2 mt-6">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setTestimonialIdx(i)}
                className="rounded-full transition-all"
                style={{
                  width: i === testimonialIdx ? "24px" : "8px",
                  height: "8px",
                  background:
                    i === testimonialIdx ? "var(--primary)" : "var(--border)",
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section
        className="py-24"
        style={{
          background:
            "linear-gradient(180deg, var(--muted) 0%, var(--background) 100%)",
        }}
      >
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
              FAQ
            </div>
            <h2 className="text-4xl font-extrabold text-foreground">
              Common Questions
            </h2>
          </div>
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <div key={i} className="glass-card overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="font-semibold text-foreground pr-4">
                    {faq.q}
                  </span>
                  <span
                    className={`text-primary transition-transform shrink-0 ${openFaq === i ? "rotate-45" : ""}`}
                  >
                    ✚
                  </span>
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed border-t border-border pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
              Get In Touch
            </div>
            <h2 className="text-4xl font-extrabold text-foreground mb-4">
              Contact Us
            </h2>
            <p className="text-muted-foreground">
              Ready to onboard your hospital or ministry? Reach out to our team.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact form */}
            <div className="glass-card p-8 shadow-lg">
              <h3 className="font-bold text-lg mb-6 text-foreground">
                Send a Message
              </h3>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wide">
                      Full Name
                    </label>
                    <input
                      value={contactForm.name}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, name: e.target.value })
                      }
                      placeholder="Dr. Amina Bello"
                      className="w-full px-4 py-2.5 rounded-xl border border-border bg-muted text-foreground text-sm focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wide">
                      Email
                    </label>
                    <input
                      value={contactForm.email}
                      onChange={(e) =>
                        setContactForm({
                          ...contactForm,
                          email: e.target.value,
                        })
                      }
                      placeholder="amina@hospital.ng"
                      className="w-full px-4 py-2.5 rounded-xl border border-border bg-muted text-foreground text-sm focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wide">
                    Organization
                  </label>
                  <input
                    value={contactForm.org}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, org: e.target.value })
                    }
                    placeholder="Lagos University Teaching Hospital"
                    className="w-full px-4 py-2.5 rounded-xl border border-border bg-muted text-foreground text-sm focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wide">
                    Message
                  </label>
                  <textarea
                    value={contactForm.message}
                    onChange={(e) =>
                      setContactForm({
                        ...contactForm,
                        message: e.target.value,
                      })
                    }
                    placeholder="Tell us about your organization and how we can help..."
                    rows={4}
                    className="w-full px-4 py-2.5 rounded-xl border border-border bg-muted text-foreground text-sm focus:outline-none focus:border-primary transition-colors resize-none"
                  />
                </div>
                <button className="w-full py-3 rounded-xl gradient-primary text-white font-bold hover:opacity-90 transition-all">
                  Send Message
                </button>
              </div>
            </div>

            {/* Contact info */}
            <div className="space-y-6">
              {[
                {
                  icon: "🏢",
                  title: "Head Office",
                  lines: [
                    "Federal Ministry of Health Complex",
                    "Abuja, Federal Capital Territory",
                    "Nigeria, 900231",
                  ],
                },
                {
                  icon: "📞",
                  title: "Phone",
                  lines: [
                    "+234 (0) 800 HIE HEALTH",
                    "+234 (0) 9 461 7422",
                    "Mon–Fri, 8am – 6pm WAT",
                  ],
                },
                {
                  icon: "✉️",
                  title: "Email",
                  lines: [
                    "support@uhm-emr.gov.ng",
                    "hospitals@uhm-emr.gov.ng",
                    "ministry@uhm-emr.gov.ng",
                  ],
                },
                {
                  icon: "🌐",
                  title: "Regional Offices",
                  lines: [
                    "Lagos State HIE Office",
                    "Rivers State HIE Office",
                    "Kano State HIE Office",
                  ],
                },
              ].map((c) => (
                <div key={c.title} className="glass-card p-5 flex gap-4">
                  <div className="text-2xl">{c.icon}</div>
                  <div>
                    <div className="font-bold text-foreground mb-1">
                      {c.title}
                    </div>
                    {c.lines.map((l) => (
                      <div key={l} className="text-sm text-muted-foreground">
                        {l}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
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

      {/* ── FOOTER ── */}
      <footer className="bg-background border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center text-white font-bold text-xs">
                  UHM
                </div>
                <span className="font-bold text-foreground">
                  UHM-EMR Platform
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Nigeria's national health information exchange, connecting
                hospitals for better patient outcomes.
              </p>
            </div>
            {[
              {
                title: "Platform",
                links: ["Features", "How It Works", "Security", "API Docs"],
              },
              {
                title: "Organizations",
                links: [
                  "Register Hospital",
                  "Ministry Login",
                  "HMO Partners",
                  "NGO Access",
                ],
              },
              {
                title: "Support",
                links: [
                  "Help Center",
                  "Contact Support",
                  "Training",
                  "Status Page",
                ],
              },
            ].map((col) => (
              <div key={col.title}>
                <div className="font-bold text-sm text-foreground mb-4">
                  {col.title}
                </div>
                <div className="space-y-2">
                  {col.links.map((l) => (
                    <div
                      key={l}
                      className="text-sm text-muted-foreground hover:text-primary cursor-pointer transition-colors"
                    >
                      {l}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-border pt-6 flex flex-wrap justify-between items-center gap-4 text-xs text-muted-foreground">
            <span>
              © 2025 UHM-EMR Platform. Federal Ministry of Health, Nigeria. All
              rights reserved.
            </span>
            <div className="flex gap-4">
              <span className="hover:text-primary cursor-pointer transition-colors">
                Privacy Policy
              </span>
              <span className="hover:text-primary cursor-pointer transition-colors">
                Terms of Service
              </span>
              <span className="hover:text-primary cursor-pointer transition-colors">
                NDPA Compliance
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
