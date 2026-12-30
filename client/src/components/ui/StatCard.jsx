export function StatCard({ title, value, subtitle, icon: Icon }) {
  return (
    <div className="panel-card p-6 transition-all duration-300 hover:border-[#707070] hover:shadow-soft">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A6A6A6]">
            {title}
          </p>
          <p className="mt-3 text-3xl font-light tracking-tight text-neutral-900 dark:text-white">
            {value}
          </p>
          {subtitle && (
            <p className="mt-1.5 text-xs text-[#707070]">{subtitle}</p>
          )}
        </div>
        {Icon && (
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-neutral-200 dark:border-[#3A3A3A] bg-neutral-100 dark:bg-[#202124] text-neutral-900 dark:text-[#D9D9D9]">
            <Icon className="h-4.5 w-4.5" strokeWidth={1.6} />
          </div>
        )}
      </div>
    </div>
  );
}
