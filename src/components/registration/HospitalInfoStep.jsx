const HOSPITAL_TYPES = [
  "Teaching Hospital",
  "General Hospital",
  "Specialist Hospital",
  "Private Clinic",
  "Primary Health Centre",
  "Diagnostic Centre",
]
const OWNERSHIP = [
  "Federal Government",
  "State Government",
  "Local Government",
  "Private (Individual)",
  "Private (Corporate)",
  "Faith-Based",
  "NGO",
]
const STATES = [
  "Abia",
  "Adamawa",
  "Akwa Ibom",
  "Anambra",
  "Bauchi",
  "Bayelsa",
  "Benue",
  "Borno",
  "Cross River",
  "Delta",
  "Ebonyi",
  "Edo",
  "Ekiti",
  "Enugu",
  "FCT Abuja",
  "Gombe",
  "Imo",
  "Jigawa",
  "Kaduna",
  "Kano",
  "Katsina",
  "Kebbi",
  "Kogi",
  "Kwara",
  "Lagos",
  "Nasarawa",
  "Niger",
  "Ogun",
  "Ondo",
  "Osun",
  "Oyo",
  "Plateau",
  "Rivers",
  "Sokoto",
  "Taraba",
  "Yobe",
  "Zamfara",
]

const FIELDS = [
  {
    label: "Hospital Name",
    key: "hospitalName",
    placeholder: "Lagos General Hospital",
  },
  {
    label: "Registration Number",
    key: "regNumber",
    placeholder: "CAC/RC-12345",
  },
  {
    label: "License Number",
    key: "licenseNumber",
    placeholder: "MoH-LIC-2023-0045",
  },
  {
    label: "Accreditation Number",
    key: "accreditationNumber",
    placeholder: "NHSRC-ACC-8821",
  },
  {
    label: "Address",
    key: "address",
    placeholder: "14 Broad Street, Victoria Island",
  },
  { label: "Postal Code", key: "postalCode", placeholder: "100001" },
  { label: "Website", key: "website", placeholder: "https://hospital.gov.ng" },
  { label: "LGA", key: "lga", placeholder: "Lagos Island" },
]

export default function HospitalInfoStep({ form, set }) {
  const inputClass =
    "w-full px-4 py-2.5 rounded-xl border border-border bg-muted text-foreground text-sm focus:outline-none focus:border-primary transition-colors"
  const labelClass =
    "block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wide"

  return (
    <div>
      <h2 className="text-2xl font-extrabold text-foreground mb-2">
        Hospital Information
      </h2>
      <p className="text-muted-foreground text-sm mb-8">
        Provide your hospital's official registration details.
      </p>

      <div className="grid md:grid-cols-2 gap-5">
        {FIELDS.map(({ label, key, placeholder }) => (
          <div key={key}>
            <label className={labelClass}>{label}</label>
            <input
              value={form[key]}
              onChange={(e) => set(key, e.target.value)}
              placeholder={placeholder}
              className={inputClass}
            />
          </div>
        ))}

        <div>
          <label className={labelClass}>Hospital Type</label>
          <select
            value={form.hospitalType}
            onChange={(e) => set("hospitalType", e.target.value)}
            className={inputClass}
          >
            <option value="">Select type...</option>
            {HOSPITAL_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass}>Ownership</label>
          <select
            value={form.ownership}
            onChange={(e) => set("ownership", e.target.value)}
            className={inputClass}
          >
            <option value="">Select ownership...</option>
            {OWNERSHIP.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <label className={labelClass}>State</label>
          <select
            value={form.state}
            onChange={(e) => set("state", e.target.value)}
            className={inputClass}
          >
            <option value="">Select state...</option>
            {STATES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}
