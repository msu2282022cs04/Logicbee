import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Info, Mail, Send } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { cn } from '../utils/cn';

export type EnquiryType =
  | 'Project Enquiry'
  | 'Startup Partnership Enquiry'
  | 'Training & Placement Enquiry'
  | 'College Partnership Enquiry'
  | 'General Enquiry';

interface EnquiryFormProps {
  defaultEnquiryType?: EnquiryType;
  defaultSubject?: string;
  compact?: boolean;
  darkSurface?: boolean;
  title?: string;
  subtitle?: string;
}

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  enquiryType: EnquiryType;
  subject: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

const ENQUIRY_TYPES: EnquiryType[] = [
  'Project Enquiry',
  'Startup Partnership Enquiry',
  'Training & Placement Enquiry',
  'College Partnership Enquiry',
  'General Enquiry',
];

export function EnquiryForm({
  defaultEnquiryType = 'Project Enquiry',
  defaultSubject = '',
  compact = false,
  darkSurface: _darkSurface = false,
  title,
  subtitle,
}: EnquiryFormProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    enquiryType: defaultEnquiryType,
    subject: defaultSubject,
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<FormValues | null>(null);
  const [submitErrorBanner, setSubmitErrorBanner] = useState<string | null>(null);

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (data.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(data.email.trim())) {
      next.email = 'Please provide a valid email address.';
    }
    const cleanedPhone = data.phone.replace(/[\s\-()]/g, '');
    if (cleanedPhone.length < 7 || !/^[+]?\d{7,16}$/.test(cleanedPhone)) {
      next.phone = 'Please enter a valid phone number (7–16 digits).';
    }
    if (data.subject.trim().length < 3) {
      next.subject = 'Please enter a brief subject for your enquiry.';
    }
    if (data.message.trim().length < 15) {
      next.message = 'Please share at least 15 characters describing your requirements.';
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitErrorBanner) setSubmitErrorBanner(null);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitErrorBanner('Please review the highlighted fields before submitting.');
      return;
    }

    setErrors({});
    setSubmitErrorBanner(null);
    setSubmittedRecord({ ...values });
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setValues({
      fullName: '',
      email: '',
      phone: '',
      companyName: '',
      enquiryType: defaultEnquiryType,
      subject: defaultSubject,
      message: '',
    });
  };

  const labelClass = 'block font-subheading text-xs font-semibold uppercase tracking-wider mb-1.5 text-[#FFD400]/90';

  const inputBaseClass =
    'w-full rounded-lg px-3.5 py-2.5 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#00D4FF]/60 bg-[#07090F] text-white placeholder:text-slate-500 border border-white/15 focus:border-[#00D4FF]';

  if (submittedRecord) {
    const mailtoHref = `mailto:${COMPANY_INFO.contact.emailPlaceholder}?subject=${encodeURIComponent(
      `[${submittedRecord.enquiryType}] ${submittedRecord.subject}`
    )}&body=${encodeURIComponent(
      `Name: ${submittedRecord.fullName}\nEmail: ${submittedRecord.email}\nPhone: ${submittedRecord.phone}\nCompany/Institution: ${submittedRecord.companyName || 'N/A'}\nEnquiry Type: ${submittedRecord.enquiryType}\n\nMessage:\n${submittedRecord.message}`
    )}`;

    return (
      <div
        className="rounded-2xl p-6 sm:p-8 lb-card text-white"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="h-6 w-6 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="font-subheading text-xl font-bold text-white">Enquiry Validated &amp; Prepared</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
              Thank you, <strong className="text-[#FFD400]">{submittedRecord.fullName}</strong>.
              Your <span className="font-semibold text-white">{submittedRecord.enquiryType}</span> passed validation.
            </p>
          </div>
        </div>

        <div className="mt-5 rounded-xl p-4 text-xs leading-relaxed flex items-start gap-2.5 border bg-[#FFD400]/10 border-[#FFD400]/30 text-amber-200">
          <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#FFD400]" aria-hidden="true" />
          <div>
            <strong>Frontend Integration Mode:</strong> No backend API or SMTP mail service is
            connected in this frontend build yet, so this submission has <strong>not</strong> been
            stored on a server or emailed automatically. Connect your backend endpoint in{' '}
            <code className="font-mono">EnquiryForm.tsx</code> or send via your email client below.
          </div>
        </div>

        <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs rounded-xl p-4 bg-white/5 border border-white/10">
          <div>
            <dt className="font-semibold text-[#00D4FF]">Email</dt>
            <dd className="mt-0.5 font-medium break-all text-slate-200">{submittedRecord.email}</dd>
          </div>
          <div>
            <dt className="font-semibold text-[#00D4FF]">Phone</dt>
            <dd className="mt-0.5 font-medium text-slate-200">{submittedRecord.phone}</dd>
          </div>
          <div>
            <dt className="font-semibold text-[#00D4FF]">Organization</dt>
            <dd className="mt-0.5 font-medium text-slate-200">{submittedRecord.companyName || 'Not specified'}</dd>
          </div>
          <div>
            <dt className="font-semibold text-[#00D4FF]">Subject</dt>
            <dd className="mt-0.5 font-medium text-slate-200">{submittedRecord.subject}</dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={mailtoHref}
            className="inline-flex items-center gap-2 rounded-lg bg-[#FFD400] px-5 py-2.5 font-subheading text-sm font-semibold text-[#05060A] hover:bg-[#F5B800] lb-btn-gold-glow transition-all"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Open in Email Client
          </a>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 font-subheading text-sm font-semibold border border-[#00D4FF]/35 text-slate-100 hover:bg-[#00D4FF]/10 hover:text-[#00D4FF] transition-colors cursor-pointer"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl p-6 sm:p-8 lb-card text-white"
    >
      {(title || subtitle) && (
        <div className="mb-6">
          {title && <h3 className="font-subheading text-xl sm:text-2xl font-bold text-white">{title}</h3>}
          {subtitle && (
            <p className="mt-1.5 text-sm text-slate-300">
              {subtitle}
            </p>
          )}
        </div>
      )}

      {submitErrorBanner && (
        <div
          role="alert"
          className="mb-5 flex items-center gap-2.5 rounded-lg bg-rose-500/15 border border-rose-500/40 px-4 py-3 text-sm text-rose-300"
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{submitErrorBanner}</span>
        </div>
      )}

      <div className={cn('grid gap-4', compact ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2')}>
        <div>
          <label htmlFor="enquiry-fullName" className={labelClass}>
            Full Name <span className="text-rose-500">*</span>
          </label>
          <input
            id="enquiry-fullName"
            type="text"
            value={values.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.fullName)}
            className={cn(inputBaseClass, errors.fullName && 'border-rose-500 focus:ring-rose-500')}
          />
          {errors.fullName && <p className="mt-1 text-xs text-rose-500">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="enquiry-email" className={labelClass}>
            Email Address <span className="text-rose-500">*</span>
          </label>
          <input
            id="enquiry-email"
            type="email"
            value={values.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            className={cn(inputBaseClass, errors.email && 'border-rose-500 focus:ring-rose-500')}
          />
          {errors.email && <p className="mt-1 text-xs text-rose-500">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="enquiry-phone" className={labelClass}>
            Phone Number <span className="text-rose-500">*</span>
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            value={values.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="+91 98765 43210"
            aria-invalid={Boolean(errors.phone)}
            className={cn(inputBaseClass, errors.phone && 'border-rose-500 focus:ring-rose-500')}
          />
          {errors.phone && <p className="mt-1 text-xs text-rose-500">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="enquiry-company" className={labelClass}>
            Company / College Name
          </label>
          <input
            id="enquiry-company"
            type="text"
            value={values.companyName}
            onChange={(e) => handleChange('companyName', e.target.value)}
            placeholder="Organization or startup name"
            className={inputBaseClass}
          />
        </div>

        <div>
          <label htmlFor="enquiry-type" className={labelClass}>
            Enquiry Type <span className="text-rose-500">*</span>
          </label>
          <select
            id="enquiry-type"
            value={values.enquiryType}
            onChange={(e) => handleChange('enquiryType', e.target.value as EnquiryType)}
            className={cn(inputBaseClass, 'bg-[#07090F]')}
          >
            {ENQUIRY_TYPES.map((type) => (
              <option key={type} value={type} className="text-white bg-[#0B0E17]">
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="enquiry-subject" className={labelClass}>
            Subject <span className="text-rose-500">*</span>
          </label>
          <input
            id="enquiry-subject"
            type="text"
            value={values.subject}
            onChange={(e) => handleChange('subject', e.target.value)}
            placeholder="Brief topic of your enquiry"
            aria-invalid={Boolean(errors.subject)}
            className={cn(inputBaseClass, errors.subject && 'border-rose-500 focus:ring-rose-500')}
          />
          {errors.subject && <p className="mt-1 text-xs text-rose-500">{errors.subject}</p>}
        </div>

        <div className={compact ? '' : 'sm:col-span-2'}>
          <label htmlFor="enquiry-message" className={labelClass}>
            Message <span className="text-rose-500">*</span>
          </label>
          <textarea
            id="enquiry-message"
            rows={compact ? 3 : 4}
            value={values.message}
            onChange={(e) => handleChange('message', e.target.value)}
            placeholder="Tell us about your project, startup stage, training goals, or partnership enquiry..."
            aria-invalid={Boolean(errors.message)}
            className={cn(
              inputBaseClass,
              'resize-y min-h-[104px]',
              errors.message && 'border-rose-500 focus:ring-rose-500'
            )}
          />
          {errors.message && <p className="mt-1 text-xs text-rose-500">{errors.message}</p>}
        </div>
      </div>

      <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <p className="text-xs text-slate-400">
          Client-side validation active. Configure your backend endpoint for automated submission.
        </p>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#FFD400] px-6 py-2.5 font-subheading text-sm font-semibold text-[#05060A] hover:bg-[#F5B800] lb-btn-gold-glow transition-all cursor-pointer shrink-0"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          Send Enquiry
        </button>
      </div>
    </form>
  );
}
