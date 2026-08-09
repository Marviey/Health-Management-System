const FOOTER_COLUMNS = [
  {
    title: "Platform",
    links: ["Features", "How It Works", "Security", "API Docs"],
  },
  {
    title: "Organizations",
    links: [
      "Register Hospital",
      "Ministry Login",
      "HMO Partners",
      "NGO Access",
    ],
  },
  {
    title: "Support",
    links: ["Help Center", "Contact Support", "Training", "Status Page"],
  },
]

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center text-white font-bold text-xs">
                UHM
              </div>
              <span className="font-bold text-foreground">
                UHM-EMR Platform
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Nigeria's national health information exchange, connecting
              hospitals for better patient outcomes.
            </p>
          </div>
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <div className="font-bold text-sm text-foreground mb-4">
                {col.title}
              </div>
              <div className="space-y-2">
                {col.links.map((l) => (
                  <div
                    key={l}
                    className="text-sm text-muted-foreground hover:text-primary cursor-pointer transition-colors"
                  >
                    {l}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="border-t border-border pt-6 flex flex-wrap justify-between items-center gap-4 text-xs text-muted-foreground">
          <span>
            © 2025 UHM-EMR Platform. Federal Ministry of Health, Nigeria. All
            rights reserved.
          </span>
          <div className="flex gap-4">
            <span className="hover:text-primary cursor-pointer transition-colors">
              Privacy Policy
            </span>
            <span className="hover:text-primary cursor-pointer transition-colors">
              Terms of Service
            </span>
            <span className="hover:text-primary cursor-pointer transition-colors">
              NDPA Compliance
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
