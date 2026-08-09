export default function PlaceholderSection({ navItems, activeSection }) {
  const item = navItems.find((n) => n.id === activeSection)
  return (
    <div className="flex flex-col items-center justify-center h-64 glass-card">
      <div className="text-4xl mb-4">{item?.icon}</div>
      <div className="font-bold text-foreground mb-2">{item?.label}</div>
      <div className="text-muted-foreground text-sm">
        Module ready for implementation
      </div>
    </div>
  )
}
