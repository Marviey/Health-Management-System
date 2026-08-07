import { useState } from 'react'
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts'
import DashboardLayout from '../components/DashboardLayout'
import type { Page } from '../App'

interface Props {
  navigate: (p: Page) => void
  darkMode: boolean
  setDarkMode: (v: boolean) => void
}

const NAV_ITEMS = [
  { id: 'overview', icon: '📊', label: 'Overview' },
  { id: 'hospitals', icon: '🏥', label: 'Hospital Management', badge: 3 },
  { id: 'analytics', icon: '📈', label: 'National Analytics' },
  { id: 'patients', icon: '👥', label: 'Patients' },
  { id: 'gis', icon: '🗺️', label: 'GIS Map' },
  { id: 'insurance', icon: '🛡️', label: 'Insurance' },
  { id: 'alerts', icon: '🚨', label: 'Disease Alerts', badge: 2 },
  { id: 'audit', icon: '📋', label: 'Audit Trail' },
  { id: 'settings', icon: '⚙️', label: 'System Settings' },
]

const hospitalGrowth = [
  { month: 'Jan', hospitals: 1820 },
  { month: 'Feb', hospitals: 1940 },
  { month: 'Mar', hospitals: 2050 },
  { month: 'Apr', hospitals: 2120 },
  { month: 'May', hospitals: 2210 },
  { month: 'Jun', hospitals: 2340 },
  { month: 'Jul', hospitals: 2400 },
]

const patientGrowth = [
  { month: 'Jan', patients: 14200000 },
  { month: 'Feb', patients: 14900000 },
  { month: 'Mar', patients: 15600000 },
  { month: 'Apr', patients: 16100000 },
  { month: 'May', patients: 17000000 },
  { month: 'Jun', patients: 18100000 },
  { month: 'Jul', patients: 18700000 },
]

const diseaseTrends = [
  { month: 'Jan', malaria: 42000, typhoid: 18000, hypertension: 31000, diabetes: 22000, tb: 8400 },
  { month: 'Feb', malaria: 38000, typhoid: 16000, hypertension: 33000, diabetes: 23000, tb: 7800 },
  { month: 'Mar', malaria: 51000, typhoid: 21000, hypertension: 35000, diabetes: 24000, tb: 9100 },
  { month: 'Apr', malaria: 61000, typhoid: 28000, hypertension: 34000, diabetes: 25000, tb: 9800 },
  { month: 'May', malaria: 74000, typhoid: 24000, hypertension: 36000, diabetes: 26000, tb: 10200 },
  { month: 'Jun', malaria: 82000, typhoid: 19000, hypertension: 38000, diabetes: 27500, tb: 11000 },
  { month: 'Jul', malaria: 69000, typhoid: 22000, hypertension: 39000, diabetes: 28000, tb: 10400 },
]

const admissionsMonthly = [
  { month: 'Jan', emergency: 12400, elective: 31200, maternity: 8800 },
  { month: 'Feb', emergency: 11800, elective: 29400, maternity: 9200 },
  { month: 'Mar', emergency: 13600, elective: 32800, maternity: 9800 },
  { month: 'Apr', emergency: 14200, elective: 34100, maternity: 10200 },
  { month: 'May', emergency: 13100, elective: 31900, maternity: 9600 },
  { month: 'Jun', emergency: 15400, elective: 36200, maternity: 10800 },
  { month: 'Jul', emergency: 14800, elective: 35100, maternity: 10400 },
]

const topDiseases = [
  { name: 'Malaria', value: 28, color: '#0284c7' },
  { name: 'Hypertension', value: 22, color: '#059669' },
  { name: 'Typhoid', value: 16, color: '#f59e0b' },
  { name: 'Diabetes', value: 18, color: '#7c3aed' },
  { name: 'Tuberculosis', value: 9, color: '#ef4444' },
  { name: 'Others', value: 7, color: '#94a3b8' },
]

