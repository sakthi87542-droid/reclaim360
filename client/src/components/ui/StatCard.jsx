export function StatCard({ title, value, subtitle, icon: Icon }) {
  return (
    <div className="panel-card relative overflow-hidden p-6 transition-all duration-300 hover:border-[#E52B0A]/70 hover:shadow-soft">
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#E52B0A] via-[#B9230B] to-transparent opacity-80" />
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A6A6A6]">
            {title}
          </p>
          <p className="mt-3 font-display text-3xl font-bold tracking-tight text-neutral-900 dark:text-[#F2F0EB]">
            {value}
          </p>
          {subtitle && (
            <p className="mt-1.5 text-xs text-[#707070]">{subtitle}</p>
          )}
        </div>
        {Icon && (
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E52B0A]/30 bg-[#E52B0A]/10 text-[#E52B0A]">
            <Icon className="h-4.5 w-4.5" strokeWidth={1.8} />
          </div>
        )}
      </div>
    </div>
  );
}
