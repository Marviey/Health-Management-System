import { useState } from 'react'
import type { Page } from '../App'

interface Props {
  navigate: (p: Page) => void
}

const STEPS = ['Hospital Info', 'Administrator', 'Documents', 'Review']
const HOSPITAL_TYPES = ['Teaching Hospital', 'General Hospital', 'Specialist Hospital', 'Private Clinic', 'Primary Health Centre', 'Diagnostic Centre']
const OWNERSHIP = ['Federal Government', 'State Government', 'Local Government', 'Private (Individual)', 'Private (Corporate)', 'Faith-Based', 'NGO']
const STATES = ['Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'FCT Abuja', 'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara']

export default function HospitalRegistration({ navigate }: Props) {
  const [step, setStep] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    hospitalName: '', hospitalType: '', ownership: '', regNumber: '', licenseNumber: '',
    accreditationNumber: '', state: '', lga: '', address: '', postalCode: '', website: '',
    adminName: '', adminEmail: '', adminPhone: '', adminPassword: '',
    termsAccepted: false, privacyAccepted: false,
    uploadedDocs: [] as string[],
  })

  const set = (key: string, val: string | boolean) => setForm({ ...form, [key]: val })

  const toggleDoc = (doc: string) => {
    const docs = form.uploadedDocs.includes(doc)
      ? form.uploadedDocs.filter((d) => d !== doc)
      : [...form.uploadedDocs, doc]
    setForm({ ...form, uploadedDocs: docs })
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="max-w-md w-full mx-4">
          <div className="glass-card p-10 text-center shadow-2xl animate-fade-in-up">
            <div className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center text-4xl mx-auto mb-6">✅</div>
            <h2 className="text-2xl font-extrabold text-foreground mb-3">Application Submitted!</h2>
            <p className="text-muted-foreground mb-2">Your hospital registration is now under review by the Ministry of Health.</p>
            <div className="glass-card p-4 my-6 text-left space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Application ID</span>
                <span className="font-mono font-bold text-primary">APP-2025-00847</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Status</span>
                <span className="badge bg-yellow-500/15 text-yellow-600 border border-yellow-500/30">Pending Review</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Expected Timeline</span>
                <span className="text-foreground font-medium">3–7 business days</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mb-6">
              You will receive an email at <strong className="text-foreground">{form.adminEmail || 'your registered email'}</strong> once the Ministry completes verification.
            </p>
            <button
              onClick={() => navigate('landing')}
              className="w-full py-3 rounded-xl gradient-primary text-white font-bold hover:opacity-90 transition-all"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-40 glass-card border-b border-border shadow-sm">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <button onClick={() => navigate('landing')} className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center text-white font-bold text-xs">UHM</div>
            <span className="font-bold text-foreground">Hospital Registration</span>
          </button>
          <div className="text-xs text-muted-foreground font-mono">Step {step + 1} of 4</div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-10">
        {/* Progress */}
        <div className="flex items-center gap-2 mb-10">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center gap-2 flex-1 last:flex-none">
              <div className="flex items-center gap-2 shrink-0">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all"
                  style={{
                    background: i < step ? '#059669' : i === step ? '#0284c7' : 'var(--muted)',
                    color: i <= step ? 'white' : 'var(--muted-foreground)',
                  }}>
                  {i < step ? '✓' : i + 1}
                </div>
                <span className={`text-sm font-medium hidden sm:block ${i === step ? 'text-primary' : i < step ? 'text-emerald-600' : 'text-muted-foreground'}`}>{s}</span>
              </div>
              {i < STEPS.length - 1 && (
                <div className="flex-1 h-px mx-2"
                  style={{ background: i < step ? '#059669' : 'var(--border)' }} />
              )}
            </div>
          ))}
        </div>

        <div className="glass-card p-8 shadow-lg">
          {/* Step 0: Hospital Info */}
          {step === 0 && (
            <div>
              <h2 className="text-2xl font-extrabold text-foreground mb-2">Hospital Information</h2>
              <p className="text-muted-foreground text-sm mb-8">Provide your hospital's official registration details.</p>
              <div className="grid md:grid-cols-2 gap-5">
                {[
                  { label: 'Hospital Name', key: 'hospitalName', placeholder: 'Lagos General Hospital' },
                  { label: 'Registration Number', key: 'regNumber', placeholder: 'CAC/RC-12345' },
                  { label: 'License Number', key: 'licenseNumber', placeholder: 'MoH-LIC-2023-0045' },
                  { label: 'Accreditation Number', key: 'accreditationNumber', placeholder: 'NHSRC-ACC-8821' },
                  { label: 'Address', key: 'address', placeholder: '14 Broad Street, Victoria Island' },
                  { label: 'Postal Code', key: 'postalCode', placeholder: '100001' },
                  { label: 'Website', key: 'website', placeholder: 'https://hospital.gov.ng' },
                  { label: 'LGA', key: 'lga', placeholder: 'Lagos Island' },
                ].map(({ label, key, placeholder }) => (
                  <div key={key}>
                    <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wide">{label}</label>
                    <input
                      value={(form as any)[key]}
                      onChange={(e) => set(key, e.target.value)}
                      placeholder={placeholder}
                      className="w-full px-4 py-2.5 rounded-xl border border-border bg-muted text-foreground text-sm focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                ))}

                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wide">Hospital Type</label>
                  <select
                    value={form.hospitalType}
                    onChange={(e) => set('hospitalType', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-border bg-muted text-foreground text-sm focus:outline-none focus:border-primary transition-colors"
                  >
                    <option value="">Select type...</option>
                    {HOSPITAL_TYPES.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wide">Ownership</label>
                  <select
                    value={form.ownership}
                    onChange={(e) => set('ownership', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-border bg-muted text-foreground text-sm focus:outline-none focus:border-primary transition-colors"
                  >
                    <option value="">Select ownership...</option>
                    {OWNERSHIP.map((o) => <option key={o}>{o}</option>)}
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wide">State</label>
                  <select
                    value={form.state}
                    onChange={(e) => set('state', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-border bg-muted text-foreground text-sm focus:outline-none focus:border-primary transition-colors"
                  >
                    <option value="">Select state...</option>
                    {STATES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Step 1: Administrator */}
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-extrabold text-foreground mb-2">Administrator Details</h2>
              <p className="text-muted-foreground text-sm mb-8">This person will have full administrative access to your hospital portal.</p>
              <div className="grid md:grid-cols-2 gap-5">
                {[
                  { label: 'Full Name', key: 'adminName', placeholder: 'Dr. Emeka Okonkwo', type: 'text' },
                  { label: 'Email Address', key: 'adminEmail', placeholder: 'admin@hospital.ng', type: 'email' },
                  { label: 'Phone Number', key: 'adminPhone', placeholder: '+234 803 123 4567', type: 'tel' },
                  { label: 'Password', key: 'adminPassword', placeholder: '••••••••••••', type: 'password' },
                ].map(({ label, key, placeholder, type }) => (
                  <div key={key}>
                    <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wide">{label}</label>
                    <input
                      type={type}
                      value={(form as any)[key]}
                      onChange={(e) => set(key, e.target.value)}
                      placeholder={placeholder}
                      className="w-full px-4 py-2.5 rounded-xl border border-border bg-muted text-foreground text-sm focus:outline-none focus:border-primary transition-colors"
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
                      The administrator will receive full access to manage hospital staff, approve workflows, configure settings, and view all hospital analytics once approved.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Documents */}
          {step === 2 && (
            <div>
              <h2 className="text-2xl font-extrabold text-foreground mb-2">Required Documents</h2>
              <p className="text-muted-foreground text-sm mb-8">Upload official documents for Ministry verification. All files are encrypted at rest.</p>

              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { label: 'Operating License', desc: 'Current valid operating license from state health authority', icon: '📄' },
                  { label: 'Accreditation Certificate', desc: 'NHSRC or relevant accreditation body certificate', icon: '🏅' },
                  { label: 'Tax Clearance Certificate', desc: 'FIRS tax clearance for the current year', icon: '🧾' },
                  { label: 'Hospital Logo', desc: 'High-resolution logo (PNG/SVG, min 512×512)', icon: '🖼️' },
                ].map((doc) => {
                  const uploaded = form.uploadedDocs.includes(doc.label)
                  return (
                    <div key={doc.label}
                      className="p-5 rounded-xl border-2 border-dashed transition-all cursor-pointer"
                      style={{
                        borderColor: uploaded ? '#059669' : 'var(--border)',
                        background: uploaded ? 'rgba(5,150,105,0.06)' : 'var(--muted)',
                      }}
                      onClick={() => toggleDoc(doc.label)}>
                      <div className="flex items-start gap-3">
                        <div className="text-2xl">{doc.icon}</div>
                        <div className="flex-1">
                          <div className="font-semibold text-foreground text-sm">{doc.label}</div>
                          <div className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{doc.desc}</div>
                          <div className="mt-3">
                            {uploaded ? (
                              <span className="badge bg-emerald-500/15 text-emerald-600 border border-emerald-500/30">✓ Uploaded</span>
                            ) : (
                              <span className="text-xs text-primary font-semibold">Click to upload →</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="mt-8 space-y-3">
                {[
                  { key: 'termsAccepted', label: 'I agree to the Terms of Service and understand the obligations of being a registered hospital on the UHM-EMR network.' },
                  { key: 'privacyAccepted', label: 'I confirm this hospital complies with the Nigeria Data Protection Act (NDPA) and consent to the Privacy Policy.' },
                ].map(({ key, label }) => (
                  <label key={key} className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={(form as any)[key]}
                      onChange={(e) => set(key, e.target.checked)}
                      className="mt-0.5 w-4 h-4 accent-primary"
                    />
                    <span className="text-sm text-muted-foreground leading-relaxed">{label}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Review */}
          {step === 3 && (
            <div>
              <h2 className="text-2xl font-extrabold text-foreground mb-2">Review & Submit</h2>
              <p className="text-muted-foreground text-sm mb-8">Confirm your details before submitting to the Ministry of Health.</p>

              <div className="space-y-4">
                <div className="glass-card p-5">
                  <div className="font-bold text-foreground mb-3 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full gradient-primary flex items-center justify-center text-white text-xs">1</span>
                    Hospital Information
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {[
                      ['Name', form.hospitalName || '—'],
                      ['Type', form.hospitalType || '—'],
                      ['Ownership', form.ownership || '—'],
                      ['State', form.state || '—'],
                      ['Reg Number', form.regNumber || '—'],
                      ['License', form.licenseNumber || '—'],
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
                    <span className="w-6 h-6 rounded-full gradient-primary flex items-center justify-center text-white text-xs">2</span>
                    Administrator
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {[
                      ['Name', form.adminName || '—'],
                      ['Email', form.adminEmail || '—'],
                      ['Phone', form.adminPhone || '—'],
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
                    <span className="w-6 h-6 rounded-full gradient-primary flex items-center justify-center text-white text-xs">3</span>
                    Documents ({form.uploadedDocs.length}/4)
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {['Operating License', 'Accreditation Certificate', 'Tax Clearance Certificate', 'Hospital Logo'].map((doc) => (
                      <span key={doc} className={`badge border ${form.uploadedDocs.includes(doc) ? 'bg-emerald-500/15 text-emerald-600 border-emerald-500/30' : 'bg-red-500/10 text-red-500 border-red-500/20'}`}>
                        {form.uploadedDocs.includes(doc) ? '✓ ' : '✗ '}{doc}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation buttons */}
          <div className="flex justify-between mt-8 pt-6 border-t border-border">
            <button
              onClick={() => step > 0 ? setStep(step - 1) : navigate('landing')}
              className="px-6 py-2.5 rounded-xl border border-border text-muted-foreground hover:text-foreground hover:bg-muted transition-all text-sm font-semibold"
            >
              {step === 0 ? 'Cancel' : '← Back'}
            </button>

            <div className="flex gap-3">
              <button
                className="px-6 py-2.5 rounded-xl border border-border text-muted-foreground hover:bg-muted transition-all text-sm"
              >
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
        </div>
      </div>
    </div>
  )
}
