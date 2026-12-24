"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  BookOpen,
  Users,
  Laptop,
  Award,
  FileText,
  Upload,
  X,
  Phone,
  Calendar,
  ShieldCheck,
  Sparkles,
  GraduationCap,
  ClipboardCheck,
} from "lucide-react";
import SectionContainer from "@/components/SectionContainer";
import { MotionReveal } from "@/components/ui/MotionPrimitives";
import { TextRevealWords } from "@/components/ui/InteractiveEffects";

const WHY_CHOOSE = [
  {
    title: "Quality Education",
    desc: "Structured CBSE-aligned curriculum for Grades 1 to 10 focused on conceptual clarity.",
    icon: <BookOpen className="w-5 h-5" aria-hidden="true" />,
    accent: "#1E5AA8",
  },
  {
    title: "Experienced Educators",
    desc: "Dedicated teachers and mentors guiding every learner with personal attention.",
    icon: <Users className="w-5 h-5" aria-hidden="true" />,
    accent: "#00A8A8",
  },
  {
    title: "Interactive Learning",
    desc: "Live interactive classes paired with recorded sessions for flexible revision.",
    icon: <Sparkles className="w-5 h-5" aria-hidden="true" />,
    accent: "#FFC107",
  },
  {
    title: "Technology-Enabled Education",
    desc: "Digital classrooms and structured learning tools designed for modern students.",
    icon: <Laptop className="w-5 h-5" aria-hidden="true" />,
    accent: "#0B3C5D",
  },
  {
    title: "Holistic Development",
    desc: "Balanced focus on academics alongside arts, dance, robotics, and sports.",
    icon: <Award className="w-5 h-5" aria-hidden="true" />,
    accent: "#1E5AA8",
  },
  {
    title: "Student-Centred Learning",
    desc: "Supportive environment tailored to help each student build confidence.",
    icon: <GraduationCap className="w-5 h-5" aria-hidden="true" />,
    accent: "#00A8A8",
  },
];

const ADMISSION_STEPS = [
  {
    step: "01",
    title: "Explore the School",
    desc: "Review our Grades 1–10 academic approach, curriculum stages, and co-curricular programs.",
  },
  {
    step: "02",
    title: "Submit Admission Enquiry",
    desc: "Share your child's grade and parent contact details so our team can assist you.",
  },
  {
    step: "03",
    title: "Complete the Application Form",
    desc: "Fill in student, parent/guardian, and academic details in the multi-step form below.",
  },
  {
    step: "04",
    title: "Submit Required Documents",
    desc: "Prepare and share the required verification documents as guided by the admission team.",
  },
  {
    step: "05",
    title: "School Review / Interaction",
    desc: "Our admission team reviews the application and schedules an interaction if applicable.",
  },
  {
    step: "06",
    title: "Admission Confirmation",
    desc: "Receive official confirmation from the school once review and verification are complete.",
  },
  {
    step: "07",
    title: "Fee Payment and Enrollment",
    desc: "Complete applicable fee formalities to confirm enrollment and begin classes.",
  },
];

const REQUIRED_DOCUMENTS = [
  {
    title: "Student's Birth Certificate",
    why: "Used to verify the student's date of birth and legal name.",
    status: "Verify with school",
  },
  {
    title: "Previous Academic Report Card",
    why: "Helps understand the student's prior grade completion and academic readiness.",
    status: "If applicable",
  },
  {
    title: "Transfer Certificate (TC)",
    why: "Required for students transferring from another recognised school.",
    status: "Where applicable",
  },
  {
    title: "Passport-Size Student Photographs",
    why: "Used for student profile and school administrative records.",
    status: "Verify with school",
  },
  {
    title: "Parent / Guardian Identity Proof",
    why: "Verifies parent/guardian identity for official school communication.",
    status: "Verify with school",
  },
  {
    title: "Address Proof",
    why: "Confirms residential address for school records.",
    status: "Verify with school",
  },
  {
    title: "Previous School Details",
    why: "Provides context on the student's earlier schooling.",
    status: "Where applicable",
  },
  {
    title: "Caste Certificate (if applicable)",
    why: "Submitted only where applicable under official school/board norms.",
    status: "If applicable",
  },
];

const GRADES_LIST = Array.from({ length: 10 }, (_, i) => `Grade ${i + 1}`);
const ALLOWED_EXTENSIONS = [".pdf", ".jpg", ".jpeg", ".png"];
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB

