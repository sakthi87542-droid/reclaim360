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
  open: 'bg-[#202124] text-[#D9D9D9] border-[#3A3A3A]',
  matched: 'bg-[#292929] text-white border-[#707070]',
  claim_submitted: 'bg-[#202124] text-[#D9D9D9] border-[#525252]',
  reported: 'bg-[#202124] text-[#A6A6A6] border-[#3A3A3A]',
  in_custody: 'bg-[#292929] text-[#FFFFFF] border-[#525252]',
  in_transit: 'bg-[#202124] text-[#D9D9D9] border-[#707070]',
  claim_pending: 'bg-[#202124] text-[#D9D9D9] border-[#707070]',
  approved_for_pickup: 'bg-white text-[#0B0B0D] border-white',
  recovered: 'bg-white text-[#0B0B0D] border-white',
  completed: 'bg-white text-[#0B0B0D] border-white',
  approved: 'bg-white text-[#0B0B0D] border-white',
  received: 'bg-white text-[#0B0B0D] border-white',
  pending: 'bg-[#202124] text-[#D9D9D9] border-[#525252]',
  under_review: 'bg-[#292929] text-[#D9D9D9] border-[#707070]',
  additional_info_required: 'bg-[#202124] text-[#D9D9D9] border-[#707070]',
  rejected: 'bg-[#0B0B0D] text-[#A6A6A6] border-[#3A3A3A]',
  cancelled: 'bg-[#0B0B0D] text-[#707070] border-[#3A3A3A]',
  requested: 'bg-[#202124] text-[#D9D9D9] border-[#3A3A3A]',
  active: 'bg-white text-[#0B0B0D] border-white',
  suspended: 'bg-[#0B0B0D] text-[#A6A6A6] border-[#3A3A3A]',
  low: 'bg-[#202124] text-[#D9D9D9] border-[#3A3A3A]',
  medium: 'bg-[#292929] text-white border-[#707070]',
  high: 'bg-[#0B0B0D] text-white border-[#A6A6A6]',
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
