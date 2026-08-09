import Badge from "../ui/Badge"

const VITALS = [
  { label: "Temperature", value: "38.4°C", icon: "🌡️", alert: true },
  { label: "Blood Pressure", value: "124/82 mmHg", icon: "🫀", alert: false },
  { label: "Pulse", value: "98 bpm", icon: "💓", alert: true },
  { label: "O₂ Saturation", value: "96%", icon: "🫁", alert: false },
  { label: "Weight", value: "62 kg", icon: "⚖️", alert: false },
  { label: "Blood Sugar", value: "5.4 mmol/L", icon: "💉", alert: false },
]

const PRESCRIPTIONS = [
  {
    drug: "Artemether + Lumefantrine 80/480mg",
    dose: "4 tabs twice daily × 3 days",
    route: "Oral",
    status: "Active",
  },
  {
    drug: "Ferrous Sulphate 200mg",
    dose: "1 tab three times daily",
    route: "Oral",
    status: "Active",
  },
  {
    drug: "Paracetamol 1g IV",
    dose: "Every 6 hours PRN for fever",
    route: "IV",
    status: "PRN",
  },
]

const NOTES = [
  {
    time: "09:15, Jul 25",
    author: "Dr. Emeka Obi",
    note: "Patient presented with high grade fever (38.4°C), headache, and malaise for 3 days. RDT positive for P. falciparum malaria. PCV: 28% — moderate anaemia. Commenced ACT and haematinics. IV fluids for hydration.",
  },
  {
    time: "06:00, Jul 25",
    author: "Nurse Adaeze O.",
    note: "Night observations: Temperature spiked to 39.1°C at 02:00, managed with paracetamol IV. Settled to 38.2°C by 04:30. Patient tolerated oral medications. IV site patent.",
  },
]

export default function EMRSection({ color }) {
  return (
    <div className="space-y-4">
      <PatientHeader color={color} />
      <div className="grid lg:grid-cols-2 gap-4">
        <VitalsCard />
        <PrescriptionsCard />
      </div>
      <ClinicalNotes />
    </div>
  )
}

function PatientHeader({ color }) {
  return (
    <div className="glass-card p-5 flex items-start justify-between">
      <div className="flex items-center gap-4">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl font-bold text-white"
          style={{ background: color }}
        >
          CN
        </div>
        <div>
          <div className="font-extrabold text-lg text-foreground">
            Chidinma Nwosu
          </div>
          <div className="font-mono text-sm text-primary">PAT-00421</div>
          <div className="text-sm text-muted-foreground mt-1">
            Age 34 · Female · Blood Group: O+ve · Genotype: AA
          </div>
          <div className="flex gap-2 mt-2">
            <Badge color="primary">Inpatient</Badge>
            <Badge color="red">⚠ Penicillin Allergy</Badge>
          </div>
        </div>
      </div>
      <div className="flex gap-2">
        <button className="px-3 py-1.5 text-xs rounded-lg bg-primary/10 text-primary border border-primary/20 font-semibold hover:bg-primary/20 transition-all">
          Share Record
        </button>
        <button className="px-3 py-1.5 text-xs rounded-lg bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 font-semibold hover:bg-emerald-500/20 transition-all">
          Discharge
        </button>
      </div>
    </div>
  )
}

function VitalsCard() {
  return (
    <div className="glass-card p-5">
      <div className="font-bold text-foreground mb-4">Latest Vitals</div>
      <div className="grid grid-cols-2 gap-3">
        {VITALS.map((v) => (
          <div
            key={v.label}
            className="p-3 rounded-xl bg-muted flex items-center gap-3"
          >
            <span className="text-xl">{v.icon}</span>
            <div>
              <div
                className={`font-bold text-sm ${v.alert ? "text-orange-500" : "text-foreground"}`}
              >
                {v.value}
              </div>
              <div className="text-xs text-muted-foreground">{v.label}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function PrescriptionsCard() {
  return (
    <div className="glass-card p-5">
      <div className="font-bold text-foreground mb-4">Active Prescriptions</div>
      <div className="space-y-3">
        {PRESCRIPTIONS.map((rx) => (
          <div key={rx.drug} className="p-3 rounded-xl border border-border">
            <div className="font-semibold text-sm text-foreground">
              {rx.drug}
            </div>
            <div className="text-xs text-muted-foreground mt-0.5">
              {rx.dose} · {rx.route}
            </div>
            <Badge color="green" className="mt-1">
              {rx.status}
            </Badge>
          </div>
        ))}
      </div>
    </div>
  )
}

function ClinicalNotes() {
  return (
    <div className="glass-card p-5">
      <div className="font-bold text-foreground mb-4">Clinical Notes</div>
      <div className="space-y-3">
        {NOTES.map((note) => (
          <div
            key={note.time}
            className="p-4 rounded-xl bg-muted border-l-2 border-primary"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold text-sm text-foreground">
                {note.author}
              </span>
              <span className="font-mono text-xs text-muted-foreground">
                {note.time}
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {note.note}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-4">
        <textarea
          placeholder="Add clinical note..."
          rows={3}
          className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:border-primary transition-colors resize-none"
        />
        <button className="mt-2 px-4 py-2 rounded-xl gradient-primary text-white text-sm font-semibold hover:opacity-90 transition-all">
          Save Note
        </button>
      </div>
    </div>
  )
}
