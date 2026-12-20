import { useState } from 'react';
import { projectTypes, validateEnquiry } from '../enquiry';
import { track } from '../analytics';
import { projectChat } from '../whatsapp';
import { serviceIcons } from '../services';
import { Blocks, CircleHelp, Monitor, PanelsTopLeft, Smartphone } from 'lucide-react';
import Dropdown from './Dropdown';
import { Arrow } from './Arrow';
import TextDecode from './TextDecode';
import BrandLoader from './BrandLoader';
import './Contact.css';

const preview = import.meta.env.MODE === 'share';
const options = Object.entries(projectTypes).map(([value, label]) => ({ value, label }));
const icons = {
  ...serviceIcons, software: Monitor, mobile: Smartphone, 'product-design': PanelsTopLeft,
  integrations: Blocks, other: CircleHelp,
};

const links = [
  ['Email', 'mailto:contact@vebgenix.com', 'contact@vebgenix.com'],
  ['Phone', 'tel:+918217315239', '+91 821 731 5239'],
];

export default function Contact({ service, onChoose, brief, setBrief }) {
  const [status, setStatus] = useState('idle');
  const [errors, setErrors] = useState({});
  const sending = status === 'sending';
  const whatsapp = projectChat(service);

  function validateField(e) {
    const { name, form } = e.target;
    const values = Object.fromEntries(new FormData(form));
    setErrors((previous) => ({ ...previous, [name]: validateEnquiry(values)[name] }));
  }

  function field(name) {
    return {
      name,
      onBlur: validateField,
      onInput: errors[name] ? validateField : undefined,
      'aria-invalid': Boolean(errors[name]),
      'aria-describedby': errors[name] ? 'error-' + name : undefined,
    };
  }
  const error = (name) =>
    errors[name] && (
      <span id={'error-' + name} className="error-note">
        {errors[name]}
      </span>
    );

  async function submit(e) {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const invalid = validateEnquiry(values);
    setErrors(invalid);
    const first = Object.keys(invalid)[0];
    if (first) {
      const input = first === 'type' ? form.querySelector('[role="combobox"]') : form.elements.namedItem(first);
      input.focus({ preventScroll: true });
      requestAnimationFrame(() => {
        input.labels[0]?.scrollIntoView({ block: 'start', behavior: 'instant' });
      });
      return;
    }
    if (preview) {
      const subject = projectTypes[values.type] || 'Project enquiry';
      const body = [values.details, '', values.name, values.email, values.company].join('\n');
      window.location.href = 'mailto:contact@vebgenix.com?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);
      return;
    }
    setStatus('sending');
    try {
      const origin = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
      const response = await fetch(origin + '/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
        signal: AbortSignal.timeout(25000),
      });
      if (!response.ok || (await response.json()).success !== true) throw new Error();
      track('generate_lead', { method: 'enquiry_form' });
      setStatus('sent');
      form.reset();
      setBrief('');
      onChoose('');
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id="contact" className="section-container contact-grid">
      <div className="contact-copy">
        <span className="label-text">Contact Vebgenix</span>
        <TextDecode text={'Tell us about\nyour project.'} />
        <p className="section-subheading">
          Planning a new brand, website or campaign? Tell us who you want to reach and what you
          want to achieve. We’ll follow up by email.
        </p>
        {links.map(([name, href, value]) => (
          <a key={name} href={href}>
            <small>{name}</small>
            {value}
            <Arrow diagonal />
          </a>
        ))}
        <a href={whatsapp} target="_blank" rel="noopener noreferrer">
          <small>WhatsApp</small>
          24/7 support
          <Arrow diagonal />
        </a>
      </div>
      <form
        onSubmit={submit}
        className="enquiry reveal"
        noValidate
        aria-busy={sending}
        onChange={() => {
          if (status !== 'idle' && !sending) setStatus('idle');
        }}
      >
        <fieldset disabled={sending}>
          <legend>Project enquiry</legend>
          <div className="field-pair">
            <label>
              Name *
              <input
                {...field('name')}
                required
                autoComplete="name"
                maxLength="100"
                placeholder="Full name"
              />
              {error('name')}
            </label>
            <label>
              Email *
              <input
                {...field('email')}
                type="email"
                required
                autoComplete="email"
                maxLength="254"
                placeholder="you@company.com"
              />
              {error('email')}
            </label>
          </div>
          <label>
            Company
            <input
              {...field('company')}
              autoComplete="organization"
              maxLength="120"
              placeholder="Company or organisation"
            />
            {error('company')}
          </label>
          <Dropdown
            label="Service"
            name="type"
            value={service}
            onChange={(type) => {
              onChoose(type);
              setErrors((previous) => ({ ...previous, type: undefined }));
            }}
            options={options}
            icons={icons}
            placeholder="Select a service"
            error={errors.type}
            disabled={sending}
          />
          <label>
            Project details *
            <textarea
              {...field('details')}
              required
              rows="4"
              maxLength="4000"
              value={brief}
              onChange={(e) => setBrief(e.target.value)}
              placeholder="What are you planning? Include any useful links or dates."
            />
            {error('details')}
          </label>
          {preview && (
            <p>
              Send your enquiry from your email app or{' '}
              <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                chat on WhatsApp
              </a>.
            </p>
          )}
          <p className="enquiry-privacy" id="enquiry-privacy">
            We use your details to respond to your enquiry. Please leave out passwords and student records.{' '}
            <a href="/privacy-policy/" target="_blank" rel="noopener noreferrer" aria-label="Privacy Policy (opens in a new tab)">
              Privacy Policy <span aria-hidden="true">↗</span>
            </a>
          </p>
          <button className="action-solid" type="submit" aria-describedby="enquiry-privacy">
            {preview ? 'Open email draft' : sending ? 'Sending…' : 'Send enquiry'}
            {sending ? <BrandLoader /> : <Arrow diagonal />}
          </button>
        </fieldset>
        <div role="status">
          {status === 'sent' && !brief && !service && (
            <p>Thanks, your enquiry has been sent to Vebgenix.</p>
          )}
          {status === 'error' && (
            <p className="error-note">
              We couldn’t confirm delivery. Please try again or{' '}
              <a href="mailto:contact@vebgenix.com">email us directly</a>.
            </p>
          )}
        </div>
      </form>
    </section>
  );
}
