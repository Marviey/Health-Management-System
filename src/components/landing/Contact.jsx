import { useState } from "react"
import SectionHeader from "../ui/SectionHeader"

const CONTACT_CARDS = [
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
]

export default function Contact() {
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    org: "",
    message: "",
  })

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          badge="Get In Touch"
          title="Contact Us"
          subtitle="Ready to onboard your hospital or ministry? Reach out to our team."
        />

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
            {CONTACT_CARDS.map((c) => (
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
  )
}
