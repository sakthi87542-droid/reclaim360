export const ITEM_CATEGORIES = [
  'Electronics',
  'Mobile Phones',
  'Laptops',
  'Bags',
  'Wallets',
  'Documents',
  'Jewellery',
  'Clothing',
  'Books',
  'Accessories',
  'Other',
];

export const INSTITUTION_TYPES = [
  { value: 'university', label: 'University' },
  { value: 'college', label: 'College' },
  { value: 'office', label: 'Corporate Office' },
  { value: 'transport_hub', label: 'Transport Hub' },
  { value: 'hospital', label: 'Hospital' },
  { value: 'public_venue', label: 'Public Venue' },
  { value: 'other', label: 'Other' },
];

export const STATUS_STYLES = {
  open: 'bg-[#242424] text-[#F2F0EB] border-[#414141]',
  matched: 'bg-[#E52B0A]/15 text-[#FF5733] border-[#E52B0A]/50',
  claim_submitted: 'bg-[#242424] text-[#F2F0EB] border-[#5A5A5A]',
  reported: 'bg-[#242424] text-[#A6A6A6] border-[#414141]',
  in_custody: 'bg-[#303030] text-[#F2F0EB] border-[#5A5A5A]',
  in_transit: 'bg-[#B9230B]/20 text-[#FF785A] border-[#B9230B]/50',
  claim_pending: 'bg-[#E52B0A]/15 text-[#FF785A] border-[#E52B0A]/40',
  approved_for_pickup: 'bg-[#E52B0A] text-white border-[#E52B0A]',
  recovered: 'bg-[#F2F0EB] text-[#080808] border-[#F2F0EB]',
  completed: 'bg-[#F2F0EB] text-[#080808] border-[#F2F0EB]',
  approved: 'bg-[#E52B0A] text-white border-[#E52B0A]',
  received: 'bg-[#F2F0EB] text-[#080808] border-[#F2F0EB]',
  pending: 'bg-[#242424] text-[#F2F0EB] border-[#5A5A5A]',
  under_review: 'bg-[#303030] text-[#F2F0EB] border-[#707070]',
  additional_info_required: 'bg-[#B9230B]/25 text-[#FF8C73] border-[#E52B0A]/50',
  rejected: 'bg-[#080808] text-[#A6A6A6] border-[#414141]',
  cancelled: 'bg-[#080808] text-[#707070] border-[#414141]',
  requested: 'bg-[#242424] text-[#F2F0EB] border-[#414141]',
  active: 'bg-[#F2F0EB] text-[#080808] border-[#F2F0EB]',
  suspended: 'bg-[#B9230B]/30 text-white border-[#E52B0A]',
  low: 'bg-[#242424] text-[#A6A6A6] border-[#414141]',
  medium: 'bg-[#B9230B]/20 text-[#FF8C73] border-[#B9230B]',
  high: 'bg-[#E52B0A] text-white border-[#E52B0A]',
};

export function formatLabel(str = '') {
  return str
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function formatDate(date) {
  if (!date) return '—';
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function formatDateTime(date) {
  if (!date) return '—';
  return new Date(date).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
