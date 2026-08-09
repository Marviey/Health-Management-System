import { useState } from "react"
import {
  HospitalInfoStep,
  AdminStep,
  DocumentsStep,
  ReviewStep,
} from "../components/registration"

const STEPS = ["Hospital Info", "Administrator", "Documents", "Review"]

export default function HospitalRegistration({ navigate }) {
  const [step, setStep] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    hospitalName: "",
    hospitalType: "",
    ownership: "",
    regNumber: "",
    licenseNumber: "",
    accreditationNumber: "",
    state: "",
    lga: "",
    address: "",
    postalCode: "",
    website: "",
    adminName: "",
    adminEmail: "",
    adminPhone: "",
    adminPassword: "",
    termsAccepted: false,
    privacyAccepted: false,
    uploadedDocs: [],
  })

  const set = (key, val) => setForm({ ...form, [key]: val })

  const toggleDoc = (doc) => {
    const docs = form.uploadedDocs.includes(doc)
      ? form.uploadedDocs.filter((d) => d !== doc)
      : [...form.uploadedDocs, doc]
    setForm({ ...form, uploadedDocs: docs })
  }

  if (submitted) {
    return <SubmissionSuccess form={form} navigate={navigate} />
  }

  return (
    <div className="min-h-screen bg-background">
      <Header step={step} navigate={navigate} />

      <div className="max-w-4xl mx-auto px-6 py-10">
        <ProgressBar step={step} />

        <div className="glass-card p-8 shadow-lg">
          {step === 0 && <HospitalInfoStep form={form} set={set} />}
          {step === 1 && <AdminStep form={form} set={set} />}
          {step === 2 && (
            <DocumentsStep form={form} set={set} toggleDoc={toggleDoc} />
          )}
          {step === 3 && <ReviewStep form={form} />}

          <Navigation
            step={step}
            setStep={setStep}
            navigate={navigate}
            setSubmitted={setSubmitted}
          />
        </div>
      </div>
    </div>
  )
}

function Header({ step, navigate }) {
  return (
    <div className="sticky top-0 z-40 glass-card border-b border-border shadow-sm">
      <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
        <button
          onClick={() => navigate("landing")}
          className="flex items-center gap-3"
        >
          <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center text-white font-bold text-xs">
            UHM
          </div>
          <span className="font-bold text-foreground">
            Hospital Registration
          </span>
        </button>
        <div className="text-xs text-muted-foreground font-mono">
          Step {step + 1} of 4
        </div>
      </div>
    </div>
  )
}

function ProgressBar({ step }) {
  return (
    <div className="flex items-center gap-2 mb-10">
      {STEPS.map((s, i) => (
        <div key={s} className="flex items-center gap-2 flex-1 last:flex-none">
          <div className="flex items-center gap-2 shrink-0">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all"
              style={{
                background:
                  i < step
                    ? "#059669"
                    : i === step
                      ? "#0284c7"
                      : "var(--muted)",
                color: i <= step ? "white" : "var(--muted-foreground)",
              }}
            >
              {i < step ? "✓" : i + 1}
            </div>
            <span
              className={`text-sm font-medium hidden sm:block ${i === step ? "text-primary" : i < step ? "text-emerald-600" : "text-muted-foreground"}`}
            >
              {s}
            </span>
          </div>
          {i < STEPS.length - 1 && (
            <div
              className="flex-1 h-px mx-2"
              style={{ background: i < step ? "#059669" : "var(--border)" }}
            />
          )}
        </div>
      ))}
    </div>
  )
}

function Navigation({ step, setStep, navigate, setSubmitted }) {
  return (
    <div className="flex justify-between mt-8 pt-6 border-t border-border">
      <button
        onClick={() => (step > 0 ? setStep(step - 1) : navigate("landing"))}
        className="px-6 py-2.5 rounded-xl border border-border text-muted-foreground hover:text-foreground hover:bg-muted transition-all text-sm font-semibold"
      >
        {step === 0 ? "Cancel" : "← Back"}
      </button>

      <div className="flex gap-3">
        <button className="px-6 py-2.5 rounded-xl border border-border text-muted-foreground hover:bg-muted transition-all text-sm">
          Save Draft
        </button>
        {step < 3 ? (
          <button
            onClick={() => setStep(step + 1)}
            className="px-6 py-2.5 rounded-xl gradient-primary text-white font-bold hover:opacity-90 transition-all text-sm"
          >
            Next Step →
          </button>
        ) : (
          <button
            onClick={() => setSubmitted(true)}
            className="px-6 py-2.5 rounded-xl gradient-primary text-white font-bold hover:opacity-90 transition-all text-sm"
          >
            Submit Registration ✓
          </button>
        )}
      </div>
    </div>
  )
}

function SubmissionSuccess({ form, navigate }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="max-w-md w-full mx-4">
        <div className="glass-card p-10 text-center shadow-2xl animate-fade-in-up">
          <div className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center text-4xl mx-auto mb-6">
            ✅
          </div>
          <h2 className="text-2xl font-extrabold text-foreground mb-3">
            Application Submitted!
          </h2>
          <p className="text-muted-foreground mb-2">
            Your hospital registration is now under review by the Ministry of
            Health.
          </p>
          <div className="glass-card p-4 my-6 text-left space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Application ID</span>
              <span className="font-mono font-bold text-primary">
                APP-2025-00847
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Status</span>
              <span className="badge bg-yellow-500/15 text-yellow-600 border border-yellow-500/30">
                Pending Review
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Expected Timeline</span>
              <span className="text-foreground font-medium">
                3–7 business days
              </span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mb-6">
            You will receive an email at{" "}
            <strong className="text-foreground">
              {form.adminEmail || "your registered email"}
            </strong>{" "}
            once the Ministry completes verification.
          </p>
          <button
            onClick={() => navigate("landing")}
            className="w-full py-3 rounded-xl gradient-primary text-white font-bold hover:opacity-90 transition-all"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  )
}
