"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  ArrowRight,
  GraduationCap,
  BookOpen,
  Headphones,
  Users,
  Sparkles,
  Laptop,
} from "lucide-react";
import SectionContainer from "@/components/SectionContainer";
import { ImageReveal, TextRevealWords } from "@/components/ui/InteractiveEffects";

const ENQUIRY_TYPES = [
  "General Enquiry",
  "Admission Enquiry",
  "Academic Information",
  "Programs & Activities",
  "Technical Support",
  "Fee Information",
  "Other",
];

const DEPARTMENTS = [
  {
    name: "Admissions Department",
    purpose: "Grades 1–10 admission process, eligibility, documents, and enrollment.",
    category: "Admission Enquiry",
    icon: <GraduationCap className="w-5 h-5" aria-hidden="true" />,
    shapeClass: "rounded-t-full rounded-b-xl bg-[#2864B0] text-white",
    accentText: "text-[#2864B0]",
  },
  {
    name: "Academic Department",
    purpose: "Curriculum structure, NEP 2020 alignment, classes, and assessments.",
    category: "Academic Information",
    icon: <BookOpen className="w-5 h-5" aria-hidden="true" />,
    shapeClass: "rounded-2xl rotate-3 group-hover:rotate-0 bg-[#10A9A5] text-white",
    accentText: "text-[#10A9A5]",
  },
  {
    name: "General Administration",
    purpose: "General school enquiries, parent communication, and feedback.",
    category: "General Enquiry",
    icon: <Users className="w-5 h-5" aria-hidden="true" />,
    shapeClass: "rounded-full bg-[#103D59] text-white",
    accentText: "text-[#103D59]",
  },
  {
    name: "Technical Support",
    purpose: "Online classroom access, recorded sessions, and platform assistance.",
    category: "Technical Support",
    icon: <Headphones className="w-5 h-5" aria-hidden="true" />,
    shapeClass: "rounded-xl bg-[#FFC400] text-[#103D59]",
    accentText: "text-[#B45309]",
  },
];

const WHY_CONTACT = [
  {
    title: "Admission Guidance",
    desc: "Step-by-step assistance for Grades 1 to 10 admissions and documentation.",
    icon: <GraduationCap className="w-4 h-4 text-[#2864B0]" aria-hidden="true" />,
    style: "sm:col-span-4 bg-[#F1F6FC] border-[#DCE8F5]",
  },
  {
    title: "Academic Information",
    desc: "Clarity on our CBSE-aligned curriculum, timetable, and teaching methodology.",
    icon: <BookOpen className="w-4 h-4 text-[#10A9A5]" aria-hidden="true" />,
    style: "sm:col-span-2 bg-[#F0FDFA] border-[#CCFBF1]",
  },
  {
    title: "Student Support",
    desc: "Dedicated mentor and parent communication for a smooth learning journey.",
    icon: <Users className="w-4 h-4 text-[#103D59]" aria-hidden="true" />,
    style: "sm:col-span-2 bg-white border-gray-200",
  },
  {
    title: "School Programs",
    desc: "Details on AIRoboticsShala, ArtShala, DanceShala, and SportsShala.",
    icon: <Sparkles className="w-4 h-4 text-[#B45309]" aria-hidden="true" />,
    style: "sm:col-span-4 bg-[#FFFDF2] border-[#FEF08A]",
  },
  {
    title: "Technical Assistance",
    desc: "Help with live classes, recorded revision, and digital learning tools.",
    icon: <Laptop className="w-4 h-4 text-[#2864B0]" aria-hidden="true" />,
    style: "sm:col-span-6 bg-[#F8FAFC] border-gray-200",
  },
];

const MAX_MESSAGE_LEN = 500;

