import { ShieldCheck } from 'lucide-react';

export function Logo({ light = false, size = 'md' }) {
  const iconSize = size === 'sm' ? 'h-8 w-8' : 'h-9 w-9';
  const textSize = size === 'sm' ? 'text-base' : 'text-lg';
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${iconSize} flex items-center justify-center rounded-lg border border-[#E52B0A]/60 bg-[#E52B0A] text-white shadow-glow`}
      >
        <ShieldCheck className="h-4.5 w-4.5 text-white" strokeWidth={2} />
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`${textSize} font-display font-bold tracking-tight uppercase ${
            light ? 'text-[#F2F0EB]' : 'text-neutral-900 dark:text-[#F2F0EB]'
          }`}
        >
          ReClaim <span className="text-[#E52B0A]">360</span>
        </span>
      </div>
    </div>
  );
}