export default function AdmissionsScreen() {
  const [step, setStep] = useState<number>(1);
  const [form, setForm] = useState({
    studentName: "",
    dob: "",
    gender: "",
    grade: "Grade 1",
    previousSchool: "",
    parentName: "",
    relationship: "Parent",
    phone: "",
    altPhone: "",
    email: "",
    address: "",
    session: "2026–2027",
    previousAcademicInfo: "",
    message: "",
    consent: false,
  });
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [submitError, setSubmitError] = useState("");

  const validateStep = (currentStep: number): boolean => {
    const errors: Record<string, string> = {};
    if (currentStep === 1) {
      if (!form.studentName.trim()) errors.studentName = "Student full name is required.";
      if (!form.dob) errors.dob = "Date of birth is required.";
      if (!form.gender) errors.gender = "Please select gender.";
      if (!form.grade) errors.grade = "Please select a grade.";
    } else if (currentStep === 2) {
      if (!form.parentName.trim()) errors.parentName = "Parent/Guardian name is required.";
      const cleanPhone = form.phone.replace(/\D/g, "");
      if (!cleanPhone || cleanPhone.length < 10) {
        errors.phone = "Enter a valid 10-digit mobile number.";
      }
      if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        errors.email = "Enter a valid email address.";
      }
      if (!form.address.trim()) errors.address = "Residential address is required.";
    } else if (currentStep === 5) {
      if (!form.consent) errors.consent = "Please confirm the declaration before submitting.";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((s) => Math.min(s + 1, 5));
    }
  };

  const handleBack = () => {
    setFieldErrors({});
    setStep((s) => Math.max(s - 1, 1));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError("");
    const selected = Array.from(e.target.files || []);
    const valid: File[] = [];
    for (const file of selected) {
      const lower = file.name.toLowerCase();
      const hasValidExt = ALLOWED_EXTENSIONS.some((ext) => lower.endsWith(ext));
      if (!hasValidExt) {
        setFileError(`"${file.name}" is not supported. Allowed: PDF, JPG, PNG.`);
        continue;
      }
      if (file.size > MAX_FILE_SIZE_BYTES) {
        setFileError(`"${file.name}" exceeds the 5MB size limit.`);
        continue;
      }
      valid.push(file);
    }
    if (valid.length > 0) {
      setFiles((prev) => [...prev, ...valid]);
    }
    e.target.value = "";
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "loading") return;
    if (!validateStep(5)) return;

    setStatus("loading");
    setSubmitError("");
    try {
      const docNames = files.map((f) => f.name).join(", ");
      const notes = [
        `Student: ${form.studentName} (DOB: ${form.dob}, Gender: ${form.gender})`,
        `Session: ${form.session}`,
        `Relationship: ${form.relationship}`,
        form.altPhone ? `Alt Phone: ${form.altPhone}` : "",
        `Address: ${form.address}`,
        form.previousSchool ? `Previous School: ${form.previousSchool}` : "",
        form.previousAcademicInfo ? `Academic Info: ${form.previousAcademicInfo}` : "",
        docNames ? `Selected Documents: ${docNames}` : "",
        form.message ? `Message: ${form.message}` : "",
      ]
        .filter(Boolean)
        .join(" | ");

      const res = await fetch("/api/leads/capture", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.parentName,
          email: form.email,
          phone: form.phone,
          grade: form.grade,
          source: "admissions-page",
          notes,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData?.message || "Submission failed");
      }

      setStatus("success");
    } catch (err) {
      setStatus("error");
      setSubmitError(
        err instanceof Error && err.message !== "Submission failed"
          ? err.message
          : "Unable to submit right now. Please call or WhatsApp +91 7887889306."
      );
    }
  };

  return (
    <main className="bg-white">
      {/* 1. Admission Hero Section */}
      <section className="py-12 md:py-16 border-b border-gray-100 overflow-x-clip">
        <SectionContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 text-center lg:text-left">
              <MotionReveal direction="up" distance={14}>
                <span className="inline-block text-xs font-bold tracking-[0.22em] uppercase text-[#00A8A8]">
                  ADMISSIONS · GRADES 1 TO 10
                </span>
                <h1 className="section-heading text-3xl sm:text-4xl md:text-5xl leading-tight mt-2">
                  <TextRevealWords text="Begin Your Child's Journey" delayStepMs={45} />{" "}
                  <span className="text-[#1E5AA8]">
                    <TextRevealWords text="Towards a Brighter Future" delayStepMs={50} />
                  </span>
                </h1>
                <p className="text-sm md:text-base text-[#475569] leading-relaxed font-body mt-4 max-w-xl mx-auto lg:mx-0">
                  Welcome to ePathshala Online CBSE School. Explore our transparent admission process for Grades 1 to 10 and submit your enquiry or application online.
                </p>
                <div className="mt-6 flex flex-wrap justify-center lg:justify-start gap-4">
                  <a
                    href="#admission-form"
                    className="group inline-flex items-center gap-2 bg-[#FFC107] hover:bg-[#FFB300] text-[#0B3C5D] font-heading font-extrabold text-xs sm:text-sm uppercase tracking-wider px-7 py-3.5 rounded-full shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <span>Apply for Admission</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-white hover:bg-[#F8FAFC] text-[#0B3C5D] border border-[#CBD5E1] font-heading font-bold text-xs sm:text-sm uppercase tracking-wider px-6 py-3.5 rounded-full transition-all duration-300"
                  >
                    <span>Enquire Now</span>
                  </Link>
                </div>
              </MotionReveal>
            </div>
            <div className="lg:col-span-6">
              <MotionReveal direction="up" distance={18} delay={100}>
                <div className="relative rounded-[40px_16px_40px_16px] overflow-hidden shadow-lg border-4 border-white">
                  <div className="relative h-[280px] sm:h-[340px] w-full">
                    <Image
                      src="/images/academics-hero-classroom.jpg"
                      alt="Indian students and teacher in an ePathshala classroom"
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
        {/* 2. Why Choose ePathshala? */}
        <section className="py-12 md:py-16 border-b border-gray-100">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <MotionReveal direction="up" distance={14}>
              <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#00A8A8]">
                WHY CHOOSE EPATHSHALA
              </span>
              <h2 className="section-heading text-2xl sm:text-3xl md:text-4xl mt-2">
                LEARNING BUILT FOR <span className="text-[#1E5AA8]">EVERY STUDENT</span>
              </h2>
              <div className="w-20 h-1 bg-[#FFC107] mx-auto mt-4 rounded-full" />
            </MotionReveal>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE.map((item, idx) => (
              <MotionReveal key={item.title} direction="up" distance={16} delay={idx * 60}>
                <div className="h-full rounded-2xl p-6 border border-gray-200/80 bg-white shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                  <span
                    className="w-11 h-11 rounded-xl flex items-center justify-center text-white mb-4"
                    style={{ backgroundColor: item.accent }}
                  >
                    {item.icon}
                  </span>
                  <h3 className="text-lg font-extrabold text-[#0B3C5D] font-heading">{item.title}</h3>
                  <p className="text-sm text-[#475569] mt-2 leading-relaxed font-body">{item.desc}</p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </section>

        {/* 3. Admission Overview */}
        <section className="py-12 md:py-16 border-b border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <MotionReveal direction="up" distance={14}>
                <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#00A8A8]">
                  ADMISSION OVERVIEW
                </span>
                <h2 className="section-heading text-2xl sm:text-3xl mt-2">
                  GRADES 1 TO 10 <span className="text-[#1E5AA8]">ADMISSIONS</span>
                </h2>
                <p className="text-sm md:text-base text-[#475569] mt-3 leading-relaxed font-body">
                  ePathshala welcomes applications for Grades 1 to 10. Our admission team guides parents through grade placement, documentation, and enrollment formalities.
                </p>
                <div className="mt-5 flex items-center gap-3 text-sm font-bold text-[#0B3C5D]">
                  <Phone className="w-4 h-4 text-[#00A8A8]" aria-hidden="true" />
                  <span>Admission Helpline: +91 7887889306</span>
                </div>
              </MotionReveal>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: "Grades Offered", value: "Grade 1 to Grade 10" },
                { label: "Who Can Apply", value: "New & transferring students" },
                { label: "Application Mode", value: "Online Form / Helpline" },
                { label: "Admission Support", value: "Dedicated parent guidance" },
              ].map((card, idx) => (
                <MotionReveal key={card.label} direction="up" distance={14} delay={idx * 60}>
                  <div className="rounded-2xl p-5 bg-[#F8FAFC] border border-gray-200/80">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#00A8A8]">
                      {card.label}
                    </span>
                    <p className="text-base font-extrabold text-[#0B3C5D] font-heading mt-1">
                      {card.value}
                    </p>
                  </div>
                </MotionReveal>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Admission Process — Step-by-Step Journey */}
        <section className="py-12 md:py-16 border-b border-gray-100">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <MotionReveal direction="up" distance={14}>
              <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#00A8A8]">
                STEP-BY-STEP JOURNEY
              </span>
              <h2 className="section-heading text-2xl sm:text-3xl md:text-4xl mt-2">
                ADMISSION <span className="text-[#1E5AA8]">PROCESS</span>
              </h2>
              <p className="text-sm text-[#5F6675] mt-2">
                Submission of an application initiates the review process and does not automatically guarantee admission.
              </p>
              <div className="w-20 h-1 bg-[#FFC107] mx-auto mt-4 rounded-full" />
            </MotionReveal>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ADMISSION_STEPS.map((item, idx) => (
              <MotionReveal key={item.step} direction="up" distance={16} delay={idx * 60}>
                <div className="h-full rounded-2xl p-5 border border-gray-200/80 bg-white shadow-sm hover:border-[#1E5AA8]/50 transition-all duration-300">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#0B3C5D] text-[#FFC107] text-xs font-extrabold font-heading">
                    {item.step}
                  </span>
                  <h3 className="text-base font-extrabold text-[#0B3C5D] font-heading mt-3">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] mt-2 leading-relaxed font-body">
                    {item.desc}
                  </p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </section>

        {/* 5. Eligibility Criteria & 6. Required Documents */}
        <section className="py-12 md:py-16 border-b border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Eligibility */}
            <div className="lg:col-span-5">
              <MotionReveal direction="up" distance={14}>
                <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#00A8A8]">
                  ELIGIBILITY CRITERIA
                </span>
                <h2 className="section-heading text-2xl sm:text-3xl mt-2">
                  WHO CAN <span className="text-[#1E5AA8]">APPLY?</span>
                </h2>
                <div className="mt-5 space-y-4">
                  <div className="rounded-2xl p-4 bg-[#F4F8FF] border border-[#DCE8F5]">
                    <h3 className="text-sm font-extrabold text-[#0B3C5D] font-heading">
                      Class-Wise Eligibility
                    </h3>
                    <p className="text-xs sm:text-sm text-[#475569] mt-1 font-body">
                      Admissions are open for Grades 1 to 10 based on successful completion of the previous grade.
                    </p>
                  </div>
                  <div className="rounded-2xl p-4 bg-[#FFFDF2] border border-[#FEF08A]">
                    <h3 className="text-sm font-extrabold text-[#0B3C5D] font-heading">
                      Age &amp; Transfer Requirements
                    </h3>
                    <p className="text-xs sm:text-sm text-[#475569] mt-1 font-body">
                      Age criteria and transfer formalities follow applicable school norms. Please contact our admission team for exact grade-specific details.
                    </p>
                  </div>
                </div>
              </MotionReveal>
            </div>

            {/* Required Documents */}
            <div className="lg:col-span-7">
              <MotionReveal direction="up" distance={14} delay={80}>
                <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#00A8A8]">
                  DOCUMENT CHECKLIST
                </span>
                <h2 className="section-heading text-2xl sm:text-3xl mt-2">
                  REQUIRED <span className="text-[#1E5AA8]">DOCUMENTS</span>
                </h2>
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {REQUIRED_DOCUMENTS.map((doc) => (
                    <div
                      key={doc.title}
                      className="rounded-xl p-4 border border-gray-200/80 bg-white flex items-start gap-3"
                    >
                      <FileText className="w-4 h-4 text-[#1E5AA8] shrink-0 mt-1" aria-hidden="true" />
                      <div>
                        <h3 className="text-sm font-bold text-[#0B3C5D] font-heading">{doc.title}</h3>
                        <p className="text-xs text-[#475569] mt-0.5 font-body">{doc.why}</p>
                        <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#00A8A8] mt-1">
                          {doc.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </MotionReveal>
            </div>
          </div>
        </section>

        {/* 7. Multi-Step Admission Enquiry / Application Form */}
        <section id="admission-form" className="py-12 md:py-16 border-b border-gray-100 scroll-mt-24">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <MotionReveal direction="up" distance={14}>
                <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#00A8A8]">
                  ONLINE APPLICATION
                </span>
                <h2 className="section-heading text-2xl sm:text-3xl md:text-4xl mt-2">
                  ADMISSION <span className="text-[#1E5AA8]">APPLICATION FORM</span>
                </h2>
                <div className="w-20 h-1 bg-[#FFC107] mx-auto mt-4 rounded-full" />
              </MotionReveal>
            </div>

            {/* Step Indicator */}
            <div className="flex items-center justify-between mb-6 px-2">
              {["Student", "Parent", "Details", "Documents", "Review"].map((label, idx) => {
                const stepNum = idx + 1;
                const active = step === stepNum;
                const done = step > stepNum || status === "success";
                return (
                  <div key={label} className="flex flex-col items-center gap-1 flex-1">
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-extrabold transition-colors ${
                        done
                          ? "bg-[#00A8A8] text-white"
                          : active
                          ? "bg-[#0B3C5D] text-[#FFC107]"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {done ? <CheckCircle2 className="w-4 h-4" /> : stepNum}
                    </span>
                    <span className="text-[11px] font-bold text-[#0B3C5D] hidden sm:block">
                      {label}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="rounded-3xl border border-gray-200 bg-[#F8FAFC] p-6 sm:p-8 shadow-sm">
              {status === "success" ? (
                <div className="text-center py-8">
                  <CheckCircle2 className="w-12 h-12 text-[#00A8A8] mx-auto mb-3" />
                  <h3 className="text-xl font-extrabold text-[#0B3C5D] font-heading">
                    Application Submitted Successfully
                  </h3>
                  <p className="text-sm text-[#475569] mt-2 max-w-md mx-auto font-body">
                    Thank you for applying to ePathshala. Our admission team will review your details and contact you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("idle");
                      setStep(1);
                    }}
                    className="mt-6 inline-flex items-center gap-2 bg-[#0B3C5D] text-white font-heading font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full"
                  >
                    Submit Another Application
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  {step === 1 && (
                    <div className="space-y-4">
                      <h3 className="text-lg font-extrabold text-[#0B3C5D] font-heading">
                        Step 1 — Student Information
                      </h3>
                      <div>
                        <label className="block text-xs font-bold text-[#0B3C5D] mb-1">
                          Student Full Name *
                        </label>
                        <input
                          type="text"
                          value={form.studentName}
                          onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-[#0B3C5D] focus:outline-none focus:border-[#1E5AA8]"
                          placeholder="Enter student's full name"
                        />
                        {fieldErrors.studentName && (
                          <p className="text-xs text-red-600 mt-1">{fieldErrors.studentName}</p>
                        )}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-[#0B3C5D] mb-1">
                            Date of Birth *
                          </label>
                          <input
                            type="date"
                            value={form.dob}
                            onChange={(e) => setForm({ ...form, dob: e.target.value })}
                            className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-[#0B3C5D] focus:outline-none focus:border-[#1E5AA8]"
                          />
                          {fieldErrors.dob && (
                            <p className="text-xs text-red-600 mt-1">{fieldErrors.dob}</p>
                          )}
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-[#0B3C5D] mb-1">
                            Gender *
                          </label>
                          <select
                            value={form.gender}
                            onChange={(e) => setForm({ ...form, gender: e.target.value })}
                            className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-[#0B3C5D] focus:outline-none focus:border-[#1E5AA8]"
                          >
                            <option value="">Select gender</option>
                            <option value="Female">Female</option>
                            <option value="Male">Male</option>
                            <option value="Other">Other</option>
                          </select>
                          {fieldErrors.gender && (
                            <p className="text-xs text-red-600 mt-1">{fieldErrors.gender}</p>
                          )}
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-[#0B3C5D] mb-1">
                            Applying for Class / Grade *
                          </label>
                          <select
                            value={form.grade}
                            onChange={(e) => setForm({ ...form, grade: e.target.value })}
                            className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-[#0B3C5D] focus:outline-none focus:border-[#1E5AA8]"
                          >
                            {GRADES_LIST.map((g) => (
                              <option key={g} value={g}>
                                {g}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-[#0B3C5D] mb-1">
                            Previous School Name (optional)
                          </label>
                          <input
                            type="text"
                            value={form.previousSchool}
                            onChange={(e) => setForm({ ...form, previousSchool: e.target.value })}
                            className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-[#0B3C5D] focus:outline-none focus:border-[#1E5AA8]"
                            placeholder="If applicable"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-4">
                      <h3 className="text-lg font-extrabold text-[#0B3C5D] font-heading">
                        Step 2 — Parent / Guardian Information
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-[#0B3C5D] mb-1">
                            Parent / Guardian Name *
                          </label>
                          <input
                            type="text"
                            value={form.parentName}
                            onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                            className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-[#0B3C5D] focus:outline-none focus:border-[#1E5AA8]"
                            placeholder="Full name"
                          />
                          {fieldErrors.parentName && (
                            <p className="text-xs text-red-600 mt-1">{fieldErrors.parentName}</p>
                          )}
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-[#0B3C5D] mb-1">
                            Relationship with Student
                          </label>
                          <select
                            value={form.relationship}
                            onChange={(e) => setForm({ ...form, relationship: e.target.value })}
                            className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-[#0B3C5D] focus:outline-none focus:border-[#1E5AA8]"
                          >
                            <option value="Parent">Parent</option>
                            <option value="Guardian">Guardian</option>
                          </select>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-[#0B3C5D] mb-1">
                            Mobile Number *
                          </label>
                          <input
                            type="tel"
                            value={form.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                            className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-[#0B3C5D] focus:outline-none focus:border-[#1E5AA8]"
                            placeholder="10-digit mobile number"
                          />
                          {fieldErrors.phone && (
                            <p className="text-xs text-red-600 mt-1">{fieldErrors.phone}</p>
                          )}
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-[#0B3C5D] mb-1">
                            Alternate Mobile Number (optional)
                          </label>
                          <input
                            type="tel"
                            value={form.altPhone}
                            onChange={(e) => setForm({ ...form, altPhone: e.target.value })}
                            className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-[#0B3C5D] focus:outline-none focus:border-[#1E5AA8]"
                            placeholder="Optional"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0B3C5D] mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-[#0B3C5D] focus:outline-none focus:border-[#1E5AA8]"
                          placeholder="parent@example.com"
                        />
                        {fieldErrors.email && (
                          <p className="text-xs text-red-600 mt-1">{fieldErrors.email}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0B3C5D] mb-1">
                          Residential Address *
                        </label>
                        <textarea
                          rows={2}
                          value={form.address}
                          onChange={(e) => setForm({ ...form, address: e.target.value })}
                          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-[#0B3C5D] focus:outline-none focus:border-[#1E5AA8]"
                          placeholder="City, State, PIN"
                        />
                        {fieldErrors.address && (
                          <p className="text-xs text-red-600 mt-1">{fieldErrors.address}</p>
                        )}
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="space-y-4">
                      <h3 className="text-lg font-extrabold text-[#0B3C5D] font-heading">
                        Step 3 — Admission Details
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-[#0B3C5D] mb-1">
                            Academic Session
                          </label>
                          <select
                            value={form.session}
                            onChange={(e) => setForm({ ...form, session: e.target.value })}
                            className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-[#0B3C5D] focus:outline-none focus:border-[#1E5AA8]"
                          >
                            <option value="2026–2027">2026–2027</option>
                            <option value="2027–2028">2027–2028</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-[#0B3C5D] mb-1">
                            Applying Class
                          </label>
                          <input
                            type="text"
                            readOnly
                            value={form.grade}
                            className="w-full rounded-xl border border-gray-200 bg-gray-100 px-4 py-2.5 text-sm text-[#0B3C5D]"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0B3C5D] mb-1">
                          Previous Academic Information (optional)
                        </label>
                        <input
                          type="text"
                          value={form.previousAcademicInfo}
                          onChange={(e) =>
                            setForm({ ...form, previousAcademicInfo: e.target.value })
                          }
                          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-[#0B3C5D] focus:outline-none focus:border-[#1E5AA8]"
                          placeholder="Last completed grade / board"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0B3C5D] mb-1">
                          Additional Information / Message (optional)
                        </label>
                        <textarea
                          rows={3}
                          value={form.message}
                          onChange={(e) => setForm({ ...form, message: e.target.value })}
                          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-[#0B3C5D] focus:outline-none focus:border-[#1E5AA8]"
                          placeholder="Any questions or notes for the admission team"
                        />
                      </div>
                    </div>
                  )}

                  {step === 4 && (
                    <div className="space-y-4">
                      <h3 className="text-lg font-extrabold text-[#0B3C5D] font-heading">
                        Step 4 — Document Upload (Optional)
                      </h3>
                      <p className="text-xs text-[#475569] font-body">
                        Select supporting documents (PDF, JPG, PNG · max 5MB each). Selected document names are recorded with your enquiry; our admission team will guide you on secure document verification.
                      </p>
                      <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#1E5AA8]/40 bg-white p-6 cursor-pointer hover:border-[#00A8A8] transition-colors">
                        <Upload className="w-6 h-6 text-[#1E5AA8] mb-2" aria-hidden="true" />
                        <span className="text-xs font-bold text-[#0B3C5D]">
                          Click to select files (PDF, JPG, PNG)
                        </span>
                        <input
                          type="file"
                          multiple
                          accept=".pdf,.jpg,.jpeg,.png"
                          onChange={handleFileChange}
                          className="hidden"
                        />
                      </label>
                      {fileError && <p className="text-xs text-red-600">{fileError}</p>}
                      {files.length > 0 && (
                        <ul className="space-y-2">
                          {files.map((file, idx) => (
                            <li
                              key={`${file.name}-${idx}`}
                              className="flex items-center justify-between rounded-xl bg-white border border-gray-200 px-3.5 py-2 text-xs text-[#0B3C5D]"
                            >
                              <span className="truncate font-medium">{file.name}</span>
                              <button
                                type="button"
                                onClick={() => removeFile(idx)}
                                className="text-gray-400 hover:text-red-600 ml-2"
                                aria-label={`Remove ${file.name}`}
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}

                  {step === 5 && (
                    <div className="space-y-4">
                      <h3 className="text-lg font-extrabold text-[#0B3C5D] font-heading">
                        Step 5 — Review &amp; Submit
                      </h3>
                      <div className="rounded-2xl bg-white border border-gray-200 p-4 text-xs sm:text-sm space-y-1.5 text-[#334155]">
                        <p>
                          <strong>Student:</strong> {form.studentName} ({form.gender}, DOB: {form.dob})
                        </p>
                        <p>
                          <strong>Applying For:</strong> {form.grade} ({form.session})
                        </p>
                        <p>
                          <strong>Parent / Guardian:</strong> {form.parentName} ({form.relationship})
                        </p>
                        <p>
                          <strong>Contact:</strong> {form.phone} · {form.email}
                        </p>
                        <p>
                          <strong>Address:</strong> {form.address}
                        </p>
                        {files.length > 0 && (
                          <p>
                            <strong>Selected Documents:</strong> {files.map((f) => f.name).join(", ")}
                          </p>
                        )}
                      </div>
                      <label className="flex items-start gap-2.5 text-xs text-[#334155] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={form.consent}
                          onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                          className="mt-0.5 rounded border-gray-300"
                        />
                        <span>
                          I confirm that the information provided above is accurate and consent to ePathshala contacting me regarding this admission application.
                        </span>
                      </label>
                      {fieldErrors.consent && (
                        <p className="text-xs text-red-600">{fieldErrors.consent}</p>
                      )}
                      {submitError && <p className="text-xs text-red-600">{submitError}</p>}
                    </div>
                  )}

                  <div className="mt-6 flex items-center justify-between gap-4">
                    {step > 1 ? (
                      <button
                        type="button"
                        onClick={handleBack}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B3C5D] hover:text-[#1E5AA8] px-4 py-2.5 rounded-full border border-gray-300 bg-white"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        Back
                      </button>
                    ) : (
                      <div />
                    )}
                    {step < 5 ? (
                      <button
                        type="button"
                        onClick={handleNext}
                        className="inline-flex items-center gap-2 bg-[#0B3C5D] hover:bg-[#1E5AA8] text-white font-heading font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full transition-colors"
                      >
                        Next Step
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        disabled={status === "loading"}
                        className="inline-flex items-center gap-2 bg-[#FFC107] hover:bg-[#FFB300] disabled:opacity-60 text-[#0B3C5D] font-heading font-extrabold text-xs uppercase tracking-wider px-7 py-3 rounded-full shadow-sm transition-all"
                      >
                        {status === "loading" ? "Submitting..." : "Submit Application"}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* 8. Admission Fee Information & 9. Important Dates & 10. Guidelines */}
        <section className="py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <MotionReveal direction="up" distance={14}>
              <div className="h-full rounded-2xl p-6 bg-[#F4F8FF] border border-[#DCE8F5] flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold tracking-[0.18em] uppercase text-[#1E5AA8]">
                    FEE INFORMATION
                  </span>
                  <h3 className="text-lg font-extrabold text-[#0B3C5D] font-heading mt-2">
                    Fee Structure
                  </h3>
                  <p className="text-sm text-[#475569] mt-2 font-body">
                    For detailed fee information, please contact our admission team.
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1E5AA8] hover:text-[#0B3C5D]"
                >
                  Enquire About Fees <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </MotionReveal>

            <MotionReveal direction="up" distance={14} delay={60}>
              <div className="h-full rounded-2xl p-6 bg-[#FFFDF2] border border-[#FEF08A] flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold tracking-[0.18em] uppercase text-[#B45309]">
                    IMPORTANT DATES
                  </span>
                  <h3 className="text-lg font-extrabold text-[#0B3C5D] font-heading mt-2 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#FFC107]" aria-hidden="true" />
                    Academic Session
                  </h3>
                  <p className="text-sm text-[#475569] mt-2 font-body">
                    Please contact our admission team for confirmed application windows and session commencement dates.
                  </p>
                </div>
                <a
                  href="#admission-form"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0B3C5D]"
                >
                  Request Schedule <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </MotionReveal>

            <MotionReveal direction="up" distance={14} delay={120}>
              <div className="h-full rounded-2xl p-6 bg-[#F0FDFA] border border-[#CCFBF1]">
                <span className="text-xs font-bold tracking-[0.18em] uppercase text-[#00A8A8]">
                  PARENT GUIDELINES
                </span>
                <h3 className="text-lg font-extrabold text-[#0B3C5D] font-heading mt-2 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#00A8A8]" aria-hidden="true" />
                  Admission Guidelines
                </h3>
                <ul className="mt-2 space-y-1.5 text-xs sm:text-sm text-[#475569] font-body">
                  <li className="flex items-start gap-2">
                    <ClipboardCheck className="w-4 h-4 text-[#00A8A8] shrink-0 mt-0.5" />
                    <span>Provide accurate student and parent details.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ClipboardCheck className="w-4 h-4 text-[#00A8A8] shrink-0 mt-0.5" />
                    <span>Verify all entries before submitting the form.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ClipboardCheck className="w-4 h-4 text-[#00A8A8] shrink-0 mt-0.5" />
                    <span>Follow official communication from the admission team.</span>
                  </li>
                </ul>
              </div>
            </MotionReveal>
          </div>
        </section>

      </SectionContainer>

      {/* 12. Final Admission CTA */}
      <section className="py-12 md:py-16 border-t border-gray-100 bg-white overflow-x-clip">
        <SectionContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 text-center lg:text-left">
              <MotionReveal direction="up" distance={14}>
                <span className="inline-block text-xs font-bold tracking-[0.22em] uppercase text-[#00A8A8]">
                  ADMISSIONS OPEN
                </span>
                <h2 className="section-heading text-2xl sm:text-3xl md:text-4xl leading-tight mt-2">
                  GIVE YOUR CHILD THE <span className="text-[#1E5AA8]">RIGHT START</span>
                </h2>
                <p className="text-sm md:text-base text-[#475569] leading-relaxed font-body mt-3 max-w-xl mx-auto lg:mx-0">
                  Take the first step towards a meaningful learning journey with ePathshala.
                </p>
                <div className="mt-6 flex flex-wrap justify-center lg:justify-start gap-4">
                  <a
                    href="#admission-form"
                    className="group inline-flex items-center gap-2 bg-[#FFC107] hover:bg-[#FFB300] text-[#0B3C5D] font-heading font-extrabold text-xs sm:text-sm uppercase tracking-wider px-7 py-3.5 rounded-full shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <span>Apply for Admission</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-white hover:bg-[#F8FAFC] text-[#0B3C5D] border border-[#CBD5E1] font-heading font-bold text-xs sm:text-sm uppercase tracking-wider px-6 py-3.5 rounded-full transition-all duration-300"
                  >
                    <span>Contact Admission Team</span>
                  </Link>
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
