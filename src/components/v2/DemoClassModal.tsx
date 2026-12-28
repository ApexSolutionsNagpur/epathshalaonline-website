import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import {
  X,
  ChevronDown,
  ArrowRight,
  Loader2,
  CheckCircle,
  AlertCircle,
  Compass,
  GraduationCap,
  Sparkles,
  BookOpen,
  Award,
} from 'lucide-react';
import { captureLead } from '@/services/leadService';
import { trackLead } from '@/lib/trackLead';

interface DemoClassModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const HEADLINE_WORDS = ['GIVE', 'YOUR', 'CHILD', 'A', 'FUTURE', 'WITHOUT', 'LIMITS.'];

const EDITORIAL_HIGHLIGHTS = [
  { icon: Compass, label: 'Learn Beyond Boundaries' },
  { icon: GraduationCap, label: 'Expert Academic Guidance' },
  { icon: Sparkles, label: 'Skills for Tomorrow' },
];

const DemoClassModal: React.FC<DemoClassModalProps> = ({ isOpen, onClose }) => {
  const [isMounted, setIsMounted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const [formData, setFormData] = useState({
    programme: '',
    grade: '',
    studentName: '',
    parentName: '',
    email: '',
    phone: '',
    city: '',
    authorize: true,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setSubmitStatus(null);

      // Track form view - funnel start
      if (typeof window !== 'undefined') {
        if (window.gtag) {
          window.gtag('event', 'form_view', {
            form_name: 'demo_class_enrollment',
          });
        }
        if (window.fbq) {
          window.fbq('track', 'ViewContent', {
            content_name: 'demo_class_enrollment_form',
          });
        }
      }
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.programme) newErrors.programme = 'Programme is required';
    if (!formData.grade) newErrors.grade = 'Grade is required';
    if (!formData.studentName.trim()) newErrors.studentName = 'Student name is required';
    if (!formData.parentName.trim()) newErrors.parentName = 'Parent name is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    const phoneDigits = formData.phone.replace(/\D/g, '');
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (phoneDigits.length !== 10) {
      newErrors.phone = 'Phone number must be exactly 10 digits';
    } else if (!/^[6-9]\d{9}$/.test(phoneDigits)) {
      newErrors.phone = 'Invalid Indian mobile number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setSubmitStatus(null);

    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await captureLead({
        tenant_slug: 'ppp',
        form_id: 2,
        student_first_name: formData.studentName.trim(),
        parent_first_name: formData.parentName.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        grade_level: formData.grade,
        city: formData.city.trim(),
        source: typeof window !== 'undefined' ? window.location.href : '',
      });

      // Fire conversion events to GA4, Meta Pixel, and Clarity
      trackLead({
        form_name: 'demo_class_enrollment',
        programme: formData.programme,
        grade: formData.grade,
        city: formData.city.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        student_name: formData.studentName.trim(),
        parent_name: formData.parentName.trim(),
        value: 0,
      });

      setSubmitStatus({
        type: 'success',
        message: 'Your request has been submitted successfully!',
      });

      setFormData({
        programme: '',
        grade: '',
        studentName: '',
        parentName: '',
        email: '',
        phone: '',
        city: '',
        authorize: true,
      });

      setTimeout(() => {
        if (isOpen) onClose();
      }, 3000);
    } catch (error: unknown) {
      setSubmitStatus({
        type: 'error',
        message: error instanceof Error ? error.message : 'Something went wrong. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;

    setFormData((prev) => ({ ...prev, [name]: val }));
    if (errors[name]) {
      setErrors((prev) => {
        const newErrs = { ...prev };
        delete newErrs[name];
        return newErrs;
      });
    }
  };

  if (!isMounted || !isOpen) return null;

  const underlineInputClass = (hasError: boolean) =>
    `w-full h-10 md:h-9 px-1 bg-transparent border-b-2 ${
      hasError
        ? 'border-red-400 focus:border-red-500'
        : 'border-slate-200 hover:border-slate-300 focus:border-[#1E5AA8]'
    } text-[#0B3C5D] text-sm font-medium placeholder:text-slate-400 focus:outline-none transition-colors duration-200`;

  const selectCardClass = (hasError: boolean) =>
    `w-full h-11 md:h-10 pl-9 pr-8 rounded-xl bg-[#F4F8FB] hover:bg-[#EDF4F9] border ${
      hasError
        ? 'border-red-400 focus:border-red-500 focus:ring-red-500/15'
        : 'border-[#D9E6F2] focus:border-[#1E5AA8] focus:ring-[#1E5AA8]/15'
    } text-[#0B3C5D] text-sm font-semibold appearance-none focus:bg-white focus:outline-none focus:ring-2 transition-all duration-200 cursor-pointer`;

  return (
    <div
      className="fixed inset-0 z-[250] flex items-end md:items-center justify-center p-0 md:p-5 lg:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enrollment-modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#0B3C5D]/70 backdrop-blur-sm animate-in fade-in duration-200 motion-reduce:animate-none"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-[1060px] h-[100dvh] sm:h-auto sm:max-h-[94dvh] bg-white sm:rounded-t-[1.75rem] md:rounded-[2rem] overflow-hidden shadow-[0_28px_70px_-14px_rgba(11,60,93,0.48)] flex flex-col md:flex-row animate-in fade-in zoom-in-95 slide-in-from-bottom-4 md:slide-in-from-bottom-2 duration-300 ease-out motion-reduce:animate-none">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close enrollment form"
          className="absolute top-3.5 right-3.5 md:top-5 md:right-5 z-30 w-9 h-9 rounded-full bg-white/95 md:bg-slate-100/90 text-[#0B3C5D] hover:bg-[#0B3C5D] hover:text-white shadow-sm border border-slate-200/70 flex items-center justify-center transition-all duration-200 hover:rotate-90 focus:outline-none focus:ring-2 focus:ring-[#1E5AA8] cursor-pointer"
        >
          <X size={18} strokeWidth={2.2} />
        </button>

        {/* LEFT – Immersive School Experience */}
        <div className="relative w-full h-44 sm:h-52 md:h-auto md:w-[44%] lg:w-[45%] shrink-0 overflow-hidden bg-[#0B3C5D]">
          <div className="absolute inset-0 animate-in fade-in zoom-in-105 duration-700 ease-out motion-reduce:animate-none">
            <Image
              src="/images/modelimage.webp"
              alt="ePathshala student and teacher learning together"
              fill
              priority
              className="object-cover object-[center_20%]"
              sizes="(max-width: 768px) 100vw, 45vw"
            />
          </div>

          {/* Deep Navy Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B3C5D]/95 via-[#0B3C5D]/40 to-[#0B3C5D]/15" />

          {/* Subtle Decorative Concentric Rings */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute -top-16 -left-16 w-48 h-48 rounded-full border border-white/15 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="hidden md:block absolute -top-10 -left-10 w-36 h-36 rounded-full border border-[#FFC107]/25 pointer-events-none"
          />

          {/* Organic Curved Mask Transition on Desktop */}
          <svg
            aria-hidden="true"
            viewBox="0 0 48 400"
            preserveAspectRatio="none"
            className="hidden md:block absolute top-0 right-0 h-full w-9 text-white pointer-events-none drop-shadow-[-6px_0_12px_rgba(11,60,93,0.14)]"
          >
            <path d="M48,0 L48,400 L0,400 C34,290 10,120 22,0 Z" fill="currentColor" />
          </svg>

          {/* Storytelling Content */}
          <div className="relative z-10 h-full flex flex-col justify-end p-5 sm:p-6 md:p-8 lg:p-9 text-white">
            <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 mb-2.5 md:mb-3.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FFC107]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white">
                Admissions Open
              </span>
            </div>

            <h3 className="font-heading text-lg sm:text-xl md:text-2xl lg:text-[26px] font-extrabold uppercase leading-[1.12] tracking-tight mb-2 md:mb-3">
              {HEADLINE_WORDS.map((word, idx) => (
                <span
                  key={word + idx}
                  style={{ animationDelay: `${80 + idx * 40}ms`, animationFillMode: 'both' }}
                  className={`inline-block mr-1.5 animate-in fade-in slide-in-from-bottom-2 duration-300 motion-reduce:animate-none ${
                    word === 'WITHOUT' || word === 'LIMITS.' ? 'text-[#FFC107]' : 'text-white'
                  }`}
                >
                  {word}
                </span>
              ))}
            </h3>

            <p className="hidden sm:block text-white/85 text-xs md:text-sm leading-relaxed max-w-sm mb-3 md:mb-5">
              Discover a learning experience designed to inspire curiosity, build confidence, and prepare students for tomorrow.
            </p>

            <div className="hidden md:flex flex-col gap-2.5 pt-3.5 border-t border-white/15">
              {EDITORIAL_HIGHLIGHTS.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-3 text-xs font-medium text-white/95">
                  <span className="w-6 h-6 rounded-lg bg-[#10A9A5]/25 border border-[#10A9A5]/45 flex items-center justify-center text-[#5EEAD4] shrink-0">
                    <Icon size={13} />
                  </span>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT – Creative Admission Journey */}
        <div className="w-full md:w-[56%] lg:w-[55%] flex-1 overflow-y-auto px-5 py-4 sm:px-7 sm:py-5 md:px-7 md:py-5 lg:px-9 lg:py-6 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          {/* Top Area */}
          <div className="mb-3.5 pr-8">
            <span className="inline-block text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#10A9A5] mb-1">
              ePathshala Online School
            </span>
            <h2
              id="enrollment-modal-title"
              className="text-[#0B3C5D] font-heading text-xl sm:text-2xl md:text-[26px] font-extrabold tracking-tight leading-tight"
            >
              {"Your Child's Journey Starts Here"}
            </h2>
            <p className="text-slate-500 text-xs mt-0.5">
              Complete your details to begin a personalized admission consultation.
            </p>
          </div>

          {submitStatus && (
            <div
              className={`mb-3.5 p-3 rounded-xl flex items-start gap-2.5 ${
                submitStatus.type === 'success'
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-red-50 text-red-700 border border-red-200'
              }`}
            >
              {submitStatus.type === 'success' ? (
                <CheckCircle className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-500" />
              )}
              <p className="text-xs font-medium">{submitStatus.message}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="relative">
            {/* Distinctive Visual Detail: Curved/Vertical Admission Journey Path */}
            <div className="relative md:pl-6 space-y-4">
              <div
                aria-hidden="true"
                className="hidden md:block absolute left-[7px] top-3 bottom-14 w-px bg-gradient-to-b from-[#10A9A5] via-[#1E5AA8]/40 to-[#FFC107]"
              />

              {/* Milestone 1: Academic Selection */}
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="hidden md:block absolute -left-[22px] top-3 w-2.5 h-2.5 rounded-full bg-[#10A9A5] ring-4 ring-[#10A9A5]/15"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                  <div className="space-y-1">
                    <label htmlFor="enroll-programme" className="block text-[11px] font-bold text-[#0B3C5D]">
                      Programme <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <BookOpen
                        size={15}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-[#10A9A5] pointer-events-none"
                      />
                      <select
                        id="enroll-programme"
                        name="programme"
                        value={formData.programme}
                        onChange={handleChange}
                        className={selectCardClass(!!errors.programme)}
                      >
                        <option value="">Select Programme</option>
                        <option value="cbse">CBSE Academic</option>
                        <option value="jee">JEE & NEET Foundation</option>
                        <option value="stem">STEM & Coding</option>
                      </select>
                      <ChevronDown
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                        size={16}
                      />
                    </div>
                    {errors.programme && <p className="text-[11px] text-red-500 font-medium">{errors.programme}</p>}
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="enroll-grade" className="block text-[11px] font-bold text-[#0B3C5D]">
                      Grade <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Award
                        size={15}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-[#1E5AA8] pointer-events-none"
                      />
                      <select
                        id="enroll-grade"
                        name="grade"
                        value={formData.grade}
                        onChange={handleChange}
                        className={selectCardClass(!!errors.grade)}
                      >
                        <option value="">Select Grade</option>
                        <option value="1">Grade 1</option>
                        <option value="2">Grade 2</option>
                        <option value="3">Grade 3</option>
                        <option value="4">Grade 4</option>
                        <option value="5">Grade 5</option>
                        <option value="6">Grade 6</option>
                        <option value="7">Grade 7</option>
                        <option value="8">Grade 8</option>
                      </select>
                      <ChevronDown
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                        size={16}
                      />
                    </div>
                    {errors.grade && <p className="text-[11px] text-red-500 font-medium">{errors.grade}</p>}
                  </div>
                </div>
              </div>

              {/* Milestone 2: Student & Parent Details */}
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="hidden md:block absolute -left-[22px] top-3 w-2.5 h-2.5 rounded-full bg-[#1E5AA8] ring-4 ring-[#1E5AA8]/15"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full">
                  <div className="space-y-0.5">
                    <label htmlFor="enroll-studentName" className="block text-[11px] font-semibold text-slate-500">
                      Student Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="enroll-studentName"
                      type="text"
                      name="studentName"
                      value={formData.studentName}
                      onChange={handleChange}
                      placeholder="Student's Full Name"
                      className={underlineInputClass(!!errors.studentName)}
                    />
                    {errors.studentName && <p className="text-[11px] text-red-500 font-medium">{errors.studentName}</p>}
                  </div>

                  <div className="space-y-0.5">
                    <label htmlFor="enroll-parentName" className="block text-[11px] font-semibold text-slate-500">
                      Parent Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="enroll-parentName"
                      type="text"
                      name="parentName"
                      value={formData.parentName}
                      onChange={handleChange}
                      placeholder="Parent's Full Name"
                      className={underlineInputClass(!!errors.parentName)}
                    />
                    {errors.parentName && <p className="text-[11px] text-red-500 font-medium">{errors.parentName}</p>}
                  </div>
                </div>
              </div>

              {/* Milestone 3: Contact Information */}
              <div className="relative space-y-3">
                <span
                  aria-hidden="true"
                  className="hidden md:block absolute -left-[22px] top-3 w-2.5 h-2.5 rounded-full bg-[#FFC107] ring-4 ring-[#FFC107]/20"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full">
                  <div className="space-y-0.5">
                    <label htmlFor="enroll-email" className="block text-[11px] font-semibold text-slate-500">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="enroll-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="parent@example.com"
                      className={underlineInputClass(!!errors.email)}
                    />
                    {errors.email && <p className="text-[11px] text-red-500 font-medium">{errors.email}</p>}
                  </div>

                  <div className="space-y-0.5">
                    <label htmlFor="enroll-city" className="block text-[11px] font-semibold text-slate-500">
                      City <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="enroll-city"
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="Your City"
                      className={underlineInputClass(!!errors.city)}
                    />
                    {errors.city && <p className="text-[11px] text-red-500 font-medium">{errors.city}</p>}
                  </div>
                </div>

                {/* Country Code + Phone Number */}
                <div className="flex gap-3 w-full items-end">
                  <div className="w-[68px] shrink-0 space-y-0.5">
                    <span className="block text-[11px] font-semibold text-slate-500">Code</span>
                    <div className="h-10 md:h-9 flex items-center justify-center border-b-2 border-slate-200 text-[#0B3C5D] text-sm font-bold">
                      +91
                    </div>
                  </div>
                  <div className="flex-1 space-y-0.5">
                    <label htmlFor="enroll-phone" className="block text-[11px] font-semibold text-slate-500">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="enroll-phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="10-digit mobile number"
                      maxLength={10}
                      className={underlineInputClass(!!errors.phone)}
                    />
                    {errors.phone && <p className="text-[11px] text-red-500 font-medium">{errors.phone}</p>}
                  </div>
                </div>
              </div>

              {/* Consent */}
              <div className="flex items-start gap-2.5 pt-1">
                <input
                  type="checkbox"
                  id="auth"
                  name="authorize"
                  checked={formData.authorize}
                  onChange={handleChange}
                  className="mt-0.5 w-4 h-4 rounded-md border-slate-300 accent-[#1E5AA8] text-[#1E5AA8] focus:ring-2 focus:ring-[#1E5AA8]/30 focus:ring-offset-1 cursor-pointer shrink-0"
                />
                <label htmlFor="auth" className="text-[11px] text-slate-600 leading-snug cursor-pointer select-none">
                  I authorize ePathshala to contact me. This overrides DND.
                </label>
              </div>

              {/* Submit CTA */}
              <div className="pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full h-11 md:h-[44px] rounded-xl font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-[0_12px_28px_-6px_rgba(255,193,7,0.6)] transition-all duration-200 flex items-center justify-center gap-2.5 group focus:outline-none focus:ring-2 focus:ring-[#0B3C5D] focus:ring-offset-2 ${
                    isSubmitting
                      ? 'bg-slate-300 text-slate-600 cursor-not-allowed shadow-none'
                      : 'bg-[#FFC107] hover:bg-[#FFB300] hover:shadow-[0_16px_32px_-6px_rgba(255,193,7,0.7)] text-[#0B3C5D] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="animate-spin" size={18} />
                      <span>Submitting Request...</span>
                    </>
                  ) : (
                    <>
                      <span>SUBMIT REQUEST</span>
                      <ArrowRight className="group-hover:translate-x-1 transition-transform duration-200" size={18} />
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default DemoClassModal;
