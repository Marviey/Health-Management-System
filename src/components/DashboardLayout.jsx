import { useState } from "react"

export default function DashboardLayout({
  navigate,
  darkMode,
  setDarkMode,
  title,
  subtitle,
  accentColor,
  navItems,
  activeSection,
  setActiveSection,
  children,
  topActions,
  logoText = "UHM",
}) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [notifOpen, setNotifOpen] = useState(false)

  const NOTIFICATIONS = [
    {
      text: "New hospital registration: National Eye Centre",
      time: "5m ago",
      icon: "🏥",
    },
    {
      text: "Emergency alert: Meningitis outbreak — Kano State",
      time: "18m ago",
      icon: "🚨",
    },
    { text: "Hospital Beta approved successfully", time: "1h ago", icon: "✅" },
    { text: "System backup completed — 2.4 GB", time: "3h ago", icon: "💾" },
  ]

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <aside
        className="flex flex-col transition-all duration-300 shrink-0 border-r border-border"
        style={{
          width: sidebarOpen ? "260px" : "64px",
          background: "var(--card)",
          backdropFilter: "blur(20px)",
        }}
      >
        {/* Logo */}
        <div className="h-16 flex items-center px-4 border-b border-border shrink-0">
          <div className="flex items-center gap-3 overflow-hidden">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-xs shrink-0"
              style={{ background: accentColor }}
            >
              {logoText}
            </div>
            {sidebarOpen && (
              <div className="overflow-hidden">
                <div className="font-bold text-sm text-foreground truncate">
                  {title}
                </div>
                <div className="text-[10px] text-muted-foreground font-mono truncate">
                  {subtitle}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`sidebar-item w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all ${activeSection === item.id ? "active text-primary font-semibold" : "text-muted-foreground"}`}
            >
              <span className="text-base shrink-0">{item.icon}</span>
              {sidebarOpen && (
                <span className="flex-1 text-left truncate">{item.label}</span>
              )}
              {sidebarOpen && item.badge && (
                <span
                  className="badge text-white text-[10px] px-1.5 py-0.5"
                  style={{ background: accentColor }}
                >
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Bottom */}
        <div className="p-3 border-t border-border space-y-2">
          <button
            onClick={() => navigate("landing")}
            className="sidebar-item w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-muted-foreground"
          >
            <span className="text-base shrink-0">🏠</span>
            {sidebarOpen && <span>Back to Home</span>}
          </button>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="sidebar-item w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-muted-foreground"
          >
            <span className="text-base shrink-0">
              {sidebarOpen ? "◀" : "▶"}
            </span>
            {sidebarOpen && <span>Collapse</span>}
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header
          className="h-16 flex items-center justify-between px-6 border-b border-border shrink-0"
          style={{ background: "var(--card)", backdropFilter: "blur(20px)" }}
        >
          <div className="flex items-center gap-3">
            <h1 className="font-bold text-foreground">
              {navItems.find((n) => n.id === activeSection)?.label ??
                "Dashboard"}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            {topActions}

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className="relative w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-all"
              >
                🔔
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500" />
              </button>
              {notifOpen && (
                <div className="absolute right-0 top-12 w-80 glass-card shadow-2xl z-50 overflow-hidden">
                  <div className="px-4 py-3 border-b border-border">
                    <div className="font-bold text-sm text-foreground">
                      Notifications
                    </div>
                  </div>
                  {NOTIFICATIONS.map((n, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 px-4 py-3 border-b border-border last:border-0 hover:bg-muted transition-colors cursor-pointer"
                    >
                      <span className="text-lg">{n.icon}</span>
                      <div>
                        <div className="text-xs text-foreground leading-relaxed">
                          {n.text}
                        </div>
                        <div className="text-[10px] text-muted-foreground mt-0.5">
                          {n.time}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Dark mode */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-all"
            >
              {darkMode ? "☀️" : "🌙"}
            </button>

            {/* Profile */}
            <div className="flex items-center gap-2 pl-3 border-l border-border">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                style={{ background: accentColor }}
              >
                AD
              </div>
              {/* TODO: profile name */}
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  )
}
