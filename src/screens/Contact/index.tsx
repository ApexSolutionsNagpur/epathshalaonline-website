"use client";

import React, { useState } from "react";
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
  Laptop,
  Users,
} from "lucide-react";
import SectionContainer from "@/components/SectionContainer";
import { MotionReveal } from "@/components/ui/MotionPrimitives";
import { TextRevealWords } from "@/components/ui/InteractiveEffects";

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
    accent: "#1E5AA8",
  },
  {
    name: "Academic Department",
    purpose: "Curriculum structure, NEP 2020 alignment, classes, and assessments.",
    category: "Academic Information",
    icon: <BookOpen className="w-5 h-5" aria-hidden="true" />,
    accent: "#00A8A8",
  },
  {
    name: "General Administration",
    purpose: "General school enquiries, parent communication, and feedback.",
    category: "General Enquiry",
    icon: <Users className="w-5 h-5" aria-hidden="true" />,
    accent: "#0B3C5D",
  },
  {
    name: "Technical Support",
    purpose: "Online classroom access, recorded sessions, and platform assistance.",
    category: "Technical Support",
    icon: <Laptop className="w-5 h-5" aria-hidden="true" />,
    accent: "#FFC107",
  },
];

const WHY_CONTACT = [
  {
    title: "Admission Guidance",
    desc: "Step-by-step assistance for Grades 1 to 10 admissions and documentation.",
  },
  {
    title: "Academic Information",
    desc: "Clarity on our CBSE-aligned curriculum, timetable, and teaching methodology.",
  },
  {
    title: "Student Support",
    desc: "Dedicated mentor and parent communication for a smooth learning journey.",
  },
  {
    title: "School Programs",
    desc: "Details on AIRoboticsShala, ArtShala, DanceShala, and SportsShala.",
  },
  {
    title: "Technical Assistance",
    desc: "Help with live classes, recorded revision, and digital learning tools.",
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
      {/* 1. Contact Hero Section */}
      <section className="py-12 md:py-16 border-b border-gray-100 overflow-x-clip">
        <SectionContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 text-center lg:text-left">
              <MotionReveal direction="up" distance={14}>
                <span className="inline-block text-xs font-bold tracking-[0.22em] uppercase text-[#00A8A8]">
                  WE&apos;RE HERE TO HELP
                </span>
                <h1 className="section-heading text-3xl sm:text-4xl md:text-5xl leading-tight mt-2">
                  <TextRevealWords text="Let's Start a" delayStepMs={45} />{" "}
                  <span className="text-[#1E5AA8]">
                    <TextRevealWords text="Conversation" delayStepMs={50} />
                  </span>
                </h1>
                <p className="text-sm md:text-base text-[#475569] leading-relaxed font-body mt-4 max-w-xl mx-auto lg:mx-0">
                  Have a question, need assistance, or want to learn more about ePathshala? We&apos;d love to hear from you.
                </p>
                <div className="mt-6 flex flex-wrap justify-center lg:justify-start gap-4">
                  <a
                    href="#contact-form"
                    className="group inline-flex items-center gap-2 bg-[#FFC107] hover:bg-[#FFB300] text-[#0B3C5D] font-heading font-extrabold text-xs sm:text-sm uppercase tracking-wider px-7 py-3.5 rounded-full shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <span>Send an Enquiry</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </a>
                  <a
                    href="tel:+917887889306"
                    className="inline-flex items-center gap-2 bg-white hover:bg-[#F8FAFC] text-[#0B3C5D] border border-[#CBD5E1] font-heading font-bold text-xs sm:text-sm uppercase tracking-wider px-6 py-3.5 rounded-full transition-all duration-300"
                  >
                    <Phone className="w-4 h-4 text-[#1E5AA8]" aria-hidden="true" />
                    <span>Contact Us</span>
                  </a>
                </div>
              </MotionReveal>
            </div>
            <div className="lg:col-span-6">
              <MotionReveal direction="up" distance={18} delay={100}>
                <div className="relative rounded-[36px_16px_36px_16px] overflow-hidden shadow-lg border-4 border-white">
                  <div className="relative h-[260px] sm:h-[320px] w-full">
                    <Image
                      src="/images/academics-hero-classroom.jpg"
                      alt="ePathshala teacher and students learning together"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-[right_20%]"
                      priority
                    />
                  </div>
                </div>
              </MotionReveal>
            </div>
          </div>
        </SectionContainer>
      </section>

      <SectionContainer>
        {/* 2. Contact Information & 3. Contact Enquiry Form */}
        <section id="contact-form" className="py-12 md:py-16 border-b border-gray-100 scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left: Contact Information */}
            <div className="lg:col-span-5 space-y-4">
              <MotionReveal direction="up" distance={14}>
                <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#00A8A8]">
                  DIRECT CHANNELS
                </span>
                <h2 className="section-heading text-2xl sm:text-3xl mt-1">
                  Contact <span className="text-[#1E5AA8]">Information</span>
                </h2>
                <p className="text-sm text-[#5F6675] mt-2 leading-relaxed font-body">
                  Reach our admissions and support team directly by phone or WhatsApp, or send us an enquiry using the form.
                </p>
              </MotionReveal>

              <a
                href="tel:+917887889306"
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#F8FAFC] border border-gray-200/80 hover:border-[#1E5AA8] transition-colors"
              >
                <span className="w-11 h-11 rounded-xl bg-[#1E5AA8] text-white flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#00A8A8]">Phone</span>
                  <p className="text-base font-extrabold text-[#0B3C5D]">+91 7887889306</p>
                </div>
              </a>

              <a
                href="https://wa.me/917887889306?text=Hello%20ePathshala%2C%20I%20would%20like%20to%20enquire%20about%20admissions."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#F8FAFC] border border-gray-200/80 hover:border-[#00A8A8] transition-colors"
              >
                <span className="w-11 h-11 rounded-xl bg-[#25D366] text-white flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#00A8A8]">WhatsApp</span>
                  <p className="text-base font-extrabold text-[#0B3C5D]">Chat on WhatsApp</p>
                </div>
              </a>

              <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#F8FAFC] border border-gray-200/80">
                <span className="w-11 h-11 rounded-xl bg-[#0B3C5D] text-white flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#00A8A8]">Email Enquiries</span>
                  <p className="text-sm text-[#475569] mt-0.5 font-body">
                    Submit your email in the enquiry form and our team will reply directly.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#F8FAFC] border border-gray-200/80">
                <span className="w-11 h-11 rounded-xl bg-[#FFC107] text-[#0B3C5D] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#00A8A8]">School Mode &amp; Office</span>
                  <p className="text-sm text-[#475569] mt-0.5 font-body">
                    Online CBSE School (Grades 1–10). Call +91 7887889306 for administrative office details.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Contact Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-gray-200 bg-[#F8FAFC] p-6 sm:p-8 shadow-sm">
                <h3 className="text-xl font-extrabold text-[#0B3C5D] font-heading mb-1">
                  Send Us an Enquiry
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] mb-6 font-body">
                  Fill in your details below and our team will get back to you.
                </p>

                {status === "success" ? (
                  <div className="text-center py-10">
                    <CheckCircle2 className="w-12 h-12 text-[#00A8A8] mx-auto mb-3" />
                    <h4 className="text-lg font-extrabold text-[#0B3C5D] font-heading">
                      Enquiry Sent Successfully
                    </h4>
                    <p className="text-sm text-[#475569] mt-2 max-w-md mx-auto font-body">
                      Thank you for contacting ePathshala. Our team will reach out to you soon.
                    </p>
                    <button
                      type="button"
                      onClick={() => setStatus("idle")}
                      className="mt-6 inline-flex items-center gap-2 bg-[#0B3C5D] text-white font-heading font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-name" className="block text-xs font-bold text-[#0B3C5D] mb-1">
                          Full Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-[#0B3C5D] focus:outline-none focus:border-[#1E5AA8]"
                          placeholder="Your full name"
                        />
                        {fieldErrors.name && <p className="text-xs text-red-600 mt-1">{fieldErrors.name}</p>}
                      </div>
                      <div>
                        <label htmlFor="contact-email" className="block text-xs font-bold text-[#0B3C5D] mb-1">
                          Email Address *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-[#0B3C5D] focus:outline-none focus:border-[#1E5AA8]"
                          placeholder="you@example.com"
                        />
                        {fieldErrors.email && <p className="text-xs text-red-600 mt-1">{fieldErrors.email}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-phone" className="block text-xs font-bold text-[#0B3C5D] mb-1">
                          Mobile Number *
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-[#0B3C5D] focus:outline-none focus:border-[#1E5AA8]"
                          placeholder="10-digit mobile number"
                        />
                        {fieldErrors.phone && <p className="text-xs text-red-600 mt-1">{fieldErrors.phone}</p>}
                      </div>
                      <div>
                        <label htmlFor="contact-role" className="block text-xs font-bold text-[#0B3C5D] mb-1">
                          I am a
                        </label>
                        <select
                          id="contact-role"
                          value={form.role}
                          onChange={(e) => setForm({ ...form, role: e.target.value })}
                          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-[#0B3C5D] focus:outline-none focus:border-[#1E5AA8]"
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
                        <label htmlFor="contact-type" className="block text-xs font-bold text-[#0B3C5D] mb-1">
                          Enquiry Type
                        </label>
                        <select
                          id="contact-type"
                          value={form.enquiryType}
                          onChange={(e) => setForm({ ...form, enquiryType: e.target.value })}
                          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-[#0B3C5D] focus:outline-none focus:border-[#1E5AA8]"
                        >
                          {ENQUIRY_TYPES.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="contact-subject" className="block text-xs font-bold text-[#0B3C5D] mb-1">
                          Subject *
                        </label>
                        <input
                          id="contact-subject"
                          type="text"
                          value={form.subject}
                          onChange={(e) => setForm({ ...form, subject: e.target.value })}
                          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-[#0B3C5D] focus:outline-none focus:border-[#1E5AA8]"
                          placeholder="Brief subject"
                        />
                        {fieldErrors.subject && <p className="text-xs text-red-600 mt-1">{fieldErrors.subject}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label htmlFor="contact-student" className="block text-xs font-bold text-[#0B3C5D] mb-1">
                          Student Name (optional)
                        </label>
                        <input
                          id="contact-student"
                          type="text"
                          value={form.studentName}
                          onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-[#0B3C5D] focus:outline-none focus:border-[#1E5AA8]"
                          placeholder="Optional"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-grade" className="block text-xs font-bold text-[#0B3C5D] mb-1">
                          Class / Grade (optional)
                        </label>
                        <input
                          id="contact-grade"
                          type="text"
                          value={form.grade}
                          onChange={(e) => setForm({ ...form, grade: e.target.value })}
                          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-[#0B3C5D] focus:outline-none focus:border-[#1E5AA8]"
                          placeholder="e.g. Grade 5"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-method" className="block text-xs font-bold text-[#0B3C5D] mb-1">
                          Preferred Contact
                        </label>
                        <select
                          id="contact-method"
                          value={form.preferredContact}
                          onChange={(e) => setForm({ ...form, preferredContact: e.target.value })}
                          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-[#0B3C5D] focus:outline-none focus:border-[#1E5AA8]"
                        >
                          <option value="Phone">Phone</option>
                          <option value="WhatsApp">WhatsApp</option>
                          <option value="Email">Email</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label htmlFor="contact-message" className="block text-xs font-bold text-[#0B3C5D]">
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
                        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-[#0B3C5D] focus:outline-none focus:border-[#1E5AA8]"
                        placeholder="How can we help you?"
                      />
                      {fieldErrors.message && <p className="text-xs text-red-600 mt-1">{fieldErrors.message}</p>}
                    </div>

                    {submitError && <p className="text-xs text-red-600">{submitError}</p>}

                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="inline-flex items-center gap-2 bg-[#FFC107] hover:bg-[#FFB300] disabled:opacity-60 text-[#0B3C5D] font-heading font-extrabold text-xs sm:text-sm uppercase tracking-wider px-8 py-3.5 rounded-full shadow-sm hover:shadow-md transition-all"
                    >
                      <span>{status === "loading" ? "Sending..." : "Submit Enquiry"}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Department-wise Contact / Support */}
        <section className="py-12 md:py-16 border-b border-gray-100">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <MotionReveal direction="up" distance={14}>
              <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#00A8A8]">
                DEPARTMENT SUPPORT
              </span>
              <h2 className="section-heading text-2xl sm:text-3xl md:text-4xl mt-2">
                REACH THE RIGHT <span className="text-[#1E5AA8]">DEPARTMENT</span>
              </h2>
              <div className="w-20 h-1 bg-[#FFC107] mx-auto mt-4 rounded-full" />
            </MotionReveal>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DEPARTMENTS.map((dept, idx) => (
              <MotionReveal key={dept.name} direction="up" distance={16} delay={idx * 60}>
                <div className="h-full rounded-2xl p-5 border border-gray-200/80 bg-white shadow-sm flex flex-col justify-between">
                  <div>
                    <span
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-white mb-3"
                      style={{ backgroundColor: dept.accent }}
                    >
                      {dept.icon}
                    </span>
                    <h3 className="text-base font-extrabold text-[#0B3C5D] font-heading">{dept.name}</h3>
                    <p className="text-xs sm:text-sm text-[#475569] mt-1.5 font-body">{dept.purpose}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => selectDepartment(dept.category)}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1E5AA8] hover:text-[#0B3C5D] cursor-pointer"
                  >
                    Enquire Now <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </MotionReveal>
            ))}
          </div>
        </section>

        {/* 5. Office Hours & 6. Why Contact ePathshala */}
        <section className="py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5">
              <MotionReveal direction="up" distance={14}>
                <div className="h-full rounded-3xl p-6 sm:p-8 bg-[#F4F8FF] border border-[#DCE8F5]">
                  <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#1E5AA8]">
                    OFFICE HOURS
                  </span>
                  <h3 className="text-2xl font-extrabold text-[#0B3C5D] font-heading mt-2 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-[#00A8A8]" aria-hidden="true" />
                    Support Availability
                  </h3>
                  <p className="text-sm text-[#475569] mt-3 leading-relaxed font-body">
                    Our admission and support team is available to assist parents and students. Please call{" "}
                    <a href="tel:+917887889306" className="font-bold text-[#1E5AA8] underline">
                      +91 7887889306
                    </a>{" "}
                    or submit the enquiry form anytime for a callback.
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#DCE8F5] flex items-center gap-2 text-xs font-bold text-[#0B3C5D]">
                    <Headphones className="w-4 h-4 text-[#00A8A8]" aria-hidden="true" />
                    <span>Online enquiries are accepted 24/7 via the form.</span>
                  </div>
                </div>
              </MotionReveal>
            </div>

            <div className="lg:col-span-7">
              <MotionReveal direction="up" distance={14} delay={80}>
                <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#00A8A8]">
                  HOW WE HELP
                </span>
                <h3 className="text-2xl font-extrabold text-[#0B3C5D] font-heading mt-1">
                  Why Contact <span className="text-[#1E5AA8]">ePathshala?</span>
                </h3>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {WHY_CONTACT.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl p-4 border border-gray-200/80 bg-white"
                    >
                      <h4 className="text-sm font-extrabold text-[#0B3C5D] font-heading">{item.title}</h4>
                      <p className="text-xs text-[#475569] mt-1 font-body">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </MotionReveal>
            </div>
          </div>
        </section>

      </SectionContainer>

      {/* 8. Final CTA Section */}
      <section className="py-12 md:py-16 border-t border-gray-100 bg-white overflow-x-clip">
        <SectionContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 text-center lg:text-left">
              <MotionReveal direction="up" distance={14}>
                <span className="inline-block text-xs font-bold tracking-[0.22em] uppercase text-[#00A8A8]">
                  GET IN TOUCH
                </span>
                <h2 className="section-heading text-2xl sm:text-3xl md:text-4xl leading-tight mt-2">
                  HAVE MORE QUESTIONS?{" "}
                  <span className="text-[#1E5AA8]">WE&apos;RE JUST A MESSAGE AWAY.</span>
                </h2>
                <p className="text-sm md:text-base text-[#475569] leading-relaxed font-body mt-3 max-w-xl mx-auto lg:mx-0">
                  Connect with ePathshala and let us help you find the information you need.
                </p>
                <div className="mt-6 flex flex-wrap justify-center lg:justify-start gap-4">
                  <a
                    href="#contact-form"
                    className="group inline-flex items-center gap-2 bg-[#FFC107] hover:bg-[#FFB300] text-[#0B3C5D] font-heading font-extrabold text-xs sm:text-sm uppercase tracking-wider px-7 py-3.5 rounded-full shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <span>Send an Enquiry</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </a>
                  <a
                    href="tel:+917887889306"
                    className="inline-flex items-center gap-2 bg-white hover:bg-[#F8FAFC] text-[#0B3C5D] border border-[#CBD5E1] font-heading font-bold text-xs sm:text-sm uppercase tracking-wider px-6 py-3.5 rounded-full transition-all duration-300"
                  >
                    <Phone className="w-4 h-4 text-[#1E5AA8]" aria-hidden="true" />
                    <span>Call Us</span>
                  </a>
                </div>
              </MotionReveal>
            </div>
            <div className="lg:col-span-5">
              <MotionReveal direction="up" distance={18} delay={100}>
                <div className="relative mx-auto max-w-md lg:max-w-none">
                  <div
                    className="absolute -inset-2 rounded-[36px_14px_36px_14px] border-2 border-[#00A8A8]/25 rotate-1 pointer-events-none"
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
              </MotionReveal>
            </div>
          </div>
        </SectionContainer>
      </section>
    </main>
  );
}
