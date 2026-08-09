import { useState } from "react"
import DashboardLayout from "../components/DashboardLayout"
import {
  OverviewSection,
  HospitalsSection,
  AuditSection,
  GISSection,
  AlertsSection,
  PlaceholderSection,
} from "../components/ministry"

const NAV_ITEMS = [
  { id: "overview", icon: "📊", label: "Overview" },
  { id: "hospitals", icon: "🏥", label: "Hospital Management", badge: 3 },
  { id: "analytics", icon: "📈", label: "National Analytics" },
  { id: "patients", icon: "👥", label: "Patients" },
  { id: "gis", icon: "🗺️", label: "GIS Map" },
  { id: "insurance", icon: "🛡️", label: "Insurance" },
  { id: "alerts", icon: "🚨", label: "Disease Alerts", badge: 2 },
  { id: "audit", icon: "📋", label: "Audit Trail" },
  { id: "settings", icon: "⚙️", label: "System Settings" },
]

export default function MinistryDashboard({ navigate, darkMode, setDarkMode }) {
  const [activeSection, setActiveSection] = useState("overview")

  const renderContent = () => {
    switch (activeSection) {
      case "overview":
        return <OverviewSection />
      case "hospitals":
        return <HospitalsSection />
      case "audit":
        return <AuditSection />
      case "gis":
        return <GISSection />
      case "alerts":
        return <AlertsSection />
      default:
        return (
          <PlaceholderSection
            navItems={NAV_ITEMS}
            activeSection={activeSection}
          />
        )
    }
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
