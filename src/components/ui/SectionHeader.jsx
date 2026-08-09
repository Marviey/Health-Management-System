export default function SectionHeader({ badge, title, subtitle }) {
  return (
    <div className="text-center mb-16">
      {badge && (
        <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
          {badge}
        </div>
      )}
      <h2 className="text-4xl font-extrabold text-foreground mb-4">{title}</h2>
      {subtitle && (
        <p className="text-muted-foreground max-w-2xl mx-auto">{subtitle}</p>
      )}
    </div>
  )
}
