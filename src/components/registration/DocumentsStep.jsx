const DOCUMENTS = [
  {
    label: "Operating License",
    desc: "Current valid operating license from state health authority",
    icon: "📄",
  },
  {
    label: "Accreditation Certificate",
    desc: "NHSRC or relevant accreditation body certificate",
    icon: "🏅",
  },
  {
    label: "Tax Clearance Certificate",
    desc: "FIRS tax clearance for the current year",
    icon: "🧾",
  },
  {
    label: "Hospital Logo",
    desc: "High-resolution logo (PNG/SVG, min 512×512)",
    icon: "🖼️",
  },
]

const AGREEMENTS = [
  {
    key: "termsAccepted",
    label:
      "I agree to the Terms of Service and understand the obligations of being a registered hospital on the UHM-EMR network.",
  },
  {
    key: "privacyAccepted",
    label:
      "I confirm this hospital complies with the Nigeria Data Protection Act (NDPA) and consent to the Privacy Policy.",
  },
]

export default function DocumentsStep({ form, set, toggleDoc }) {
  return (
    <div>
      <h2 className="text-2xl font-extrabold text-foreground mb-2">
        Required Documents
      </h2>
      <p className="text-muted-foreground text-sm mb-8">
        Upload official documents for Ministry verification. All files are
        encrypted at rest.
      </p>

      <div className="grid md:grid-cols-2 gap-4">
        {DOCUMENTS.map((doc) => {
          const uploaded = form.uploadedDocs.includes(doc.label)
          return (
            <div
              key={doc.label}
              className="p-5 rounded-xl border-2 border-dashed transition-all cursor-pointer"
              style={{
                borderColor: uploaded ? "#059669" : "var(--border)",
                background: uploaded ? "rgba(5,150,105,0.06)" : "var(--muted)",
              }}
              onClick={() => toggleDoc(doc.label)}
            >
              <div className="flex items-start gap-3">
                <div className="text-2xl">{doc.icon}</div>
                <div className="flex-1">
                  <div className="font-semibold text-foreground text-sm">
                    {doc.label}
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                    {doc.desc}
                  </div>
                  <div className="mt-3">
                    {uploaded ? (
                      <span className="badge bg-emerald-500/15 text-emerald-600 border border-emerald-500/30">
                        ✓ Uploaded
                      </span>
                    ) : (
                      <span className="text-xs text-primary font-semibold">
                        Click to upload →
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-8 space-y-3">
        {AGREEMENTS.map(({ key, label }) => (
          <label key={key} className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={form[key]}
              onChange={(e) => set(key, e.target.checked)}
              className="mt-0.5 w-4 h-4 accent-primary"
            />
            <span className="text-sm text-muted-foreground leading-relaxed">
              {label}
            </span>
          </label>
        ))}
      </div>
    </div>
  )
}
