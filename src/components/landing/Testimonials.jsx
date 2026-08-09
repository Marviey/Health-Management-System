import { useState } from "react"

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

export default function Testimonials() {
  const [testimonialIdx, setTestimonialIdx] = useState(0)

  return (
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
  )
}
