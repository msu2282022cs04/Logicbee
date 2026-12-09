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
  darkSurface = false,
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

  const labelClass = cn(
    'block text-xs font-semibold uppercase tracking-wider mb-1.5',
    darkSurface ? 'text-slate-300' : 'text-slate-600'
  );

  const inputBaseClass = cn(
    'w-full rounded-lg px-3.5 py-2.5 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#003B8E]',
    darkSurface
      ? 'bg-white/10 text-white placeholder:text-slate-400 border border-white/20'
      : 'bg-slate-50 text-[#0F172A] placeholder:text-slate-400 border border-slate-300 focus:bg-white'
  );

  if (submittedRecord) {
    const mailtoHref = `mailto:${COMPANY_INFO.contact.emailPlaceholder}?subject=${encodeURIComponent(
      `[${submittedRecord.enquiryType}] ${submittedRecord.subject}`
    )}&body=${encodeURIComponent(
      `Name: ${submittedRecord.fullName}\nEmail: ${submittedRecord.email}\nPhone: ${submittedRecord.phone}\nCompany/Institution: ${submittedRecord.companyName || 'N/A'}\nEnquiry Type: ${submittedRecord.enquiryType}\n\nMessage:\n${submittedRecord.message}`
    )}`;

    return (
      <div
        className={cn(
          'rounded-2xl p-6 sm:p-8 border',
          darkSurface
            ? 'bg-[#13224A] border-slate-700 text-white'
            : 'bg-white border-slate-200 shadow-sm'
        )}
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="text-xl font-bold">Enquiry Validated &amp; Prepared</h3>
            <p className={cn('mt-1.5 text-sm leading-relaxed', darkSurface ? 'text-slate-300' : 'text-slate-600')}>
              Thank you, <strong className={darkSurface ? 'text-white' : 'text-[#0F172A]'}>{submittedRecord.fullName}</strong>.
              Your <span className="font-semibold">{submittedRecord.enquiryType}</span> passed validation.
            </p>
          </div>
        </div>

        <div
          className={cn(
            'mt-5 rounded-xl p-4 text-xs leading-relaxed flex items-start gap-2.5 border',
            darkSurface
              ? 'bg-amber-500/10 border-amber-400/30 text-amber-200'
              : 'bg-amber-50 border-amber-200 text-amber-900'
          )}
        >
          <Info className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <strong>Frontend Integration Mode:</strong> No backend API or SMTP mail service is
            connected in this frontend build yet, so this submission has <strong>not</strong> been
            stored on a server or emailed automatically. Connect your backend endpoint in{' '}
            <code className="font-mono">EnquiryForm.tsx</code> or send via your email client below.
          </div>
        </div>

        <dl
          className={cn(
            'mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs rounded-xl p-4',
            darkSurface ? 'bg-white/5' : 'bg-slate-50 border border-slate-200'
          )}
        >
          <div>
            <dt className="font-semibold opacity-70">Email</dt>
            <dd className="mt-0.5 font-medium break-all">{submittedRecord.email}</dd>
          </div>
          <div>
            <dt className="font-semibold opacity-70">Phone</dt>
            <dd className="mt-0.5 font-medium">{submittedRecord.phone}</dd>
          </div>
          <div>
            <dt className="font-semibold opacity-70">Organization</dt>
            <dd className="mt-0.5 font-medium">{submittedRecord.companyName || 'Not specified'}</dd>
          </div>
          <div>
            <dt className="font-semibold opacity-70">Subject</dt>
            <dd className="mt-0.5 font-medium">{submittedRecord.subject}</dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={mailtoHref}
            className="inline-flex items-center gap-2 rounded-lg bg-[#FFD400] px-5 py-2.5 text-sm font-semibold text-[#0B1633] hover:bg-[#F5C400] transition-colors"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Open in Email Client
          </a>
          <button
            type="button"
            onClick={handleReset}
            className={cn(
              'inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold border transition-colors cursor-pointer',
              darkSurface
                ? 'border-white/25 text-white hover:bg-white/10'
                : 'border-slate-300 text-[#0B1633] hover:bg-slate-50'
            )}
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
      className={cn(
        'rounded-2xl p-6 sm:p-8 border',
        darkSurface
          ? 'bg-[#13224A] border-slate-700 text-white'
          : 'bg-white border-slate-200 shadow-sm'
      )}
    >
      {(title || subtitle) && (
        <div className="mb-6">
          {title && <h3 className="text-xl sm:text-2xl font-bold">{title}</h3>}
          {subtitle && (
            <p className={cn('mt-1.5 text-sm', darkSurface ? 'text-slate-300' : 'text-slate-600')}>
              {subtitle}
            </p>
          )}
        </div>
      )}

      {submitErrorBanner && (
        <div
          role="alert"
          className="mb-5 flex items-center gap-2.5 rounded-lg bg-rose-500/10 border border-rose-500/30 px-4 py-3 text-sm text-rose-600"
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
            className={cn(inputBaseClass, darkSurface && 'bg-[#0B1633]')}
          >
            {ENQUIRY_TYPES.map((type) => (
              <option key={type} value={type} className="text-[#0F172A] bg-white">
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
        <p className={cn('text-xs', darkSurface ? 'text-slate-400' : 'text-slate-500')}>
          Client-side validation active. Configure your backend endpoint for automated submission.
        </p>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#FFD400] px-6 py-2.5 text-sm font-semibold text-[#0B1633] hover:bg-[#F5C400] transition-colors cursor-pointer shrink-0"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          Send Enquiry
        </button>
      </div>
    </form>
  );
}
