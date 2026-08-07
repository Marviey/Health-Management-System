import { useState } from 'react'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import HospitalRegistration from './pages/HospitalRegistration'
import MinistryDashboard from './pages/MinistryDashboard'
import HospitalDashboard from './pages/HospitalDashboard'
import PatientPortal from './pages/PatientPortal'

export type Page =
  | 'landing'
  | 'login'
  | 'register'
  | 'ministry'
  | 'hospital-alpha'
  | 'hospital-beta'
  | 'patient'

export default function App() {
  const [page, setPage] = useState<Page>('landing')
  const [darkMode, setDarkMode] = useState(false)

  const navigate = (p: Page) => {
    setPage(p)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-background text-foreground">
        {page === 'landing' && (
          <LandingPage navigate={navigate} darkMode={darkMode} setDarkMode={setDarkMode} />
        )}
        {page === 'login' && <LoginPage navigate={navigate} />}
        {page === 'register' && <HospitalRegistration navigate={navigate} />}
        {page === 'ministry' && (
          <MinistryDashboard navigate={navigate} darkMode={darkMode} setDarkMode={setDarkMode} />
        )}
        {page === 'hospital-alpha' && (
          <HospitalDashboard
            navigate={navigate}
            hospital="Alpha"
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />
        )}
        {page === 'hospital-beta' && (
          <HospitalDashboard
            navigate={navigate}
            hospital="Beta"
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />
        )}
        {page === 'patient' && (
          <PatientPortal navigate={navigate} darkMode={darkMode} setDarkMode={setDarkMode} />
        )}
      </div>
    </div>
  )
}