const HOSPITALS = [
  { name: 'Hospital Alpha', state: 'Lagos', type: 'Teaching', patients: 1240, status: 'Active', rating: 4.8, compliance: 98, registered: '2024-01-15' },
  { name: 'Hospital Beta', state: 'Abuja', type: 'General', patients: 987, status: 'Active', rating: 4.6, compliance: 95, registered: '2024-02-08' },
  { name: 'National Eye Centre', state: 'Kaduna', type: 'Specialist', patients: 642, status: 'Pending', rating: '—', compliance: '—', registered: '2025-06-02' },
  { name: 'LUTH', state: 'Lagos', type: 'Teaching', patients: 3840, status: 'Active', rating: 4.9, compliance: 99, registered: '2023-09-10' },
  { name: 'Aminu Kano Teaching Hospital', state: 'Kano', type: 'Teaching', patients: 2910, status: 'Active', rating: 4.7, compliance: 96, registered: '2023-11-20' },
  { name: 'Specialist Hospital Yola', state: 'Adamawa', type: 'Specialist', patients: 580, status: 'Suspended', rating: 3.2, compliance: 61, registered: '2024-05-14' },
]

const AUDIT_LOGS = [
  { user: 'Dr. Amina Bello', action: 'VIEWED', resource: 'Patient Record PAT-00421', hospital: 'Hospital Alpha', ip: '102.89.23.14', time: '14:32:18' },
  { user: 'Admin Chidi O.', action: 'APPROVED', resource: 'Hospital Beta Registration', hospital: 'Ministry', ip: '197.211.62.8', time: '13:41:05' },
  { user: 'Nurse Fatima A.', action: 'EDITED', resource: 'Vitals — PAT-00388', hospital: 'Hospital Beta', ip: '102.90.11.22', time: '12:58:44' },
  { user: 'Pharmacist Emeka N.', action: 'DISPENSED', resource: 'Rx-00812 — Amoxicillin 500mg', hospital: 'Hospital Alpha', ip: '102.89.23.41', time: '11:24:33' },
  { user: 'System', action: 'BACKUP', resource: 'Daily backup — 2.4 GB', hospital: 'All Hospitals', ip: 'SYSTEM', time: '02:00:00' },
]

const STATUS_COLORS: Record<string, string> = {
  Active: 'bg-emerald-500/15 text-emerald-600 border-emerald-500/30',
  Pending: 'bg-yellow-500/15 text-yellow-600 border-yellow-500/30',
  Suspended: 'bg-red-500/15 text-red-600 border-red-500/30',
  VIEWED: 'bg-blue-500/15 text-blue-600 border-blue-500/30',
  APPROVED: 'bg-emerald-500/15 text-emerald-600 border-emerald-500/30',
  EDITED: 'bg-yellow-500/15 text-yellow-600 border-yellow-500/30',
  DISPENSED: 'bg-purple-500/15 text-purple-600 border-purple-500/30',
  BACKUP: 'bg-gray-500/15 text-gray-600 border-gray-500/30',
}

const fmt = (n: number) => n >= 1000000 ? `${(n / 1000000).toFixed(1)}M` : n >= 1000 ? `${(n / 1000).toFixed(0)}K` : String(n)

