import SectionHeader from "../ui/SectionHeader"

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

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          badge="How It Works"
          title="From Registration to National Analytics"
          subtitle="Six steps from hospital onboarding to real-time national health intelligence."
        />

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
  )
}
