import { AlertCircle, CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { BUSINESS_INFO, SERVICES } from '../data/businessData';

interface EstimateSectionProps {
  selectedServiceId: string;
  onSelectService: (serviceId: string) => void;
}

interface FormState {
  name: string;
  phone: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
}

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => ({ id: s.id, label: s.shortLabel })),
  { id: 'full-inspection', label: 'Full Inspection / Not Sure' },
];

export function EstimateSection({
  selectedServiceId,
  onSelectService,
}: EstimateSectionProps) {
  const [formData, setFormData] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRequest, setSubmittedRequest] = useState<{
    name: string;
    phone: string;
    email: string;
    serviceLabel: string;
    message: string;
  } | null>(null);

  const selectedServiceLabel =
    SERVICE_OPTIONS.find((opt) => opt.id === selectedServiceId)?.label ??
    SERVICE_OPTIONS[0].label;

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    const digitsOnly = formData.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedRequest({
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      serviceLabel: selectedServiceLabel,
      message: formData.message.trim(),
    });
  };

  const handleReset = () => {
    setSubmittedRequest(null);
    setFormData({ name: '', phone: '', email: '', message: '' });
    setErrors({});
  };

  const buildMailtoHref = () => {
    if (!submittedRequest) return BUSINESS_INFO.emailHref;
    const subject = encodeURIComponent(
      `Free Estimate Request: ${submittedRequest.serviceLabel} — ${submittedRequest.name}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${submittedRequest.name}`,
        `Phone: ${submittedRequest.phone}`,
        `Email: ${submittedRequest.email}`,
        `Service Needed: ${submittedRequest.serviceLabel}`,
        `Project Details: ${submittedRequest.message || 'Please contact me to schedule an estimate.'}`,
      ].join('\n')
    );
    return `${BUSINESS_INFO.emailHref}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="estimate" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Direct Contact Info Column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#1E4E79]">Free Estimate</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F2942] sm:text-4xl">
              Request your free gutter estimate today
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Select the service you need and send your details, or call us
              directly for fast scheduling across Houston and nearby
              communities.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex items-start gap-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 transition-colors duration-150 hover:border-slate-300 hover:bg-slate-100/70"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EA580C] text-white">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Call or Text Directly
                  </p>
                  <p className="mt-0.5 font-display text-lg font-bold text-[#0F2942] tabular-nums">
                    {BUSINESS_INFO.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={BUSINESS_INFO.emailHref}
                className="flex items-start gap-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 transition-colors duration-150 hover:border-slate-300 hover:bg-slate-100/70"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0F2942] text-white">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-500">Email</p>
                  <p className="mt-0.5 break-all text-sm font-semibold text-[#0F2942]">
                    {BUSINESS_INFO.email}
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1E4E79] text-white">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Service Area</p>
                  <p className="mt-0.5 text-sm font-semibold text-[#0F2942]">
                    {BUSINESS_INFO.serviceAreaHeadline}
                  </p>
                  <p className="text-xs text-slate-500 tabular-nums">
                    {BUSINESS_INFO.serviceAreaRadius}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Estimate Form Column */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
              {submittedRequest ? (
                <div className="py-4">
                  <div className="flex items-center gap-3 text-emerald-800">
                    <CheckCircle2
                      className="h-6 w-6 shrink-0 text-emerald-700"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-2xl font-bold text-[#0F2942]">
                      Estimate request prepared
                    </h3>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    Thank you, <span className="font-semibold text-[#0F2942]">{submittedRequest.name}</span>.
                    Your request details for{' '}
                    <span className="font-semibold text-[#0F2942]">
                      {submittedRequest.serviceLabel}
                    </span>{' '}
                    are ready below. To reach MG Gutters immediately, tap to
                    call or send via your email app.
                  </p>

                  <dl className="mt-6 space-y-3 rounded-lg border border-slate-200 bg-white p-5 text-sm">
                    <div className="flex flex-wrap justify-between gap-2">
                      <dt className="text-slate-500">Service Needed</dt>
                      <dd className="font-semibold text-[#0F2942]">
                        {submittedRequest.serviceLabel}
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2">
                      <dt className="text-slate-500">Phone</dt>
                      <dd className="font-medium text-slate-800 tabular-nums">
                        {submittedRequest.phone}
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2">
                      <dt className="text-slate-500">Email</dt>
                      <dd className="font-medium text-slate-800">
                        {submittedRequest.email}
                      </dd>
                    </div>
                    {submittedRequest.message && (
                      <div className="border-t border-slate-100 pt-3">
                        <dt className="text-slate-500">Message</dt>
                        <dd className="mt-1 text-slate-700">
                          {submittedRequest.message}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#EA580C] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#C2410C]"
                    >
                      <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Send via Email App</span>
                    </a>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0F2942] whitespace-nowrap shrink-0 transition-colors hover:bg-slate-100 tabular-nums"
                    >
                      <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-3 py-2 text-sm font-medium text-slate-600 hover:text-[#0F2942]"
                    >
                      Edit or Submit Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Interactive Service Selector */}
                  <div>
                    <label className="block text-sm font-semibold text-[#0F2942]">
                      Service Needed
                    </label>
                    <p className="mt-1 text-xs text-slate-500">
                      Choose the primary service for your home
                    </p>
                    <div
                      role="radiogroup"
                      aria-label="Service Needed"
                      className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2"
                    >
                      {SERVICE_OPTIONS.map((option) => {
                        const isSelected = selectedServiceId === option.id;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            role="radio"
                            aria-checked={isSelected}
                            onClick={() => onSelectService(option.id)}
                            className={`rounded-lg border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] sm:text-sm ${
                              isSelected
                                ? 'border-[#0F2942] bg-[#0F2942] text-white'
                                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                            }`}
                          >
                            {option.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Contact Fields */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="estimate-name"
                        className="block text-sm font-semibold text-[#0F2942]"
                      >
                        Full Name <span className="text-[#EA580C]">*</span>
                      </label>
                      <input
                        id="estimate-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, name: e.target.value }))
                        }
                        placeholder="Your name"
                        aria-invalid={Boolean(errors.name)}
                        className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E4E79] focus:outline-none focus:ring-2 focus:ring-[#1E4E79]/20"
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="estimate-phone"
                        className="block text-sm font-semibold text-[#0F2942]"
                      >
                        Phone Number <span className="text-[#EA580C]">*</span>
                      </label>
                      <input
                        id="estimate-phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, phone: e.target.value }))
                        }
                        placeholder="(610) 772-0808"
                        aria-invalid={Boolean(errors.phone)}
                        className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E4E79] focus:outline-none focus:ring-2 focus:ring-[#1E4E79]/20 tabular-nums"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="estimate-email"
                      className="block text-sm font-semibold text-[#0F2942]"
                    >
                      Email Address <span className="text-[#EA580C]">*</span>
                    </label>
                    <input
                      id="estimate-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E4E79] focus:outline-none focus:ring-2 focus:ring-[#1E4E79]/20"
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="estimate-message"
                      className="block text-sm font-semibold text-[#0F2942]"
                    >
                      Project Details / Message
                    </label>
                    <textarea
                      id="estimate-message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, message: e.target.value }))
                      }
                      placeholder="Tell us your Houston neighborhood or city, whether it's a 1-story or 2-story home, and what you'd like checked."
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E4E79] focus:outline-none focus:ring-2 focus:ring-[#1E4E79]/20"
                    />
                  </div>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#EA580C] px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#C2410C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2942] focus-visible:ring-offset-2"
                    >
                      <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Get Free Estimate</span>
                    </button>

                    <p className="text-xs text-slate-500">
                      Or call{' '}
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="font-semibold text-[#0F2942] hover:underline tabular-nums"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
