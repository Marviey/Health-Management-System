import SectionHeader from "../ui/SectionHeader"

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

export default function Features() {
  return (
    <section
      id="features"
      className="py-24"
      style={{
        background:
          "linear-gradient(180deg, var(--muted) 0%, var(--background) 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          badge="Platform Modules"
          title="Everything a Modern Hospital Network Needs"
          subtitle="32 integrated modules covering every aspect of healthcare delivery, administration, and national health governance."
        />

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
  )
}