export default function MinistryDashboard({ navigate, darkMode, setDarkMode }: Props) {
  const [activeSection, setActiveSection] = useState('overview')
  const [hospitalFilter, setHospitalFilter] = useState('all')

  const StatCard = ({ icon, label, value, sub, color, delta }: { icon: string; label: string; value: string; sub?: string; color: string; delta?: string }) => (
    <div className="glass-card p-5 hover:shadow-lg transition-all group">
      <div className="flex items-start justify-between mb-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
          style={{ background: `${color}18` }}>
          {icon}
        </div>
        {delta && (
          <span className={`text-xs font-mono font-semibold ${delta.startsWith('+') ? 'text-emerald-500' : 'text-red-500'}`}>
            {delta}
          </span>
        )}
      </div>
      <div className="stat-number text-2xl font-extrabold text-foreground mb-0.5">{value}</div>
      <div className="text-sm font-semibold text-foreground mb-1">{label}</div>
      {sub && <div className="text-xs text-muted-foreground">{sub}</div>}
    </div>
  )

  const renderContent = () => {
    if (activeSection === 'overview') {
      return (
        <div className="space-y-6">
          {/* Stats grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            <StatCard icon="🏥" label="Registered Hospitals" value="2,400" sub="Across 6 states" color="#0284c7" delta="+12%" />
            <StatCard icon="⏳" label="Pending Applications" value="47" sub="Awaiting review" color="#f59e0b" delta="+8" />
            <StatCard icon="✅" label="Active Hospitals" value="2,318" sub="Fully operational" color="#059669" delta="+3.1%" />
            <StatCard icon="⛔" label="Suspended" value="35" sub="Compliance issues" color="#ef4444" />
            <StatCard icon="👥" label="Total Patients" value="18.7M" sub="National registry" color="#7c3aed" delta="+4.2%" />
            <StatCard icon="👨‍⚕️" label="Doctors" value="34,500" sub="Licensed & verified" color="#0891b2" delta="+820" />
            <StatCard icon="👩‍⚕️" label="Nurses" value="98,200" sub="Active nationwide" color="#ec4899" delta="+2.1%" />
            <StatCard icon="💰" label="Revenue Tracked" value="₦48.2B" sub="Monthly insurance volume" color="#f59e0b" delta="+6.8%" />
            <StatCard icon="🔴" label="Active Sessions" value="12,481" sub="Right now" color="#ef4444" />
            <StatCard icon="🦠" label="Disease Alerts" value="2" sub="Active outbreaks" color="#f97316" />
          </div>

          {/* Charts row 1 */}
          <div className="grid lg:grid-cols-2 gap-4">
            <div className="glass-card p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="font-bold text-foreground">Hospital Network Growth</div>
                  <div className="text-xs text-muted-foreground">Registered hospitals — 2025</div>
                </div>
                <span className="badge bg-primary/10 text-primary border border-primary/20">2025 YTD</span>
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={hospitalGrowth}>
                  <defs>
                    <linearGradient id="hosp" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0284c7" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#0284c7" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} />
                  <YAxis tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} />
                  <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '10px', fontSize: '12px' }} />
                  <Area type="monotone" dataKey="hospitals" stroke="#0284c7" strokeWidth={2} fill="url(#hosp)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="glass-card p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="font-bold text-foreground">Patient Registry Growth</div>
                  <div className="text-xs text-muted-foreground">Registered patients — 2025</div>
                </div>
                <span className="badge bg-emerald-500/10 text-emerald-600 border border-emerald-500/20">+31.7%</span>
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={patientGrowth}>
                  <defs>
                    <linearGradient id="pat" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#059669" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#059669" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} />
                  <YAxis tick={{ fontSize: 11, fill: 'var(--muted-foreground)', tickFormatter: (v) => fmt(v) }} />
                  <Tooltip
                    formatter={(v: number) => [fmt(v), 'Patients']}
                    contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '10px', fontSize: '12px' }}
                  />
                  <Area type="monotone" dataKey="patients" stroke="#059669" strokeWidth={2} fill="url(#pat)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Charts row 2 */}
          <div className="grid lg:grid-cols-3 gap-4">
            <div className="glass-card p-5 lg:col-span-2">
              <div className="font-bold text-foreground mb-1">Disease Trends</div>
              <div className="text-xs text-muted-foreground mb-4">Top 5 diseases — monthly cases</div>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={diseaseTrends}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} />
                  <YAxis tick={{ fontSize: 11, fill: 'var(--muted-foreground)', tickFormatter: (v) => fmt(v) }} />
                  <Tooltip
                    formatter={(v: number) => [fmt(v), '']}
                    contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '10px', fontSize: '12px' }}
                  />
                  <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '11px' }} />
                  <Line type="monotone" dataKey="malaria" stroke="#0284c7" strokeWidth={2} dot={false} name="Malaria" />
                  <Line type="monotone" dataKey="hypertension" stroke="#059669" strokeWidth={2} dot={false} name="Hypertension" />
                  <Line type="monotone" dataKey="typhoid" stroke="#f59e0b" strokeWidth={2} dot={false} name="Typhoid" />
                  <Line type="monotone" dataKey="diabetes" stroke="#7c3aed" strokeWidth={2} dot={false} name="Diabetes" />
                  <Line type="monotone" dataKey="tb" stroke="#ef4444" strokeWidth={2} dot={false} name="TB" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="glass-card p-5">
              <div className="font-bold text-foreground mb-1">Top Diseases</div>
              <div className="text-xs text-muted-foreground mb-4">National distribution</div>
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie data={topDiseases} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                    {topDiseases.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(v: number) => [`${v}%`, '']}
                    contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '10px', fontSize: '12px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-1.5">
                {topDiseases.map((d) => (
                  <div key={d.name} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
                      <span className="text-muted-foreground">{d.name}</span>
                    </div>
                    <span className="font-mono font-semibold text-foreground">{d.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Admissions */}
          <div className="glass-card p-5">
            <div className="font-bold text-foreground mb-1">Monthly Admissions</div>
            <div className="text-xs text-muted-foreground mb-4">Emergency, Elective & Maternity — 2025</div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={admissionsMonthly}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} />
                <YAxis tick={{ fontSize: 11, fill: 'var(--muted-foreground)', tickFormatter: (v) => fmt(v) }} />
                <Tooltip
                  formatter={(v: number) => [fmt(v), '']}
                  contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '10px', fontSize: '12px' }}
                />
                <Legend iconType="square" iconSize={10} wrapperStyle={{ fontSize: '11px' }} />
                <Bar dataKey="emergency" fill="#ef4444" radius={[4, 4, 0, 0]} name="Emergency" />
                <Bar dataKey="elective" fill="#0284c7" radius={[4, 4, 0, 0]} name="Elective" />
                <Bar dataKey="maternity" fill="#ec4899" radius={[4, 4, 0, 0]} name="Maternity" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )
    }

    if (activeSection === 'hospitals') {
      const filtered = hospitalFilter === 'all' ? HOSPITALS : HOSPITALS.filter((h) => h.status.toLowerCase() === hospitalFilter)
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              {['all', 'active', 'pending', 'suspended'].map((f) => (
                <button
                  key={f}
                  onClick={() => setHospitalFilter(f)}
                  className="px-4 py-2 rounded-xl text-sm font-semibold capitalize transition-all"
                  style={{
                    background: hospitalFilter === f ? 'var(--primary)' : 'var(--muted)',
                    color: hospitalFilter === f ? 'white' : 'var(--muted-foreground)',
                  }}
                >
                  {f}
                </button>
              ))}
            </div>
            <button className="px-4 py-2 rounded-xl gradient-primary text-white text-sm font-semibold">
              + Invite Hospital
            </button>
          </div>

          <div className="glass-card overflow-hidden">
            <table className="w-full data-table">
              <thead>
                <tr className="border-b border-border">
                  {['Hospital', 'State', 'Type', 'Patients', 'Status', 'Rating', 'Compliance', 'Actions'].map((h) => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((h) => (
                  <tr key={h.name} className="border-b border-border last:border-0">
                    <td className="px-4 py-3">
                      <div className="font-semibold text-sm text-foreground">{h.name}</div>
                      <div className="text-xs text-muted-foreground">{h.registered}</div>
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{h.state}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{h.type}</td>
                    <td className="px-4 py-3 font-mono text-sm text-foreground">{h.patients.toLocaleString()}</td>
                    <td className="px-4 py-3">
                      <span className={`badge border ${STATUS_COLORS[h.status]}`}>{h.status}</span>
                    </td>
                    <td className="px-4 py-3 font-mono text-sm text-foreground">{h.rating}/5</td>
                    <td className="px-4 py-3">
                      {typeof h.compliance === 'number' ? (
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 rounded-full bg-muted overflow-hidden">
                            <div className="h-full rounded-full" style={{
                              width: `${h.compliance}%`,
                              background: h.compliance >= 90 ? '#059669' : h.compliance >= 70 ? '#f59e0b' : '#ef4444',
                            }} />
                          </div>
                          <span className="font-mono text-xs text-foreground">{h.compliance}%</span>
                        </div>
                      ) : (
                        <span className="text-muted-foreground text-sm">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        {h.status === 'Pending' && (
                          <button className="px-2 py-1 text-xs rounded-lg bg-emerald-500/15 text-emerald-600 hover:bg-emerald-500/25 transition-all font-semibold">Approve</button>
                        )}
                        {h.status === 'Active' && (
                          <button className="px-2 py-1 text-xs rounded-lg bg-yellow-500/15 text-yellow-600 hover:bg-yellow-500/25 transition-all font-semibold">Suspend</button>
                        )}
                        {h.status === 'Suspended' && (
                          <button className="px-2 py-1 text-xs rounded-lg bg-blue-500/15 text-blue-600 hover:bg-blue-500/25 transition-all font-semibold">Reactivate</button>
                        )}
                        <button className="px-2 py-1 text-xs rounded-lg bg-muted text-muted-foreground hover:bg-border transition-all">View</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )
    }

    if (activeSection === 'audit') {
      return (
        <div className="space-y-4">
          <div className="glass-card p-4 flex flex-wrap gap-3 items-center">
            <input placeholder="Search logs..." className="px-4 py-2 rounded-xl border border-border bg-muted text-foreground text-sm focus:outline-none focus:border-primary flex-1 min-w-40" />
            <select className="px-4 py-2 rounded-xl border border-border bg-muted text-foreground text-sm focus:outline-none">
              <option>All Actions</option>
              <option>VIEWED</option>
              <option>EDITED</option>
              <option>APPROVED</option>
              <option>DISPENSED</option>
            </select>
            <select className="px-4 py-2 rounded-xl border border-border bg-muted text-foreground text-sm focus:outline-none">
              <option>All Hospitals</option>
              <option>Hospital Alpha</option>
              <option>Hospital Beta</option>
              <option>Ministry</option>
            </select>
            <button className="px-4 py-2 rounded-xl gradient-primary text-white text-sm font-semibold">Export CSV</button>
          </div>

          <div className="glass-card overflow-hidden">
            <table className="w-full data-table">
              <thead>
                <tr className="border-b border-border">
                  {['Time', 'User', 'Action', 'Resource', 'Hospital', 'IP Address'].map((h) => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {AUDIT_LOGS.map((log, i) => (
                  <tr key={i} className="border-b border-border last:border-0">
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{log.time}</td>
                    <td className="px-4 py-3 text-sm text-foreground font-medium">{log.user}</td>
                    <td className="px-4 py-3">
                      <span className={`badge border ${STATUS_COLORS[log.action] ?? 'bg-gray-500/15 text-gray-600'}`}>{log.action}</span>
                    </td>
                    <td className="px-4 py-3 text-sm text-foreground">{log.resource}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{log.hospital}</td>
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{log.ip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )
    }

    if (activeSection === 'gis') {
      return (
        <div className="space-y-4">
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { label: 'Connected Hospitals', value: '2,400', icon: '🔗', color: '#0284c7' },
              { label: 'Population Coverage', value: '68.2M', icon: '👥', color: '#059669' },
              { label: 'Active Disease Zones', value: '2', icon: '🦠', color: '#ef4444' },
            ].map((s) => (
              <div key={s.label} className="glass-card p-4 flex items-center gap-4">
                <div className="text-2xl">{s.icon}</div>
                <div>
                  <div className="stat-number text-xl font-extrabold text-foreground">{s.value}</div>
                  <div className="text-xs text-muted-foreground">{s.label}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="glass-card p-5 h-96 flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0"
              style={{
                background: 'linear-gradient(135deg, #0a1e38 0%, #0f2a4a 50%, #0a2240 100%)',
                opacity: 0.95,
              }}
            />
            <div className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: 'linear-gradient(rgba(56,189,248,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.5) 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }}
            />
            {/* Nigeria-ish shape dots */}
            {[
              { x: '48%', y: '35%', label: 'Abuja (FCT)', color: '#7c3aed', hospitals: 89 },
              { x: '25%', y: '72%', label: 'Lagos', color: '#0284c7', hospitals: 420 },
              { x: '62%', y: '22%', label: 'Kano', color: '#059669', hospitals: 188 },
              { x: '38%', y: '58%', label: 'Enugu', color: '#0891b2', hospitals: 124 },
              { x: '72%', y: '45%', label: 'Maiduguri', color: '#f59e0b', hospitals: 67 },
              { x: '20%', y: '45%', label: 'Ibadan', color: '#ec4899', hospitals: 198 },
              { x: '55%', y: '75%', label: 'Port Harcourt', color: '#34d399', hospitals: 156 },
            ].map((dot) => (
              <div key={dot.label} className="absolute group cursor-pointer"
                style={{ left: dot.x, top: dot.y, transform: 'translate(-50%, -50%)' }}>
                <div className="w-4 h-4 rounded-full animate-pulse-glow"
                  style={{ background: dot.color, boxShadow: `0 0 12px ${dot.color}` }} />
                <div className="absolute left-5 top-0 hidden group-hover:block bg-card border border-border rounded-lg px-3 py-2 shadow-xl min-w-max z-10">
                  <div className="font-bold text-xs text-foreground">{dot.label}</div>
                  <div className="text-xs text-muted-foreground">{dot.hospitals} hospitals</div>
                </div>
              </div>
            ))}
            <div className="relative text-center pointer-events-none">
              <div className="text-slate-400 text-sm">Nigeria National Hospital GIS Map</div>
              <div className="text-slate-500 text-xs mt-1">Hover dots for hospital details</div>
            </div>
          </div>
        </div>
      )
    }

    if (activeSection === 'alerts') {
      return (
        <div className="space-y-4">
          {[
            { level: 'HIGH', disease: 'Cerebrospinal Meningitis', location: 'Kano, Jigawa', cases: 342, deaths: 18, date: '2025-07-20', status: 'Active' },
            { level: 'MEDIUM', disease: 'Cholera', location: 'Bayelsa, Rivers', cases: 89, deaths: 4, date: '2025-07-22', status: 'Active' },
            { level: 'LOW', disease: 'Mpox', location: 'Lagos', cases: 12, deaths: 0, date: '2025-07-24', status: 'Monitoring' },
          ].map((alert) => (
            <div key={alert.disease} className="glass-card p-5 border-l-4"
              style={{ borderLeftColor: alert.level === 'HIGH' ? '#ef4444' : alert.level === 'MEDIUM' ? '#f59e0b' : '#0284c7' }}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🦠</span>
                  <div>
                    <div className="font-bold text-foreground">{alert.disease}</div>
                    <div className="text-sm text-muted-foreground">📍 {alert.location}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`badge border ${alert.level === 'HIGH' ? 'bg-red-500/15 text-red-600 border-red-500/30' : alert.level === 'MEDIUM' ? 'bg-yellow-500/15 text-yellow-600 border-yellow-500/30' : 'bg-blue-500/15 text-blue-600 border-blue-500/30'}`}>
                    {alert.level}
                  </span>
                  <span className="badge bg-emerald-500/15 text-emerald-600 border border-emerald-500/30">{alert.status}</span>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <div className="text-xs text-muted-foreground">Confirmed Cases</div>
                  <div className="stat-number text-lg font-bold text-foreground">{alert.cases}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Deaths</div>
                  <div className="stat-number text-lg font-bold text-red-500">{alert.deaths}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">First Reported</div>
                  <div className="font-mono text-sm text-foreground">{alert.date}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )
    }

    // Default: placeholder for other sections
    return (
      <div className="flex flex-col items-center justify-center h-64 glass-card">
        <div className="text-4xl mb-4">{NAV_ITEMS.find((n) => n.id === activeSection)?.icon}</div>
        <div className="font-bold text-foreground mb-2">{NAV_ITEMS.find((n) => n.id === activeSection)?.label}</div>
        <div className="text-muted-foreground text-sm">Module coming soon</div>
      </div>
    )
  }

  return (
    <DashboardLayout
      navigate={navigate}
      darkMode={darkMode}
      setDarkMode={setDarkMode}
      title="Ministry of Health"
      subtitle="NATIONAL OVERSIGHT"
      accentColor="#7c3aed"
      logoText="MOH"
      navItems={NAV_ITEMS}
      activeSection={activeSection}
      setActiveSection={setActiveSection}
    >
      {renderContent()}
    </DashboardLayout>
  )
}
