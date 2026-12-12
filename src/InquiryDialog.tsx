import { useEffect, useRef, useState, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { CONTACT_EMAIL, buildInquiry, buildMailto, type InquiryKind } from './inquiry';

const fieldClass = 'mt-1.5 w-full rounded-lg border border-ink/15 bg-white/75 px-3 py-2.5 text-base text-ink outline-offset-2 focus:outline-accent-orange md:text-sm';
const portraitExamples = [
  { name: 'Authentic', art: '/images/clean/compare-01-b.png', reference: '/images/clean/compare-01-a.png' },
  { name: 'Artistic', art: '/images/clean/compare-06-b.jpg', reference: '/images/clean/compare-06-a.png' },
];
const windowColorExamples = [
  { name: 'Red', image: '/images/clean/window-red.jpg' },
  { name: 'Blue', image: '/images/clean/window-blue.jpg' },
  { name: 'Dark Green', image: '/images/clean/window-darkgreen.jpg' },
  { name: 'Lime Green', image: '/images/clean/window-limegreen.jpg' },
];
const actionClass = 'inline-flex items-center justify-center rounded-full px-5 py-3 text-xs font-bold uppercase tracking-widest focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-accent-orange';
const Field = ({ label, children }: { label: string; children: ReactNode }) => (
  <label className="block text-sm font-medium text-ink/80">
    {label}
    {children}
  </label>
);

export function InquiryDialog({ kind, onClose }: { kind: InquiryKind; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const returnFocus = useRef<HTMLElement>(null);
  const fallback = useRef<HTMLTextAreaElement>(null);
  const emailFallback = useRef<HTMLInputElement>(null);
  const [product, setProduct] = useState<InquiryKind>(kind);
  const [fields, setFields] = useState<Record<string, string>>({});
  const [copyStatus, setCopyStatus] = useState('');
  const [showText, setShowText] = useState(false);
  const [emailCopyStatus, setEmailCopyStatus] = useState<'idle' | 'copied' | 'manual'>('idle');
  const [opening, setOpening] = useState(false);
  const business = product === 'business';
  const windowArt = product === 'window-art';
  const customIllustration = product === 'custom-illustration';
  const general = product === 'general';
  const { subject, body } = buildInquiry(product, fields);
  function close() {
    dialog.current?.close();
    returnFocus.current?.focus({ preventScroll: true });
    onClose();
  }
  const text = `To: ${CONTACT_EMAIL}\nSubject: ${subject}\n\n${body}`;

  useEffect(() => {
    const node = dialog.current;
    if (document.activeElement instanceof HTMLElement) returnFocus.current = document.activeElement;
    if (!node?.open) node?.showModal();
    return () => { if (node?.open) node.close(); };
  }, []);

  const bind = (name: string) => ({
    value: fields[name] || '',
    onChange: (event: { target: { value: string } }) => {
      setFields(previous => ({ ...previous, [name]: event.target.value }));
      setCopyStatus('');
    },
  });

  async function copyInquiry() {
    setShowText(true);
    try {
      await navigator.clipboard.writeText(text);
      setCopyStatus('Copied. Paste the address, subject and message into a new email, then send it.');
    } catch {
      setCopyStatus('Automatic copy is unavailable. Select and copy the message below.');
      requestAnimationFrame(() => { fallback.current?.focus(); fallback.current?.select(); });
    }
  }

  async function copyEmailAddress() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setEmailCopyStatus('copied');
    } catch {
      setEmailCopyStatus('manual');
      requestAnimationFrame(() => {
        emailFallback.current?.focus();
        emailFallback.current?.select();
      });
    }
  }

  return (
    <dialog ref={dialog} aria-labelledby="inquiry-title"
      onCancel={event => { event.preventDefault(); close(); }}
      onClick={event => { if (event.target === event.currentTarget) close(); }}
      className="fixed inset-0 m-auto max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-xl overflow-y-auto rounded-2xl border border-ink/10 bg-[#F2EEE6] p-0 text-ink shadow-2xl backdrop:bg-black/55 backdrop:backdrop-blur-sm">
      <div className="relative space-y-5 p-5 sm:p-8">
        <button type="button" aria-label="Close inquiry" onClick={close}
          className="absolute right-3 top-3 rounded-full p-2 hover:bg-ink/5 focus-visible:outline focus-visible:outline-accent-orange"><X size={20} /></button>
        <div className="pr-9">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.3em] text-accent-orange">Yuqi’s Art · Seattle</p>
          <h2 id="inquiry-title" className="text-2xl font-bold uppercase tracking-tight sm:text-3xl">
            {general ? 'Contact Yuqi' : business ? 'Business inquiry' : customIllustration ? 'Custom illustration inquiry' : 'Request a quote'}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink/75">
            {general ? 'Write a note or copy the email address below. This site does not send messages automatically.' : 'This prepares an email, not an order. Yuqi will confirm the details and total before sending a separate invoice through a payment provider. No payment is taken on this site.'}
          </p>
        </div>

        {!general && !business && !customIllustration && (
          <Field label="Artwork">
            <select className={fieldClass} value={product} onChange={event => {
              setProduct(event.target.value as InquiryKind);
              setCopyStatus('');
              setOpening(false);
            }}>
              <option value="portrait">Digital pet portrait</option><option value="window-art">3D-printed window art</option>
            </select>
          </Field>
        )}

        {!general && <div className="grid gap-4 sm:grid-cols-2">
          {business ? <>
            <Field label="Business name"><input className={fieldClass} maxLength={90} {...bind('businessName')} /></Field>
            <Field label="Type of business"><input className={fieldClass} placeholder="Grooming salon, café, shop…" maxLength={80} {...bind('businessType')} /></Field>
            <Field label="City or venue"><input className={fieldClass} maxLength={90} {...bind('location')} /></Field>
            <Field label="Approximate quantity"><input className={fieldClass} placeholder="A single display, 10 pieces…" maxLength={60} {...bind('quantity')} /></Field>
            <Field label="Target date (optional)"><input className={fieldClass} placeholder="Date or timeframe" maxLength={65} {...bind('timing')} /></Field>
            <Field label="Budget range (optional)"><input className={fieldClass} maxLength={65} {...bind('budget')} /></Field>
          </> : customIllustration ? <>
            <Field label="How will it be used? (optional)"><input className={fieldClass} placeholder="Personal gift, menu, packaging…" maxLength={100} {...bind('usage')} /></Field>
            <Field label="Target date (optional)"><input className={fieldClass} placeholder="Date or timeframe" maxLength={65} {...bind('timing')} /></Field>
          </> : windowArt ? <>
            <Field label="Size, if known"><select className={fieldClass} {...bind('size')}>
              <option value="">Help me choose</option><option>Small (12 cm, $45)</option><option>Medium (17 cm, $60)</option><option>Large (25 cm, $75)</option><option>Ask about another size</option>
            </select></Field>
            <Field label="Color (optional)"><input className={fieldClass} placeholder="Color you have in mind" maxLength={70} {...bind('color')} /></Field>
          </> : <>
            <Field label="Number of pets"><select className={fieldClass} {...bind('pets')}>
              <option value="">Select if known</option><option>1 pet ($80)</option><option>2 pets ($120)</option><option>3 pets ($160)</option><option>Ask about another option</option>
            </select></Field>
            <fieldset className="min-w-0 space-y-2 sm:col-span-2">
              <legend className="text-sm font-medium text-ink/80">Portrait style (optional)</legend>
              <p className="text-xs text-ink/70">Compare the reference photo and finished illustration, then pick a style if you have a preference.</p>
              <div className="grid grid-cols-2 gap-2 sm:gap-3">
                {portraitExamples.map(({ name, art, reference }) => (
                  <button key={name} type="button" aria-pressed={fields.style === name}
                    onClick={() => {
                      setFields(previous => ({ ...previous, style: previous.style === name ? '' : name }));
                      setCopyStatus('');
                    }}
                    className={'min-w-0 rounded-lg border p-2 text-left focus-visible:outline focus-visible:outline-accent-orange ' +
                      (fields.style === name ? 'border-accent-orange bg-white' : 'border-ink/15 bg-white/45 hover:border-accent-orange')}>
                    <div className="grid grid-cols-2 gap-1">
                      <div><img src={reference} alt={name + ' reference photo'} className="aspect-square w-full rounded object-cover" /><span className="block pt-1 text-[10px] text-ink/70">Photo</span></div>
                      <div><img src={art} alt={name + ' finished illustration'} className="aspect-square w-full rounded object-cover" /><span className="block pt-1 text-[10px] text-ink/70">Illustration</span></div>
                    </div>
                    <span className="mt-2 block text-xs font-bold uppercase tracking-wider">{name}</span>
                  </button>
                ))}
              </div>
            </fieldset>
            <label className="flex items-center gap-2 text-sm text-ink/80 sm:col-span-2">
              <input type="checkbox" checked={fields.print === 'yes'} onChange={event => {
                setFields(previous => ({ ...previous, print: event.target.checked ? 'yes' : '' }));
                setCopyStatus('');
              }} className="h-4 w-4 accent-[#DB562E]" />
              Quote a physical print separately
            </label>
          </>}
        </div>}

        {windowArt && (
          <section aria-label="Window art material and color examples" className="space-y-3 rounded-xl border border-ink/10 bg-white/30 p-3.5">
            <div className="grid items-start gap-4 sm:grid-cols-2">
              <figure className="space-y-2">
                <video aria-label="Close-up of 3D-printed window art" controls muted playsInline preload="metadata"
                  poster="/images/window-art/material-poster.jpg"
                  className="aspect-video w-full rounded-lg bg-ink/5 object-contain">
                  <source src="/images/window-art/material-detail.mp4" type="video/mp4" />
                </video>
                <figcaption className="text-xs leading-relaxed text-ink/75">A closer look at the 3D-printed finish.</figcaption>
              </figure>
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-ink/75">Color examples</p>
                <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
                  {windowColorExamples.map(({ name, image }) => (
                    <button key={name} type="button" aria-pressed={fields.color === name}
                      onClick={() => {
                        setFields(previous => ({ ...previous, color: name }));
                        setCopyStatus('');
                      }}
                      className="min-w-0 rounded text-center text-[10px] leading-tight focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-accent-orange">
                      <img src={image} alt="" width={80} height={80}
                        className={'mb-1 aspect-square w-full rounded border-2 object-cover ' + (fields.color === name ? 'border-accent-orange' : 'border-transparent')} />
                      {name}
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-ink/70">Tap a sample or type a color above. I’ll confirm the finish and availability in your quote.</p>
              </div>
            </div>
          </section>
        )}

        <Field label={general ? 'Message' : business || customIllustration ? 'What are you planning?' : 'Anything else? (optional)'}>
          <textarea className={fieldClass} rows={3} maxLength={500}
            placeholder={general ? 'What can I help you with?' : business ? 'Tell me about your space, artwork idea, or partnership.' : customIllustration ? 'Tell me what you’d like illustrated.' : windowArt ? 'Where will it go? Include a city or postal code if you need shipping.' : 'Pet names, a favorite pose, or a gift date.'}
            {...bind(general || business || customIllustration ? 'idea' : 'notes')} />
        </Field>

        {!general && <p className="text-sm leading-relaxed text-ink/75">
          {business ? 'If you have a photo of the space or a reference, attach it before sending or in a follow-up.' : customIllustration ? 'If you have reference images, attach them in your email or send them in a follow-up.' : 'Attach one or more clear pet photos in your email app, or send them in a follow-up. This site doesn’t upload your photos.'}
        </p>}
        <div className="flex flex-wrap gap-2">
          <a href={buildMailto(subject, body)} onClick={() => setOpening(true)}
            className={actionClass + ' bg-ink text-bg hover:bg-accent-orange'}>Open email draft</a>
          <button type="button" onClick={copyInquiry} className={actionClass + ' border border-ink/25 hover:bg-white'}>Copy inquiry</button>
        </div>
        {opening && <p role="status" className="text-sm text-ink/75">Nothing has been sent by the website. Send the draft in your own email app, or use Copy inquiry if no app opens.</p>}
        <p role="status" className="text-sm text-ink/75">{copyStatus}</p>
        {showText && <Field label="Message to copy"><textarea ref={fallback} readOnly value={text} rows={5} className={fieldClass} /></Field>}
        <div className="space-y-2 border-t border-ink/10 pt-4 text-sm text-ink/75">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>Email Yuqi at <span className="break-all font-medium text-ink">{CONTACT_EMAIL}</span></span>
            <button type="button" onClick={copyEmailAddress}
              className="min-h-9 rounded-full border border-ink/20 px-3 font-medium text-ink hover:bg-white focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-accent-orange">
              Copy email address
            </button>
          </div>
          <p role="status" className="empty:hidden">
            {emailCopyStatus === 'copied' ? 'Email address copied.'
              : emailCopyStatus === 'manual' ? 'Select and copy the address below.' : ''}
          </p>
          {emailCopyStatus === 'manual' && (
            <Field label="Email address to copy">
              <input ref={emailFallback} readOnly value={CONTACT_EMAIL} className={fieldClass} />
            </Field>
          )}
        </div>
      </div>
    </dialog>
  );
}
