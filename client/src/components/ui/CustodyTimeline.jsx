import {
  CheckCircle2,
  MapPin,
  Shield,
  UserCheck,
  Building2,
  Clock,
  Lock,
} from 'lucide-react';
import { formatDateTime } from '../../lib/constants';

export function CustodyTimeline({ events = [] }) {
  if (!events.length) {
    return (
      <div className="rounded-xl border border-dashed border-[#414141] bg-[#242424] p-8 text-center text-sm text-[#A6A6A6]">
        No chain-of-custody events recorded yet.
      </div>
    );
  }

  return (
    <div className="relative space-y-5 pl-6 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-[#E52B0A] before:via-[#B9230B] before:to-[#414141]">
      {events.map((ev, idx) => {
        const isLast = idx === events.length - 1;
        const isRecovered = ev.eventType === 'recovery_completed' || ev.eventType === 'handed_over';
        return (
          <div key={ev._id || ev.eventId} className="relative">
            <span
              className={`absolute -left-6 top-1 flex h-6 w-6 items-center justify-center rounded-full border shadow-sm ${
                isRecovered
                  ? 'border-[#F2F0EB] bg-[#F2F0EB] text-[#080808]'
                  : isLast
                  ? 'border-[#E52B0A] bg-[#E52B0A] text-white shadow-glow'
                  : 'border-[#E52B0A]/60 bg-[#080808] text-[#E52B0A]'
              }`}
            >
              {isRecovered ? <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2} /> : <Shield className="h-3 w-3" strokeWidth={2} />}
            </span>

            <div className="rounded-xl border border-[#414141] bg-[#242424] p-4 transition-colors duration-300 hover:border-[#E52B0A]/60">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-display text-sm font-semibold tracking-wide text-[#F2F0EB]">{ev.eventTitle}</h4>
                <span className="inline-flex items-center gap-1 rounded-full border border-[#E52B0A]/40 bg-[#E52B0A]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#FF785A]">
                  <Lock className="h-3 w-3" />
                  {ev.confirmationStatus === 'verified' ? 'Verified' : 'Confirmed'}
                </span>
              </div>

              <p className="mt-1.5 text-xs text-[#F2F0EB]/85">{ev.transferReason}</p>

              <div className="mt-3 grid grid-cols-1 gap-2 text-xs text-[#A6A6A6] sm:grid-cols-2 lg:grid-cols-3">
                <span className="inline-flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5 text-[#E52B0A]" />
                  {ev.institutionName}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#E52B0A]" />
                  {ev.transferLocation}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#707070]" />
                  {formatDateTime(ev.serverTimestamp || ev.createdAt)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <UserCheck className="h-3.5 w-3.5 text-[#A6A6A6]" />
                  Staff: {ev.responsibleStaffName}
                </span>
                <span className="text-[11px] font-mono text-[#707070] sm:col-span-2 truncate">
                  ID: {ev.eventId} · Hash: {(ev.recordHash || '').slice(0, 14)}…
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
