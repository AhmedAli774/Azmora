import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Copy,
  Check,
  Mail,
  MapPin,
  Phone,
  Clock,
  AlertCircle,
  ChevronDown,
  Send,
} from 'lucide-react';
import { COMPANY_INFO, CONTACT_FAQS, SERVICES } from '../data/siteContent';
import type { PageRoute } from '../components/Header';

interface ContactPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  preselectedService?: string;
}

type InquiryType = 'web-mobile' | 'seo-marketing' | 'careers';

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  onNavigate,
  preselectedService,
}) => {
  const [inquiryType, setInquiryType] = useState<InquiryType>('web-mobile');
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    service: preselectedService || SERVICES[0].title,
    budget: '$2,500 – $10,000',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const handleCopy = async (value: string, field: 'phone' | 'email') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts; fail silently
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid work or personal email address.';
    }
    const digitsOnly = form.phone.replace(/[\s\-()+]/g, '');
    if (digitsOnly.length < 7) {
      nextErrors.phone = 'Please enter a valid contact phone or WhatsApp number.';
    }
    if (form.message.trim().length < 15) {
      nextErrors.message =
        'Please share a short summary of your website, app, or marketing goal (at least 15 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const code = `AZM-${Math.floor(100000 + Math.random() * 900000)}`;
      setIsSubmitting(false);
      setSubmittedRef(code);
    }, 450);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setErrors({});
    setForm({
      fullName: '',
      email: '',
      phone: '',
      company: '',
      service: SERVICES[0].title,
      budget: '$2,500 – $10,000',
      message: '',
    });
  };

  const mailtoSubject = encodeURIComponent(
    `[${inquiryType.toUpperCase()}] Inquiry from ${form.fullName || 'Website Visitor'}`
  );
  const mailtoBody = encodeURIComponent(
    `Name: ${form.fullName}\nEmail: ${form.email}\nPhone: ${form.phone}\nCompany: ${form.company}\nService: ${form.service}\n\nMessage:\n${form.message}`
  );

  return (
    <main className="bg-[#F6F7F6] min-h-[calc(100vh-4rem)]">
      {/* 1. ABOVE-THE-FOLD EDITORIAL SPLIT: INTRO + FORM TOGETHER */}
      <section className="py-10 sm:py-16 border-b border-stone-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Intro & Quick Direct Channels */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="inline-flex items-center gap-2 text-sm font-medium text-stone-600 hover:text-[#0F766E] transition-colors mb-6 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  Back to Home
                </button>
                <p className="text-sm font-medium text-[#0F766E] mb-2">
                  Contact Azmora Technologies · {COMPANY_INFO.domain}
                </p>
                <h1
                  className="font-display font-bold tracking-tight text-[#0F171A] leading-[1.08]"
                  style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.15rem)' }}
                >
                  Start a website, app, or SEO project with us.
                </h1>
                <p className="mt-4 text-base text-stone-600 leading-relaxed">
                  Share your project goals using the brief on the right, or reach our Islamabad team directly by phone or email for a same-day response.
                </p>
              </div>

              {/* Quick Direct Action Ledger */}
              <div className="border-t border-stone-200 divide-y divide-stone-200">
                <div className="py-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
                    <div>
                      <span className="text-xs text-stone-500 block">Phone / WhatsApp</span>
                      <a
                        href={COMPANY_INFO.phoneHref}
                        className="text-base font-semibold text-[#0F171A] hover:text-[#0F766E] tabular-nums"
                      >
                        {COMPANY_INFO.phoneRaw}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(COMPANY_INFO.phoneRaw, 'phone')}
                    aria-label="Copy phone number"
                    className="px-3 py-1.5 rounded-lg border border-stone-200 hover:border-stone-300 text-xs font-medium text-stone-700 inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="py-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <span className="text-xs text-stone-500 block">Official Email</span>
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="text-sm sm:text-base font-semibold text-[#0F171A] hover:text-[#0F766E] break-all"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(COMPANY_INFO.email, 'email')}
                    aria-label="Copy email address"
                    className="px-3 py-1.5 rounded-lg border border-stone-200 hover:border-stone-300 text-xs font-medium text-stone-700 inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="py-4 flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#0F766E] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <span className="text-xs text-stone-500 block">Islamabad Office</span>
                    <p className="text-sm font-medium text-[#0F171A] leading-relaxed">
                      {COMPANY_INFO.fullAddress}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Project & Marketing Form */}
            <div className="lg:col-span-7 bg-[#F6F7F6] border border-stone-200 rounded-2xl p-6 sm:p-8 lg:p-10">
              {submittedRef ? (
                <div className="py-6 space-y-6">
                  <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center">
                    <CheckCircle2
                      className="w-6 h-6 text-[#0F766E]"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-[#0F766E] font-semibold">
                      INQUIRY LOGGED · REF {submittedRef}
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F171A] mt-2">
                      Thank you, {form.fullName}. We have received your brief.
                    </h2>
                    <p className="mt-3 text-base text-stone-600 leading-relaxed">
                      An Azmora Technologies lead in Islamabad will contact you at{' '}
                      <span className="font-semibold text-[#0F171A]">{form.email}</span> or{' '}
                      <span className="font-semibold text-[#0F171A] tabular-nums">
                        {form.phone}
                      </span>{' '}
                      within 24 business hours.
                    </p>
                  </div>

                  <div className="p-5 rounded-xl bg-white border border-stone-200 space-y-2 text-sm text-stone-700">
                    <div className="flex justify-between gap-4">
                      <span className="text-stone-500">Category</span>
                      <span className="font-medium capitalize">
                        {inquiryType.replace('-', ' & ')}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-stone-500">Selected Scope</span>
                      <span className="font-medium text-right">{form.service}</span>
                    </div>
                    {inquiryType !== 'careers' && (
                      <div className="flex justify-between gap-4">
                        <span className="text-stone-500">Budget Range</span>
                        <span className="font-medium tabular-nums">{form.budget}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-5 py-3 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg transition-colors cursor-pointer"
                    >
                      Submit Another Request
                    </button>
                    <a
                      href={`mailto:${COMPANY_INFO.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                      className="px-5 py-3 text-sm font-semibold text-[#0F171A] bg-white border border-stone-300 hover:bg-stone-50 rounded-lg transition-colors"
                    >
                      Open in Email Client
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-5">
                    <div>
                      <h2 className="font-display text-2xl font-bold text-[#0F171A]">
                        Project & Growth Brief
                      </h2>
                      <p className="text-xs sm:text-sm text-stone-500 mt-1">
                        Website development, mobile apps, SEO audits, or paid campaigns.
                      </p>
                    </div>

                    <div
                      role="tablist"
                      aria-label="Inquiry category"
                      className="inline-flex items-center gap-1 p-1 bg-stone-200/80 rounded-lg self-start"
                    >
                      {(
                        [
                          { id: 'web-mobile', label: 'Web & App' },
                          { id: 'seo-marketing', label: 'SEO & Ads' },
                          { id: 'careers', label: 'Careers' },
                        ] as const
                      ).map((tab) => {
                        const active = inquiryType === tab.id;
                        return (
                          <button
                            key={tab.id}
                            role="tab"
                            type="button"
                            aria-selected={active}
                            onClick={() => setInquiryType(tab.id)}
                            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              active
                                ? 'bg-white text-[#0F171A] shadow-sm'
                                : 'text-stone-600 hover:text-[#0F171A]'
                            }`}
                          >
                            {tab.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-fullName"
                        className="block text-sm font-medium text-[#0F171A] mb-1.5"
                      >
                        Full Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-fullName"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) =>
                          setForm({ ...form, fullName: e.target.value })
                        }
                        placeholder="e.g., Usman Tariq"
                        className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-[#0F171A] placeholder:text-stone-400 transition-colors ${
                          errors.fullName
                            ? 'border-red-500 focus:outline-red-600'
                            : 'border-stone-300 focus:border-[#0F766E]'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[#0F171A] mb-1.5"
                      >
                        Email Address <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        placeholder="you@company.com"
                        className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-[#0F171A] placeholder:text-stone-400 transition-colors ${
                          errors.email
                            ? 'border-red-500 focus:outline-red-600'
                            : 'border-stone-300 focus:border-[#0F766E]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-medium text-[#0F171A] mb-1.5"
                      >
                        Phone / WhatsApp <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        placeholder="03XX-XXXXXXX"
                        className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-[#0F171A] placeholder:text-stone-400 transition-colors tabular-nums ${
                          errors.phone
                            ? 'border-red-500 focus:outline-red-600'
                            : 'border-stone-300 focus:border-[#0F766E]'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-sm font-medium text-[#0F171A] mb-1.5"
                      >
                        Company or Website URL
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={form.company}
                        onChange={(e) =>
                          setForm({ ...form, company: e.target.value })
                        }
                        placeholder="Optional (e.g., yoursite.com)"
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-stone-300 focus:border-[#0F766E] bg-white text-[#0F171A] placeholder:text-stone-400 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-sm font-medium text-[#0F171A] mb-1.5"
                      >
                        {inquiryType === 'careers'
                          ? 'Primary Skillset'
                          : 'Service Required'}
                      </label>
                      <select
                        id="contact-service"
                        value={form.service}
                        onChange={(e) =>
                          setForm({ ...form, service: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-stone-300 focus:border-[#0F766E] bg-white text-[#0F171A]"
                      >
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                        {preselectedService &&
                          !SERVICES.some((s) => s.title === preselectedService) && (
                            <option value={preselectedService}>
                              {preselectedService}
                            </option>
                          )}
                      </select>
                    </div>

                    {inquiryType !== 'careers' && (
                      <div>
                        <label
                          htmlFor="contact-budget"
                          className="block text-sm font-medium text-[#0F171A] mb-1.5"
                        >
                          Estimated Budget
                        </label>
                        <select
                          id="contact-budget"
                          value={form.budget}
                          onChange={(e) =>
                            setForm({ ...form, budget: e.target.value })
                          }
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-stone-300 focus:border-[#0F766E] bg-white text-[#0F171A]"
                        >
                          <option value="Under $2,500">Under $2,500 (Website / SEO Starter)</option>
                          <option value="$2,500 – $10,000">$2,500 – $10,000</option>
                          <option value="$10,000 – $30,000">$10,000 – $30,000 (Mobile App / Platform)</option>
                          <option value="$30,000+">$30,000+ (Enterprise / Multi-Channel)</option>
                        </select>
                      </div>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#0F171A] mb-1.5"
                    >
                      {inquiryType === 'careers'
                        ? 'Experience Summary & Portfolio Link'
                        : 'What are we building or growing together?'}{' '}
                      <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      placeholder={
                        inquiryType === 'careers'
                          ? 'Share your experience in web development, mobile apps, SEO, or paid media.'
                          : 'Briefly describe your website, mobile app, SEO targets, or digital marketing timeline.'
                      }
                      className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-[#0F171A] placeholder:text-stone-400 transition-colors ${
                        errors.message
                          ? 'border-red-500 focus:outline-red-600'
                          : 'border-stone-300 focus:border-[#0F766E]'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-stone-500">
                      Or write directly to{' '}
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="text-[#0F766E] hover:underline font-medium"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] disabled:opacity-60 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      {isSubmitting ? 'Submitting...' : 'Send Inquiry'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. FULL-WIDTH ISLAMABAD OFFICE & SECTOR MAP STRIP */}
      <section className="py-12 sm:py-16 bg-[#090D0E] text-white border-b border-stone-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-medium text-[#2DD4BF]">
                Visit Our Studio
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Blue Area, Islamabad Headquarters
              </h2>
              <p className="text-sm text-stone-300 leading-relaxed">
                {COMPANY_INFO.addressLine1}
                <br />
                {COMPANY_INFO.addressLine2}
              </p>
              <div className="flex items-center gap-2 text-xs text-stone-400 pt-1">
                <Clock className="w-4 h-4 text-[#2DD4BF] shrink-0" aria-hidden="true" />
                <span>{COMPANY_INFO.hours}</span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-xl bg-[#111819] border border-stone-800 p-4 sm:p-5">
                <div className="flex items-center justify-between text-xs text-stone-400 mb-3">
                  <span>Sector F-7 / Blue Area Grid · Islamabad</span>
                  <span className="font-mono text-[#2DD4BF]">33.7118° N, 73.0638° E</span>
                </div>
                <svg
                  viewBox="0 0 560 150"
                  className="w-full h-36 rounded-lg bg-[#090D0E]"
                  role="img"
                  aria-label="Schematic street grid showing Azmora Technologies at ISE Towers on Jinnah Avenue, Blue Area, Islamabad"
                >
                  <line x1="0" y1="34" x2="560" y2="34" stroke="#1E292B" strokeWidth="1.5" />
                  <line x1="0" y1="118" x2="560" y2="118" stroke="#1E292B" strokeWidth="1.5" />
                  <line x1="110" y1="0" x2="110" y2="150" stroke="#1E292B" strokeWidth="1.5" />
                  <line x1="260" y1="0" x2="260" y2="150" stroke="#1E292B" strokeWidth="1.5" />
                  <line x1="410" y1="0" x2="410" y2="150" stroke="#1E292B" strokeWidth="1.5" />
                  <line x1="0" y1="75" x2="560" y2="75" stroke="#2D3C3F" strokeWidth="7" />
                  <line
                    x1="0"
                    y1="75"
                    x2="560"
                    y2="75"
                    stroke="#4B6367"
                    strokeWidth="1"
                    strokeDasharray="6 6"
                  />
                  <text x="20" y="62" fill="#A8A29E" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
                    Jinnah Avenue · Blue Area
                  </text>
                  <circle cx="320" cy="75" r="15" fill="#0F766E" fillOpacity="0.35" />
                  <circle cx="320" cy="75" r="6" fill="#0D9488" stroke="#FFFFFF" strokeWidth="2" />
                  <rect x="336" y="40" width="150" height="26" rx="5" fill="#162022" stroke="#2D3C3F" />
                  <text x="346" y="57" fill="#F5F5F4" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                    ISE Towers · Suite 302
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TWO-COLUMN FAQ GRID */}
      <section className="py-14 sm:py-16 bg-[#F6F7F6]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F171A] mb-8">
            Common Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {CONTACT_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="bg-white border border-stone-200 rounded-xl p-5 sm:p-6 self-start"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full flex items-start justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-display text-base font-semibold text-[#0F171A]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-stone-500 shrink-0 mt-0.5 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#0F766E]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 pt-3 border-t border-stone-100 text-sm text-stone-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
};
