import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Mail, Phone, AlertCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { ActionButton } from './ActionButton';

interface EnquiryFormProps {
  defaultService?: string;
  defaultLocation?: string;
  compact?: boolean;
  theme?: 'dark' | 'light';
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  consent?: string;
}

const SERVICE_OPTIONS = [
  'Home Loan',
  'First Home Buyer Loan',
  'Home Loan Refinancing',
  'Investment Property Loan',
  'Business Loan',
  'Commercial Loan',
  'Vehicle & Equipment Finance',
  'Personal Loan',
  'Specialist Finance Enquiry (NDIS / SMSF / Expat)',
];

export function EnquiryForm({
  defaultService = 'Home Loan',
  defaultLocation = '',
  compact = false,
  theme = 'dark',
}: EnquiryFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(defaultService);
  const [location, setLocation] = useState(defaultLocation);
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const isDark = theme === 'dark';

  const inputClass = `w-full rounded-lg border px-4 py-3 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-gold ${
    isDark
      ? 'border-white/15 bg-obsidian/80 text-white placeholder:text-neutral-500'
      : 'border-neutral-900/15 bg-white text-obsidian placeholder:text-neutral-400'
  }`;

  const labelClass = `block text-xs font-medium uppercase tracking-wider mb-1.5 ${
    isDark ? 'text-neutral-300' : 'text-neutral-700'
  }`;

  function validate(): FormErrors {
    const nextErrors: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const cleanPhone = phone.replace(/[\s()-]/g, '');
    if (!cleanPhone || !/^\+?\d{8,15}$/.test(cleanPhone)) {
      nextErrors.phone = 'Please enter a valid telephone number (8–15 digits).';
    }
    if (!service) {
      nextErrors.service = 'Please select a loan or finance category.';
    }
    if (!consent) {
      nextErrors.consent = 'Please confirm you have read the Privacy Policy and Disclaimer.';
    }
    return nextErrors;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;
    setSubmitted(true);
  }

  const mailtoBody = encodeURIComponent(
    `Enquiry from Hardee Mortgage Solutions Website\n\n` +
      `Name: ${name}\n` +
      `Phone: ${phone}\n` +
      `Email: ${email}\n` +
      `Service: ${service}\n` +
      (location ? `Suburb / Location: ${location}\n` : '') +
      `Message: ${message || 'Requesting a finance consultation.'}`
  );
  const mailtoSubject = encodeURIComponent(`Finance Enquiry: ${service} — ${name}`);
  const mailtoHref = `mailto:${BUSINESS_INFO.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

  if (submitted) {
    return (
      <div
        className={`rounded-xl border p-6 sm:p-8 ${
          isDark ? 'border-gold/40 bg-graphite-900/95 text-white' : 'border-obsidian/20 bg-white text-obsidian'
        }`}
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-3 mb-4">
          <CheckCircle2 className="w-6 h-6 text-gold shrink-0 mt-0.5" />
          <div>
            <h3 className="text-lg font-semibold">Enquiry Validated & Ready to Send</h3>
            <p className={`text-sm mt-1 ${isDark ? 'text-neutral-300' : 'text-neutral-600'}`}>
              Thank you, {name}. Your enquiry summary for <strong className="text-gold">{service}</strong> has been prepared.
            </p>
          </div>
        </div>

        <div
          className={`rounded-lg border p-4 text-xs leading-relaxed mb-5 ${
            isDark
              ? 'border-amber-400/25 bg-amber-500/10 text-amber-100'
              : 'border-amber-600/25 bg-amber-50 text-amber-950'
          }`}
        >
          <p className="font-semibold flex items-center gap-1.5 mb-1">
            <AlertCircle className="w-4 h-4 shrink-0" />
            Backend / CRM Integration Notice
          </p>
          <p>
            This static front-end build validates your form locally and does not yet transmit data to a live server or
            CRM database. Connect your preferred form endpoint (e.g., server API, CRM webhook or WordPress/SMTP handler)
            for automated submission, or send directly right now using the verified options below:
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <ActionButton href={mailtoHref} variant="gold" size="sm">
            Send via Email ({BUSINESS_INFO.email})
          </ActionButton>
          <ActionButton href={BUSINESS_INFO.phoneHref} variant="ghost" size="sm">
            Call {BUSINESS_INFO.phoneDisplay}
          </ActionButton>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className={`text-xs underline underline-offset-4 px-2 py-1 ${
              isDark ? 'text-neutral-400 hover:text-white' : 'text-neutral-600 hover:text-obsidian'
            }`}
          >
            Edit enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className={`grid gap-4 ${compact ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'}`}>
        <div>
          <label htmlFor="enquiry-name" className={labelClass}>
            Full Name *
          </label>
          <input
            id="enquiry-name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className={inputClass}
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="enquiry-phone" className={labelClass}>
            Phone Number *
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+61 4XX XXX XXX"
            className={inputClass}
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone && <p className="mt-1 text-xs text-red-400">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="enquiry-email" className={labelClass}>
            Email Address *
          </label>
          <input
            id="enquiry-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={inputClass}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="enquiry-service" className={labelClass}>
            Finance Requirement *
          </label>
          <select
            id="enquiry-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className={inputClass}
            aria-invalid={Boolean(errors.service)}
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-obsidian text-white">
                {opt}
              </option>
            ))}
          </select>
          {errors.service && <p className="mt-1 text-xs text-red-400">{errors.service}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="enquiry-location" className={labelClass}>
          Suburb / State (Optional)
        </label>
        <input
          id="enquiry-location"
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="e.g. Denham Court, Liverpool, Campbelltown or Sydney NSW"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="enquiry-message" className={labelClass}>
          Loan Goals & Notes (Optional)
        </label>
        <textarea
          id="enquiry-message"
          rows={compact ? 3 : 4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us briefly about what you are looking to purchase, refinance or finance..."
          className={inputClass}
        />
      </div>

      <div>
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-white/25 bg-obsidian text-gold focus:ring-gold"
          />
          <span className={`text-xs leading-relaxed ${isDark ? 'text-neutral-400' : 'text-neutral-600'}`}>
            I agree to Hardee Mortgage Solutions contacting me regarding this enquiry and acknowledge the{' '}
            <Link to="/privacy-policy/" className="text-gold underline underline-offset-2 hover:text-gold-bright">
              Privacy Policy
            </Link>{' '}
            and{' '}
            <Link to="/disclaimer/" className="text-gold underline underline-offset-2 hover:text-gold-bright">
              Disclaimer
            </Link>
            . No lock-in contracts or obligations apply.
          </span>
        </label>
        {errors.consent && <p className="mt-1 text-xs text-red-400">{errors.consent}</p>}
      </div>

      <div className="pt-2 flex flex-wrap items-center gap-4">
        <ActionButton type="submit" variant="gold" size="md">
          Request a Finance Consultation
        </ActionButton>
        <div className={`flex flex-wrap items-center gap-4 text-xs ${isDark ? 'text-neutral-400' : 'text-neutral-600'}`}>
          <a href={BUSINESS_INFO.phoneHref} className="inline-flex items-center gap-1.5 hover:text-gold transition-colors">
            <Phone className="w-3.5 h-3.5 text-gold" />
            {BUSINESS_INFO.phoneDisplay}
          </a>
          <a href={BUSINESS_INFO.emailHref} className="inline-flex items-center gap-1.5 hover:text-gold transition-colors">
            <Mail className="w-3.5 h-3.5 text-gold" />
            {BUSINESS_INFO.email}
          </a>
        </div>
      </div>
    </form>
  );
}
