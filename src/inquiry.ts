export const CONTACT_EMAIL = 'luyuqi0726@gmail.com';
export type InquiryKind = 'portrait' | 'window-art' | 'business';

export function buildMailto(subject: string, body?: string) {
  const normalized = body?.replace(/\r?\n/g, '\r\n');
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}${normalized ? `&body=${encodeURIComponent(normalized)}` : ''}`;
}

export function buildInquiry(kind: InquiryKind, fields: Record<string, string>) {
  const items: [string, string][] = kind === 'business' ? [
    ['Business name', fields.businessName], ['Type of business', fields.businessType],
    ['City or venue', fields.location], ['Approximate quantity', fields.quantity],
    ['Target date', fields.timing], ['Budget range', fields.budget], ['Project idea', fields.idea],
  ] : kind === 'window-art' ? [
    ['Size', fields.size], ['Color', fields.color], ['Placement, shipping or other notes', fields.notes],
  ] : [
    ['Number of pets', fields.pets], ['Style', fields.style],
    ['Physical print', fields.print === 'yes' ? 'Please quote separately.' : ''],
    ['Notes', fields.notes],
  ];
  const label = kind === 'business' ? 'Business collaboration' : kind === 'window-art' ? '3D-printed window art' : 'Digital pet portrait';
  const details = items.filter(([, value]) => value?.trim()).map(([key, value]) => `${key}: ${value.trim()}`);
  const body = [
    'Hi Yuqi,', '',
    kind === 'business'
      ? 'I’d like to discuss a project or partnership with Yuqi’s Art.'
      : `I’d like a quote for ${kind === 'portrait' ? 'a digital pet portrait' : '3D-printed window art'}.`,
    ...(details.length ? ['', ...details] : []),
    '', 'Thank you!',
  ].join('\n');
  return { subject: `Inquiry: ${label}`, body };
}
