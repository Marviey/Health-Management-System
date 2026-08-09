import Badge from "../ui/Badge"

const INVENTORY_ALERTS = [
  {
    drug: "Artesunate 200mg Inj.",
    batch: "BAT-2024-0812",
    stock: 8,
    min: 50,
    expiry: "2025-10-01",
    status: "Critical",
  },
  {
    drug: "Amoxicillin 500mg Cap.",
    batch: "BAT-2024-0756",
    stock: 24,
    min: 100,
    expiry: "2025-08-15",
    status: "Low",
  },
  {
    drug: "IV Fluid NS 0.9%",
    batch: "BAT-2025-0121",
    stock: 45,
    min: 120,
    expiry: "2026-03-20",
    status: "Low",
  },
  {
    drug: "Metronidazole 500mg",
    batch: "BAT-2024-0901",
    stock: 112,
    min: 100,
    expiry: "2025-09-30",
    status: "Expiring",
  },
]

const STATUS_COLORS = { Critical: "red", Low: "yellow", Expiring: "orange" }

export default function InventorySection() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-lg text-foreground">
          Drug Inventory Alerts
        </h3>
        <button className="px-4 py-2 rounded-xl gradient-primary text-white text-sm font-semibold">
          + Create Purchase Order
        </button>
      </div>

      {INVENTORY_ALERTS.map((item) => (
        <div
          key={item.drug}
          className="glass-card p-5 flex items-center justify-between gap-4"
        >
          <div className="flex items-center gap-4">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
              style={{
                background:
                  item.status === "Critical"
                    ? "#ef444420"
                    : item.status === "Low"
                      ? "#f59e0b20"
                      : "#f9730020",
              }}
            >
              💊
            </div>
            <div>
              <div className="font-semibold text-foreground">{item.drug}</div>
              <div className="text-xs text-muted-foreground font-mono">
                Batch: {item.batch} · Expires: {item.expiry}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-center">
              <div
                className="stat-number text-2xl font-bold"
                style={{
                  color: item.status === "Critical" ? "#ef4444" : "#f59e0b",
                }}
              >
                {item.stock}
              </div>
              <div className="text-xs text-muted-foreground">Current stock</div>
            </div>
            <div className="text-center">
              <div className="stat-number text-lg font-bold text-muted-foreground">
                {item.min}
              </div>
              <div className="text-xs text-muted-foreground">Min required</div>
            </div>
            <div className="w-24">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-muted-foreground">Level</span>
                <span className="font-mono">
                  {Math.round((item.stock / item.min) * 100)}%
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${Math.min(100, Math.round((item.stock / item.min) * 100))}%`,
                    background:
                      item.status === "Critical" ? "#ef4444" : "#f59e0b",
                  }}
                />
              </div>
            </div>
            <Badge color={STATUS_COLORS[item.status]}>{item.status}</Badge>
            <button className="px-3 py-1.5 text-xs rounded-lg bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-all font-semibold">
              Order Stock
            </button>
          </div>
        </div>
      ))}

      <div className="glass-card p-5">
        <div className="font-bold text-foreground mb-4">Quick Stock Search</div>
        <input
          placeholder="Search drug name, batch number, or barcode..."
          className="w-full px-4 py-3 rounded-xl border border-border bg-muted text-foreground text-sm focus:outline-none focus:border-primary transition-colors"
        />
      </div>
    </div>
  )
}
