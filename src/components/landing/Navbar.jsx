import { useState } from "react"

const NAV_LINKS = ["Home", "About", "Features", "How It Works", "Contact"]

export default function Navbar({ darkMode, setDarkMode, navigate }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    setMenuOpen(false)
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => scrollTo("home")}
        >
          <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shadow-md">
            <span className="text-white font-bold text-sm">UHM</span>
          </div>
          <div>
            <div className="font-bold text-sm leading-tight text-foreground">
              UHM-EMR
            </div>
            <div className="text-[10px] text-muted-foreground leading-tight font-mono">
              National Health Platform
            </div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link.toLowerCase().replace(/\s+/g, "-"))}
              className="px-4 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-all"
            >
              {link}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-all"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
          <button
            onClick={() => navigate("register")}
            className="hidden md:flex px-4 py-2 rounded-lg border border-primary text-primary text-sm font-semibold hover:bg-primary hover:text-white transition-all"
          >
            Register Hospital
          </button>
          <button
            onClick={() => navigate("login")}
            className="px-4 py-2 rounded-lg gradient-primary text-white text-sm font-semibold shadow-md hover:opacity-90 transition-all"
          >
            Sign In
          </button>
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            <span className="text-xl">{menuOpen ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-border px-6 py-4 space-y-1 bg-card">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link.toLowerCase().replace(/\s+/g, "-"))}
              className="block w-full text-left px-4 py-2 rounded-lg text-sm hover:bg-muted transition-all"
            >
              {link}
            </button>
          ))}
          <button
            onClick={() => {
              navigate("register")
              setMenuOpen(false)
            }}
            className="block w-full text-left px-4 py-2 rounded-lg text-sm text-primary font-semibold hover:bg-muted transition-all"
          >
            Register Hospital
          </button>
        </div>
      )}
    </nav>
  )
}
