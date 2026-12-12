import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildInquiry, buildMailto, CONTACT_EMAIL } from '../src/inquiry';

test('portrait inquiry keeps prices, style, notes, and separate physical print quotation', () => {
  const request = buildInquiry('portrait', { pets: '2 pets ($120)', style: 'Artistic', print: 'yes', notes: '  A gift for Ana & Mei.  ' });
  assert.match(request.subject, /digital pet portrait/i);
  assert.match(request.body, /Number of pets: 2 pets \(\$120\)/);
  assert.match(request.body, /Style: Artistic/);
  assert.match(request.body, /Physical print: Please quote separately/);
  assert.match(request.body, /Notes: A gift for Ana & Mei\./);
});

test('window art draft sends only window details even after switching products', () => {
  const request = buildInquiry('window-art', { size: 'Large (25 cm, $75)', color: 'Blue', pets: '3 pets', print: 'yes' });
  assert.match(request.body, /Size: Large \(25 cm, \$75\)/);
  assert.match(request.body, /Color: Blue/);
  assert.doesNotMatch(request.body, /3 pets|Physical print/);
});

test('business draft carries the inquiry fields without requiring optional budget or timeline', () => {
  const request = buildInquiry('business', { businessName: 'Example Café', businessType: 'Coffee shop', location: 'Seattle', quantity: '6', idea: 'Window display', budget: '   ' });
  for (const value of ['Example Café', 'Coffee shop', 'Seattle', '6', 'Window display']) assert(request.body.includes(value));
  assert.doesNotMatch(request.body, /Budget range|Target date/);
});

test('email is encoded as a native draft and text cannot add mailto headers', () => {
  const link = buildMailto('Inquiry & quote', 'Hi Yuqi,\nA & B are interested?\nBcc: example@invalid.test');
  const url = new URL(link);
  assert.equal(url.protocol, 'mailto:');
  assert.equal(url.pathname, CONTACT_EMAIL);
  assert.equal(url.searchParams.get('subject'), 'Inquiry & quote');
  assert.equal(url.searchParams.get('body'), 'Hi Yuqi,\r\nA & B are interested?\r\nBcc: example@invalid.test');
  assert.equal(url.searchParams.has('bcc'), false);
});

test('custom illustration includes project details and excludes pet portrait fields', () => {
  const request = buildInquiry('custom-illustration', { idea: 'Illustrated pears', usage: 'Seasonal menu', timing: 'March', pets: '2 pets' });
  assert.equal(request.subject, 'Inquiry: Custom illustration');
  assert.match(request.body, /Project idea: Illustrated pears/);
  assert.match(request.body, /How the artwork will be used: Seasonal menu/);
  assert.match(request.body, /Target date: March/);
  assert.doesNotMatch(request.body, /Number of pets|2 pets|pet portrait/i);
});

test('general contact has its own neutral subject and exact customer message', () => {
  const request = buildInquiry('general', { idea: 'Do you ship to Canada?', size: 'Large' });
  assert.equal(request.subject, 'Inquiry: General');
  assert.equal(request.body, 'Hi Yuqi,\n\nDo you ship to Canada?\n\nThank you!');
});
