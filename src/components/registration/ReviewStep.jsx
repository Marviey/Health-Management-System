export default function ReviewStep({ form }) {
  const DOC_LABELS = [
    "Operating License",
    "Accreditation Certificate",
    "Tax Clearance Certificate",
    "Hospital Logo",
  ]

  return (
    <div>
      <h2 className="text-2xl font-extrabold text-foreground mb-2">
        Review & Submit
      </h2>
      <p className="text-muted-foreground text-sm mb-8">
        Confirm your details before submitting to the Ministry of Health.
      </p>

      <div className="space-y-4">
        <div className="glass-card p-5">
          <div className="font-bold text-foreground mb-3 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full gradient-primary flex items-center justify-center text-white text-xs">
              1
            </span>
            Hospital Information
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              ["Name", form.hospitalName || "—"],
              ["Type", form.hospitalType || "—"],
              ["Ownership", form.ownership || "—"],
              ["State", form.state || "—"],
              ["Reg Number", form.regNumber || "—"],
              ["License", form.licenseNumber || "—"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between text-sm">
                <span className="text-muted-foreground">{k}</span>
                <span className="font-medium text-foreground">{v}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-5">
          <div className="font-bold text-foreground mb-3 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full gradient-primary flex items-center justify-center text-white text-xs">
              2
            </span>
            Administrator
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              ["Name", form.adminName || "—"],
              ["Email", form.adminEmail || "—"],
              ["Phone", form.adminPhone || "—"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between text-sm">
                <span className="text-muted-foreground">{k}</span>
                <span className="font-medium text-foreground">{v}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-5">
          <div className="font-bold text-foreground mb-3 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full gradient-primary flex items-center justify-center text-white text-xs">
              3
            </span>
            Documents ({form.uploadedDocs.length}/4)
          </div>
          <div className="flex flex-wrap gap-2">
            {DOC_LABELS.map((doc) => (
              <span
                key={doc}
                className={`badge border ${form.uploadedDocs.includes(doc) ? "bg-emerald-500/15 text-emerald-600 border-emerald-500/30" : "bg-red-500/10 text-red-500 border-red-500/20"}`}
              >
                {form.uploadedDocs.includes(doc) ? "✓ " : "✗ "}
                {doc}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
