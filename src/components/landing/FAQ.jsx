import { useState } from "react"
import SectionHeader from "../ui/SectionHeader"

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

export default function FAQ() {
  const [openFaq, setOpenFaq] = useState(null)

  return (
    <section
      className="py-24"
      style={{
        background:
          "linear-gradient(180deg, var(--muted) 0%, var(--background) 100%)",
      }}
    >
      <div className="max-w-3xl mx-auto px-6">
        <SectionHeader badge="FAQ" title="Common Questions" />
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
  )
}
