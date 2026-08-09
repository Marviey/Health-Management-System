import { useState } from "react"

const ROLES = [
  {
    id: "ministry",
    label: "Ministry of Health",
    icon: "🏛️",
    desc: "National oversight & analytics",
    page: "ministry",
    color: "#7c3aed",
  },
  {
    id: "hospital-alpha",
    label: "Hospital Alpha Admin",
    icon: "🏥",
    desc: "Hospital Alpha portal",
    page: "hospital-alpha",
    color: "#0284c7",
  },
  {
    id: "hospital-beta",
    label: "Hospital Beta Admin",
    icon: "🏥",
    desc: "Hospital Beta portal",
    page: "hospital-beta",
    color: "#059669",
  },
  {
    id: "patient",
    label: "Patient",
    icon: "👤",
    desc: "View your health records",
    page: "patient",
    color: "#f59e0b",
  },
]

export default function LoginPage({ navigate }) {
  const [selectedRole, setSelectedRole] = useState(null)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [twoFa, setTwoFa] = useState("")
  const [step, setStep] = useState("role")

  const handleLogin = () => {
    if (selectedRole) navigate(selectedRole.page)
  }

  return (
    <div
      className="min-h-screen flex"
      style={{
        background:
          "linear-gradient(135deg, #060e1c 0%, #0a1e38 50%, #083448 100%)",
      }}
    >
      {/* Left panel */}
      <div className="hidden lg:flex flex-col justify-between w-2/5 p-12 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(56,189,248,0.8) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="relative">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center text-white font-bold">
              UHM
            </div>
            <div>
              <div className="font-bold text-white">UHM-EMR Platform</div>
              <div className="text-xs text-slate-400 font-mono">
                National Health Exchange
              </div>
            </div>
          </div>
          <h1 className="text-4xl font-extrabold text-white mb-4 leading-tight">
            Welcome Back to the
            <br />
            <span className="gradient-text">Health Network</span>
          </h1>
          <p className="text-slate-400 leading-relaxed">
            Access your hospital portal, patient records, ministry analytics, or
            personal health profile — all through one secure platform.
          </p>
        </div>

        <div className="relative space-y-4">
          {[
            { icon: "🔐", text: "End-to-end encrypted access" },
            { icon: "📱", text: "Two-factor authentication supported" },
            { icon: "📋", text: "Full audit trail on all actions" },
            { icon: "⚡", text: "99.98% uptime SLA" },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-3">
              <span className="text-lg">{item.icon}</span>
              <span className="text-slate-300 text-sm">{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div
            className="glass-card p-8 shadow-2xl"
            style={{
              background: "rgba(255,255,255,0.06)",
              borderColor: "rgba(56,189,248,0.2)",
            }}
          >
            {/* Back to home */}
            <button
              onClick={() => navigate("landing")}
              className="flex items-center gap-2 text-slate-400 hover:text-white text-sm mb-6 transition-colors"
            >
              ← Back to Home
            </button>

            {step === "role" ? (
              <>
                <h2 className="text-2xl font-bold text-white mb-2">Sign In</h2>
                <p className="text-slate-400 text-sm mb-6">
                  Select your role to continue
                </p>

                <div className="space-y-3">
                  {ROLES.map((role) => (
                    <button
                      key={role.id}
                      onClick={() => setSelectedRole(role)}
                      className="w-full flex items-center gap-4 p-4 rounded-xl border transition-all text-left"
                      style={{
                        borderColor:
                          selectedRole?.id === role.id
                            ? role.color
                            : "rgba(56,189,248,0.15)",
                        background:
                          selectedRole?.id === role.id
                            ? `${role.color}18`
                            : "rgba(255,255,255,0.03)",
                      }}
                    >
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0"
                        style={{ background: `${role.color}20` }}
                      >
                        {role.icon}
                      </div>
                      <div>
                        <div className="font-semibold text-white text-sm">
                          {role.label}
                        </div>
                        <div className="text-xs text-slate-400">
                          {role.desc}
                        </div>
                      </div>
                      {selectedRole?.id === role.id && (
                        <div
                          className="ml-auto w-5 h-5 rounded-full flex items-center justify-center text-white text-xs"
                          style={{ background: role.color }}
                        >
                          ✓
                        </div>
                      )}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => selectedRole && setStep("credentials")}
                  disabled={!selectedRole}
                  className="w-full mt-6 py-3 rounded-xl font-bold transition-all"
                  style={{
                    background: selectedRole
                      ? "linear-gradient(135deg, #0284c7, #059669)"
                      : "rgba(255,255,255,0.1)",
                    color: selectedRole ? "white" : "#64748b",
                    cursor: selectedRole ? "pointer" : "not-allowed",
                  }}
                >
                  Continue →
                </button>

                <div className="mt-4 text-center">
                  <span className="text-slate-400 text-sm">New hospital? </span>
                  <button
                    onClick={() => navigate("register")}
                    className="text-cyan-400 text-sm hover:text-cyan-300 transition-colors font-semibold"
                  >
                    Register here
                  </button>
                </div>
              </>
            ) : (
              <>
                <button
                  onClick={() => setStep("role")}
                  className="flex items-center gap-2 text-slate-400 hover:text-white text-sm mb-6 transition-colors"
                >
                  ← Change Role
                </button>

                <div
                  className="flex items-center gap-3 mb-6 p-3 rounded-xl"
                  style={{
                    background: `${selectedRole.color}15`,
                    border: `1px solid ${selectedRole.color}30`,
                  }}
                >
                  <span className="text-2xl">{selectedRole.icon}</span>
                  <div>
                    <div className="font-semibold text-white text-sm">
                      {selectedRole.label}
                    </div>
                    <div className="text-xs text-slate-400">
                      {selectedRole.desc}
                    </div>
                  </div>
                </div>

                <h2 className="text-2xl font-bold text-white mb-6">
                  Enter Credentials
                </h2>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wide">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="admin@hospital-alpha.gov.ng"
                      className="w-full px-4 py-3 rounded-xl border text-white text-sm focus:outline-none transition-colors placeholder-slate-600"
                      style={{
                        background: "rgba(255,255,255,0.06)",
                        borderColor: "rgba(56,189,248,0.2)",
                      }}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wide">
                      Password
                    </label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full px-4 py-3 rounded-xl border text-white text-sm focus:outline-none transition-colors placeholder-slate-600"
                      style={{
                        background: "rgba(255,255,255,0.06)",
                        borderColor: "rgba(56,189,248,0.2)",
                      }}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wide">
                      Two-Factor Code
                      <span className="ml-2 text-slate-500 font-normal normal-case">
                        (optional)
                      </span>
                    </label>
                    <input
                      value={twoFa}
                      onChange={(e) => setTwoFa(e.target.value)}
                      placeholder="000000"
                      maxLength={6}
                      className="w-full px-4 py-3 rounded-xl border text-white font-mono text-sm focus:outline-none transition-colors placeholder-slate-600 tracking-widest"
                      style={{
                        background: "rgba(255,255,255,0.06)",
                        borderColor: "rgba(56,189,248,0.2)",
                      }}
                    />
                  </div>
                </div>

                <div className="flex justify-end mt-2 mb-5">
                  <button className="text-cyan-400 text-xs hover:text-cyan-300 transition-colors">
                    Forgot password?
                  </button>
                </div>

                <button
                  onClick={handleLogin}
                  className="w-full py-3 rounded-xl font-bold text-white gradient-primary hover:opacity-90 transition-all shadow-lg"
                >
                  Sign In to Dashboard
                </button>

                <p className="text-center text-slate-500 text-xs mt-4">
                  Protected by AES-256 encryption · NDPA compliant
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