export default function ContactScreen() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    role: "Parent",
    enquiryType: "General Enquiry",
    subject: "",
    message: "",
    studentName: "",
    grade: "",
    preferredContact: "Phone",
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [submitError, setSubmitError] = useState("");

  const formSectionRef = useRef<HTMLElement>(null);
  const [formVisible, setFormVisible] = useState(false);
  const deptRef = useRef<HTMLElement>(null);
  const [deptVisible, setDeptVisible] = useState(false);
  const officeRef = useRef<HTMLElement>(null);
  const [officeVisible, setOfficeVisible] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setFormVisible(true);
      setDeptVisible(true);
      setOfficeVisible(true);
      return;
    }

    const observe = (
      el: HTMLElement | null,
      setter: React.Dispatch<React.SetStateAction<boolean>>
    ) => {
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => setter(entry.isIntersecting),
        { threshold: 0.1 }
      );
      obs.observe(el);
      return obs;
    };

    const o1 = observe(formSectionRef.current, setFormVisible);
    const o2 = observe(deptRef.current, setDeptVisible);
    const o3 = observe(officeRef.current, setOfficeVisible);

    return () => {
      o1?.disconnect();
      o2?.disconnect();
      o3?.disconnect();
    };
  }, []);

  const validate = () => {
    const errors: Record<string, string> = {};
    if (!form.name.trim()) errors.name = "Full name is required.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errors.email = "Enter a valid email address.";
    }
    const cleanPhone = form.phone.replace(/\D/g, "");
    if (!cleanPhone || cleanPhone.length < 10) {
      errors.phone = "Enter a valid 10-digit mobile number.";
    }
    if (!form.subject.trim()) errors.subject = "Subject is required.";
    if (!form.message.trim()) errors.message = "Message is required.";
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "loading") return;
    if (!validate()) return;

    setStatus("loading");
    setSubmitError("");
    try {
      const notes = [
        `Role: ${form.role}`,
        `Enquiry Type: ${form.enquiryType}`,
        `Subject: ${form.subject}`,
        `Preferred Contact: ${form.preferredContact}`,
        form.studentName ? `Student: ${form.studentName}` : "",
        `Message: ${form.message}`,
      ]
        .filter(Boolean)
        .join(" | ");

      const res = await fetch("/api/leads/capture", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          grade: form.grade || undefined,
          source: "contact-page",
          notes,
        }),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData?.message || "Failed to send message");
      }
      setStatus("success");
      setForm({
        name: "",
        email: "",
        phone: "",
        role: "Parent",
        enquiryType: "General Enquiry",
        subject: "",
        message: "",
        studentName: "",
        grade: "",
        preferredContact: "Phone",
      });
    } catch (err) {
      setStatus("error");
      setSubmitError(
        err instanceof Error && err.message !== "Failed to send message"
          ? err.message
          : "Unable to send message right now. Please call or WhatsApp +91 7887889306."
      );
    }
  };

  const selectDepartment = (category: string) => {
    setForm((prev) => ({ ...prev, enquiryType: category }));
    const el = document.getElementById("contact-form");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="bg-white">
      {/* SECTION 1 — Hero: Let's Start a Conversation */}
      <section className="relative py-14 md:py-20 border-b border-gray-100 bg-gradient-to-br from-[#F1F6FC] via-white to-[#F8FAFC] overflow-x-clip">
        <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#2864B0]/8 blur-3xl pointer-events-none" aria-hidden="true" />
        <SectionContainer className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 text-center lg:text-left">
              <span className="inline-block text-xs font-bold tracking-[0.22em] uppercase text-[#10A9A5]">
                WE&apos;RE HERE TO HELP
              </span>
              <h1 className="section-heading text-3xl sm:text-4xl md:text-5xl leading-tight mt-2 text-[#103D59]">
                <TextRevealWords text="Let's Start a" delayStepMs={45} />{" "}
                <span className="text-[#2864B0]">
                  <TextRevealWords text="Conversation" delayStepMs={50} />
                </span>
              </h1>
              <div className="w-16 h-1 bg-[#FFC400] mt-4 mx-auto lg:mx-0 rounded-full" aria-hidden="true" />
              <p className="text-sm md:text-base text-[#475569] leading-relaxed font-body mt-4 max-w-xl mx-auto lg:mx-0">
                Have a question, need assistance, or want to learn more about ePathshala? We&apos;d love to hear from you.
              </p>
              <div className="mt-7 flex flex-wrap justify-center lg:justify-start gap-4">
                <a
                  href="#contact-form"
                  className="group inline-flex items-center gap-2 bg-[#FFC400] hover:bg-[#FFB300] text-[#103D59] font-heading font-extrabold text-xs sm:text-sm uppercase tracking-wider px-7 py-3.5 rounded-full shadow-sm transition-all duration-300 hover:-translate-y-0.5"
                >
                  <span>Send an Enquiry</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </a>
                <a
                  href="tel:+917887889306"
                  className="inline-flex items-center gap-2 bg-white hover:bg-[#F8FAFC] text-[#103D59] border border-gray-300 font-heading font-bold text-xs sm:text-sm uppercase tracking-wider px-6 py-3.5 rounded-full transition-colors duration-300"
                >
                  <Phone className="w-4 h-4 text-[#2864B0]" aria-hidden="true" />
                  <span>Contact Us</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                <div
                  className="absolute -inset-3 rounded-[52px_20px_52px_20px] bg-[#10A9A5]/15 -rotate-2 pointer-events-none"
                  aria-hidden="true"
                />
                <div
                  className="hidden sm:block absolute -bottom-3 -right-3 w-16 h-16 rounded-2xl bg-[#FFC400]/30 pointer-events-none"
                  aria-hidden="true"
                />
                <div className="relative rounded-[48px_16px_48px_16px] overflow-hidden shadow-lg border-4 border-white">
                  <div className="group relative h-[260px] sm:h-[330px] w-full overflow-hidden">
                    <Image
                      src="/images/academics-hero-classroom.jpg"
                      alt="ePathshala teacher and students learning together"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-[right_20%] transition-transform duration-700 group-hover:scale-105"
                      priority
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SectionContainer>
      </section>

      <SectionContainer>
        {/* SECTION 2 — The Communication Hub */}
        <section
          id="contact-form"
          ref={formSectionRef}
          className="py-14 md:py-20 border-b border-gray-100 scroll-mt-24 overflow-x-clip"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            {/* Left: Deep Navy Communication Panel */}
            <div
              className={`lg:col-span-5 relative overflow-hidden rounded-3xl bg-[#103D59] text-white p-7 sm:p-9 flex flex-col justify-between transition-all duration-600 ease-out motion-reduce:transition-none motion-reduce:opacity-100 ${
                formVisible ? "translate-x-0 opacity-100" : "-translate-x-5 opacity-0"
              }`}
            >
              <div
                className="absolute -bottom-16 -right-16 w-56 h-56 rounded-full bg-white/5 pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative z-10">
                <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#FFC400]">
                  DIRECT CHANNELS
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold font-heading mt-1">
                  Contact Information
                </h2>
                <p className="text-sm text-white/80 mt-2 leading-relaxed font-body">
                  Reach our admissions and support team directly or send an enquiry using the form.
                </p>

                <div className="mt-8 divide-y divide-white/15 border-t border-white/15">
                  <a
                    href="tel:+917887889306"
                    className="group flex items-center justify-between py-4 hover:bg-white/5 px-2 -mx-2 rounded-xl transition-colors"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="w-9 h-9 rounded-xl bg-[#2864B0] text-white flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                        <Phone className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-white/60">
                          Phone
                        </span>
                        <span className="text-base font-extrabold text-white group-hover:text-[#FFC400] transition-colors">
                          +91 7887889306
                        </span>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-white/50 group-hover:text-[#FFC400] transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </a>

                  <a
                    href="https://wa.me/917887889306?text=Hello%20ePathshala%2C%20I%20would%20like%20to%20enquire%20about%20admissions."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between py-4 hover:bg-white/5 px-2 -mx-2 rounded-xl transition-colors"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="w-9 h-9 rounded-xl bg-[#25D366] text-white flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-white/60">
                          WhatsApp
                        </span>
                        <span className="text-base font-extrabold text-white group-hover:text-[#25D366] transition-colors">
                          Chat on WhatsApp
                        </span>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-white/50 group-hover:text-[#25D366] transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </a>

                  <div className="flex items-start gap-3.5 py-4">
                    <span className="w-9 h-9 rounded-xl bg-[#10A9A5] text-white flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-white/60">
                        Email Enquiries
                      </span>
                      <p className="text-sm text-white/85 mt-0.5 font-body">
                        Submit your email in the enquiry form and our team will reply directly.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 py-4">
                    <span className="w-9 h-9 rounded-xl bg-[#FFC400] text-[#103D59] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-white/60">
                        School Mode &amp; Office
                      </span>
                      <p className="text-sm text-white/85 mt-0.5 font-body">
                        Online CBSE School (Grades 1–10). Call +91 7887889306 for administrative office details.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Enquiry Form with Subtle Dot Texture */}
            <div
              className={`lg:col-span-7 p-2 sm:p-4 rounded-3xl bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:18px_18px] transition-all duration-600 ease-out motion-reduce:transition-none motion-reduce:opacity-100 ${
                formVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
              }`}
            >
              <div className="rounded-2xl border border-gray-200 border-t-4 border-t-[#10A9A5] bg-white p-6 sm:p-8 shadow-md">
                <h3 className="text-xl font-extrabold text-[#103D59] font-heading mb-1">
                  Send Us an Enquiry
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] mb-6 font-body">
                  Fill in your details below and our team will get back to you.
                </p>

                {status === "success" ? (
                  <div className="text-center py-10">
                    <CheckCircle2 className="w-12 h-12 text-[#10A9A5] mx-auto mb-3" />
                    <h4 className="text-lg font-extrabold text-[#103D59] font-heading">
                      Enquiry Sent Successfully
                    </h4>
                    <p className="text-sm text-[#475569] mt-2 max-w-md mx-auto font-body">
                      Thank you for contacting ePathshala. Our team will reach out to you soon.
                    </p>
                    <button
                      type="button"
                      onClick={() => setStatus("idle")}
                      className="mt-6 inline-flex items-center gap-2 bg-[#103D59] text-white font-heading font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-name" className="block text-xs font-bold text-[#103D59] mb-1">
                          Full Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-[#103D59] focus:outline-none focus:border-[#2864B0] focus:ring-2 focus:ring-[#2864B0]/15 transition-all"
                          placeholder="Your full name"
                        />
                        {fieldErrors.name && <p className="text-xs text-red-600 mt-1">{fieldErrors.name}</p>}
                      </div>
                      <div>
                        <label htmlFor="contact-email" className="block text-xs font-bold text-[#103D59] mb-1">
                          Email Address *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-[#103D59] focus:outline-none focus:border-[#2864B0] focus:ring-2 focus:ring-[#2864B0]/15 transition-all"
                          placeholder="you@example.com"
                        />
                        {fieldErrors.email && <p className="text-xs text-red-600 mt-1">{fieldErrors.email}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-phone" className="block text-xs font-bold text-[#103D59] mb-1">
                          Mobile Number *
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-[#103D59] focus:outline-none focus:border-[#2864B0] focus:ring-2 focus:ring-[#2864B0]/15 transition-all"
                          placeholder="10-digit mobile number"
                        />
                        {fieldErrors.phone && <p className="text-xs text-red-600 mt-1">{fieldErrors.phone}</p>}
                      </div>
                      <div>
                        <label htmlFor="contact-role" className="block text-xs font-bold text-[#103D59] mb-1">
                          I am a
                        </label>
                        <select
                          id="contact-role"
                          value={form.role}
                          onChange={(e) => setForm({ ...form, role: e.target.value })}
                          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-[#103D59] focus:outline-none focus:border-[#2864B0] focus:ring-2 focus:ring-[#2864B0]/15 transition-all"
                        >
                          {["Parent", "Student", "Teacher", "Visitor", "Other"].map((r) => (
                            <option key={r} value={r}>
                              {r}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-type" className="block text-xs font-bold text-[#103D59] mb-1">
                          Enquiry Type
                        </label>
                        <select
                          id="contact-type"
                          value={form.enquiryType}
                          onChange={(e) => setForm({ ...form, enquiryType: e.target.value })}
                          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-[#103D59] focus:outline-none focus:border-[#2864B0] focus:ring-2 focus:ring-[#2864B0]/15 transition-all"
                        >
                          {ENQUIRY_TYPES.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="contact-subject" className="block text-xs font-bold text-[#103D59] mb-1">
                          Subject *
                        </label>
                        <input
                          id="contact-subject"
                          type="text"
                          value={form.subject}
                          onChange={(e) => setForm({ ...form, subject: e.target.value })}
                          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-[#103D59] focus:outline-none focus:border-[#2864B0] focus:ring-2 focus:ring-[#2864B0]/15 transition-all"
                          placeholder="Brief subject"
                        />
                        {fieldErrors.subject && <p className="text-xs text-red-600 mt-1">{fieldErrors.subject}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label htmlFor="contact-student" className="block text-xs font-bold text-[#103D59] mb-1">
                          Student Name (optional)
                        </label>
                        <input
                          id="contact-student"
                          type="text"
                          value={form.studentName}
                          onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-[#103D59] focus:outline-none focus:border-[#2864B0] focus:ring-2 focus:ring-[#2864B0]/15 transition-all"
                          placeholder="Optional"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-grade" className="block text-xs font-bold text-[#103D59] mb-1">
                          Class / Grade (optional)
                        </label>
                        <input
                          id="contact-grade"
                          type="text"
                          value={form.grade}
                          onChange={(e) => setForm({ ...form, grade: e.target.value })}
                          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-[#103D59] focus:outline-none focus:border-[#2864B0] focus:ring-2 focus:ring-[#2864B0]/15 transition-all"
                          placeholder="e.g. Grade 5"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-method" className="block text-xs font-bold text-[#103D59] mb-1">
                          Preferred Contact
                        </label>
                        <select
                          id="contact-method"
                          value={form.preferredContact}
                          onChange={(e) => setForm({ ...form, preferredContact: e.target.value })}
                          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-[#103D59] focus:outline-none focus:border-[#2864B0] focus:ring-2 focus:ring-[#2864B0]/15 transition-all"
                        >
                          <option value="Phone">Phone</option>
                          <option value="WhatsApp">WhatsApp</option>
                          <option value="Email">Email</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label htmlFor="contact-message" className="block text-xs font-bold text-[#103D59]">
                          Message *
                        </label>
                        <span className="text-[11px] text-[#64748B]">
                          {form.message.length}/{MAX_MESSAGE_LEN}
                        </span>
                      </div>
                      <textarea
                        id="contact-message"
                        rows={4}
                        maxLength={MAX_MESSAGE_LEN}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-[#103D59] focus:outline-none focus:border-[#2864B0] focus:ring-2 focus:ring-[#2864B0]/15 transition-all"
                        placeholder="How can we help you?"
                      />
                      {fieldErrors.message && <p className="text-xs text-red-600 mt-1">{fieldErrors.message}</p>}
                    </div>

                    {submitError && <p className="text-xs text-red-600">{submitError}</p>}

                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="group inline-flex items-center gap-2 bg-[#FFC400] hover:bg-[#FFB300] disabled:opacity-60 text-[#103D59] font-heading font-extrabold text-xs sm:text-sm uppercase tracking-wider px-8 py-3.5 rounded-full shadow-sm transition-all cursor-pointer"
                    >
                      <span>{status === "loading" ? "Sending..." : "Submit Enquiry"}</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3 — Department Support: Four Unique Destinations */}
        <section ref={deptRef} className="py-14 md:py-20 border-b border-gray-100 overflow-x-clip">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#10A9A5]">
              DEPARTMENT SUPPORT
            </span>
            <h2 className="section-heading text-2xl sm:text-3xl md:text-4xl mt-2 text-[#103D59]">
              REACH THE RIGHT <span className="text-[#2864B0]">DEPARTMENT</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 px-1 sm:px-0">
            {DEPARTMENTS.map((dept, idx) => (
              <div
                key={dept.name}
                style={{ transitionDelay: deptVisible ? `${idx * 90}ms` : "0ms" }}
                className={`group flex flex-col items-start py-4 pb-6 border-b border-gray-100 last:border-b-0 last:pb-0 sm:py-0 sm:pb-0 sm:border-b-0 transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:opacity-100 ${
                  deptVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
                }`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className={`w-12 h-12 flex items-center justify-center shadow-sm transition-transform duration-300 group-hover:scale-105 ${dept.shapeClass}`}
                  >
                    {dept.icon}
                  </span>
                  <span className="text-2xl font-extrabold text-[#CBD5E1] group-hover:text-[#103D59] font-heading transition-colors">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-[#103D59] font-heading">{dept.name}</h3>
                <p className="text-xs sm:text-sm text-[#475569] mt-1.5 font-body leading-relaxed">
                  {dept.purpose}
                </p>
                <button
                  type="button"
                  onClick={() => selectDepartment(dept.category)}
                  className={`mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider ${dept.accentText} cursor-pointer`}
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 4 — Office Hours + Why Contact ePathshala (Colourful Editorial Bento) */}
        <section ref={officeRef} className="py-14 md:py-20 overflow-x-clip">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div
              className={`lg:col-span-5 transition-all duration-600 ease-out motion-reduce:transition-none motion-reduce:opacity-100 ${
                officeVisible ? "translate-x-0 opacity-100" : "-translate-x-5 opacity-0"
              }`}
            >
              <div className="relative overflow-hidden h-full rounded-3xl p-7 sm:p-8 bg-[#103D59] text-white flex flex-col justify-between">
                <div
                  className="absolute -top-12 -right-12 w-40 h-40 rounded-full border-8 border-white/5 pointer-events-none"
                  aria-hidden="true"
                />
                <div>
                  <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#FFC400]">
                    OFFICE HOURS
                  </span>
                  <h3 className="text-2xl font-extrabold font-heading mt-2 flex items-center gap-2.5">
                    <Clock className="w-5 h-5 text-[#10A9A5]" aria-hidden="true" />
                    Support Availability
                  </h3>
                  <p className="text-sm text-white/85 mt-3 leading-relaxed font-body">
                    Our admission and support team is available to assist parents and students. Please call{" "}
                    <a href="tel:+917887889306" className="font-bold text-[#FFC400] underline">
                      +91 7887889306
                    </a>{" "}
                    or submit the enquiry form anytime for a callback.
                  </p>
                </div>
                <p className="mt-6 pt-4 border-t border-white/15 text-xs font-bold text-white/90">
                  Online enquiries are accepted 24/7 via the form.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#10A9A5]">
                HOW WE HELP
              </span>
              <h3 className="text-2xl font-extrabold text-[#103D59] font-heading mt-1 mb-5">
                Why Contact <span className="text-[#2864B0]">ePathshala?</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-6 gap-3.5">
                {WHY_CONTACT.map((item, idx) => (
                  <div
                    key={item.title}
                    style={{ transitionDelay: officeVisible ? `${80 + idx * 60}ms` : "0ms" }}
                    className={`group rounded-2xl p-4 border transition-all duration-400 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:opacity-100 ${
                      officeVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                    } ${item.style}`}
                  >
                    <div className="flex items-center gap-2.5 mb-1.5">
                      {item.icon}
                      <h4 className="text-sm font-extrabold text-[#103D59] font-heading">
                        {item.title}
                      </h4>
                    </div>
                    <p className="text-xs text-[#475569] font-body leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </SectionContainer>

      {/* SECTION 5 — Final CTA */}
      <section className="py-14 md:py-20 border-t border-gray-100 bg-[#F1F6FC] overflow-x-clip">
        <SectionContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 text-center lg:text-left">
              <span className="inline-block text-xs font-bold tracking-[0.22em] uppercase text-[#10A9A5]">
                GET IN TOUCH
              </span>
              <h2 className="section-heading text-2xl sm:text-3xl md:text-4xl leading-tight mt-2 text-[#103D59]">
                <TextRevealWords text="HAVE MORE QUESTIONS?" delayStepMs={45} />{" "}
                <span className="text-[#2864B0]">
                  <TextRevealWords text="WE'RE JUST A MESSAGE AWAY." delayStepMs={45} />
                </span>
              </h2>
              <p className="text-sm md:text-base text-[#475569] leading-relaxed font-body mt-3 max-w-xl mx-auto lg:mx-0">
                Connect with ePathshala and let us help you find the information you need.
              </p>
              <div className="mt-6 flex flex-wrap justify-center lg:justify-start gap-4">
                <a
                  href="#contact-form"
                  className="group inline-flex items-center gap-2 bg-[#FFC400] hover:bg-[#FFB300] text-[#103D59] font-heading font-extrabold text-xs sm:text-sm uppercase tracking-wider px-7 py-3.5 rounded-full shadow-sm transition-all duration-300"
                >
                  <span>Send an Enquiry</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </a>
                <a
                  href="tel:+917887889306"
                  className="inline-flex items-center gap-2 bg-white hover:bg-[#F8FAFC] text-[#103D59] border border-gray-300 font-heading font-bold text-xs sm:text-sm uppercase tracking-wider px-6 py-3.5 rounded-full transition-colors duration-300"
                >
                  <Phone className="w-4 h-4 text-[#2864B0]" aria-hidden="true" />
                  <span>Call Us</span>
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div
                  className="absolute -inset-2 rounded-[36px_14px_36px_14px] border-2 border-[#10A9A5]/30 rotate-1 pointer-events-none"
                  aria-hidden="true"
                />
                <div className="relative rounded-[32px_12px_32px_12px] overflow-hidden shadow-md border-2 border-white">
                  <div className="group relative h-[240px] sm:h-[280px] w-full overflow-hidden">
                    <Image
                      src="/images/heroimages.webp"
                      alt="Students celebrating their achievement together"
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover object-[center_20%] transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SectionContainer>
      </section>
    </main>
  );
}
