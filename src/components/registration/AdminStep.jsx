const FIELDS = [
  {
    label: "Full Name",
    key: "adminName",
    placeholder: "Dr. Emeka Okonkwo",
    type: "text",
  },
  {
    label: "Email Address",
    key: "adminEmail",
    placeholder: "admin@hospital.ng",
    type: "email",
  },
  {
    label: "Phone Number",
    key: "adminPhone",
    placeholder: "+234 803 123 4567",
    type: "tel",
  },
  {
    label: "Password",
    key: "adminPassword",
    placeholder: "••••••••••••",
    type: "password",
  },
]

export default function AdminStep({ form, set }) {
  const inputClass =
    "w-full px-4 py-2.5 rounded-xl border border-border bg-muted text-foreground text-sm focus:outline-none focus:border-primary transition-colors"
  const labelClass =
    "block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wide"

  return (
    <div>
      <h2 className="text-2xl font-extrabold text-foreground mb-2">
        Administrator Details
      </h2>
      <p className="text-muted-foreground text-sm mb-8">
        This person will have full administrative access to your hospital
        portal.
      </p>

      <div className="grid md:grid-cols-2 gap-5">
        {FIELDS.map(({ label, key, placeholder, type }) => (
          <div key={key}>
            <label className={labelClass}>{label}</label>
            <input
              type={type}
              value={form[key]}
              onChange={(e) => set(key, e.target.value)}
              placeholder={placeholder}
              className={inputClass}
            />
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 rounded-xl bg-primary/5 border border-primary/20">
        <div className="flex items-start gap-3">
          <span className="text-xl">ℹ️</span>
          <div className="text-sm text-foreground">
            <div className="font-semibold mb-1">Administrator Access</div>
            <p className="text-muted-foreground text-xs leading-relaxed">
              The administrator will receive full access to manage hospital
              staff, approve workflows, configure settings, and view all
              hospital analytics once approved.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
