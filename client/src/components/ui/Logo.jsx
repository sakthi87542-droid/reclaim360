import { ShieldCheck } from 'lucide-react';

export function Logo({ light = false, size = 'md' }) {
  const iconSize = size === 'sm' ? 'h-8 w-8' : 'h-9 w-9';
  const textSize = size === 'sm' ? 'text-base' : 'text-lg';
  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div
        className={`${iconSize} flex items-center justify-center rounded-lg border border-[#3A3A3A] bg-[#202124] text-white shadow-sm`}
      >
        <ShieldCheck className="h-4 w-4 text-white" strokeWidth={1.75} />
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`${textSize} font-semibold tracking-[0.06em] uppercase ${
            light ? 'text-white' : 'text-neutral-900 dark:text-white'
          }`}
        >
          ReClaim <span className="font-light text-[#A6A6A6]">360</span>
        </span>
      </div>
    </div>
  );
}
