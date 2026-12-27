"use client";

import React, { useEffect, useRef, useState } from "react";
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
  const whyChooseRef = useRef<HTMLElement>(null);
  const [whyChooseVisible, setWhyChooseVisible] = useState(false);
  const overviewRef = useRef<HTMLElement>(null);
  const [overviewVisible, setOverviewVisible] = useState(false);
  const processRef = useRef<HTMLElement>(null);
  const [processVisible, setProcessVisible] = useState(false);
  const eligDocsRef = useRef<HTMLElement>(null);
  const [eligDocsVisible, setEligDocsVisible] = useState(false);
  const infoCardsRef = useRef<HTMLElement>(null);
  const [infoCardsVisible, setInfoCardsVisible] = useState(false);

  useEffect(() => {
    const el = whyChooseRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setWhyChooseVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setWhyChooseVisible(entry.isIntersecting);
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = overviewRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOverviewVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setOverviewVisible(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = processRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProcessVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setProcessVisible(entry.isIntersecting);
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = eligDocsRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setEligDocsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setEligDocsVisible(entry.isIntersecting);
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = infoCardsRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInfoCardsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInfoCardsVisible(entry.isIntersecting);
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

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
      <section className="relative py-12 md:py-16 border-b border-gray-100 overflow-x-clip bg-gradient-to-b from-[#F8FAFC]/80 via-white to-white">
        {/* Decorative Animated Background Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-[#1E5AA8]/8 blur-3xl animate-pulse motion-reduce:animate-none" />
          <div className="absolute -bottom-24 right-0 w-80 h-80 rounded-full bg-[#00A8A8]/10 blur-3xl animate-pulse motion-reduce:animate-none" />
          <div className="hidden md:block absolute top-12 left-[8%] text-[#1E5AA8]/15 animate-bounce motion-reduce:animate-none" style={{ animationDuration: "5s" }}>
            <BookOpen className="w-7 h-7" />
          </div>
          <div className="hidden md:block absolute bottom-12 left-[42%] text-[#00A8A8]/20 animate-bounce motion-reduce:animate-none" style={{ animationDuration: "6s" }}>
            <GraduationCap className="w-8 h-8" />
          </div>
          <div className="hidden md:block absolute top-10 right-[10%] text-[#FFC107]/30 animate-pulse motion-reduce:animate-none">
            <Sparkles className="w-6 h-6" />
          </div>
        </div>

        <SectionContainer className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 text-center lg:text-left">
              <MotionReveal direction="up" distance={14}>
                <span className="inline-block text-xs font-bold tracking-[0.22em] uppercase text-[#00A8A8]">
                  ADMISSIONS · GRADES 1 TO 10
                </span>
                <h1 className="section-heading text-3xl sm:text-4xl md:text-5xl leading-tight mt-2">
                  <TextRevealWords text="Begin Your Child's Journey" delayStepMs={45} />{" "}
                  <span className="text-[#1E5AA8] relative inline-block">
                    <TextRevealWords text="Towards a Brighter Future" delayStepMs={50} />
                  </span>
                </h1>
              </MotionReveal>
              <MotionReveal direction="up" distance={14} delay={120}>
                <p className="text-sm md:text-base text-[#475569] leading-relaxed font-body mt-4 max-w-xl mx-auto lg:mx-0">
                  Welcome to ePathshala Online CBSE School. Explore our transparent admission process for Grades 1 to 10 and submit your enquiry or application online.
                </p>
              </MotionReveal>
              <MotionReveal direction="up" distance={14} delay={200}>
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
                    className="inline-flex items-center gap-2 bg-white hover:bg-[#F8FAFC] text-[#0B3C5D] border border-[#CBD5E1] font-heading font-bold text-xs sm:text-sm uppercase tracking-wider px-6 py-3.5 rounded-full transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <span>Enquire Now</span>
                  </Link>
                </div>
              </MotionReveal>
            </div>
            <div className="lg:col-span-6">
              <MotionReveal direction="up" distance={18} delay={120}>
                <div className="relative mx-auto max-w-xl lg:max-w-none">
                  {/* Subtle Animated Glow Behind Image */}
                  <div
                    className="absolute -inset-3 rounded-[44px_20px_44px_20px] bg-gradient-to-tr from-[#1E5AA8]/15 via-[#00A8A8]/15 to-[#FFC107]/15 blur-xl pointer-events-none"
                    aria-hidden="true"
                  />
                  <div className="group relative rounded-[40px_16px_40px_16px] overflow-hidden shadow-xl border-4 border-white">
                    <div className="relative h-[280px] sm:h-[340px] w-full overflow-hidden">
                      <Image
                        src="/images/academics-hero-classroom.jpg"
                        alt="Indian students and teacher in an ePathshala classroom"
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover object-[right_20%] transition-transform duration-700 group-hover:scale-105"
                        priority
                      />
                    </div>
                  </div>
                  {/* Floating Info Badges */}
                  <div className="hidden sm:flex items-center gap-2 absolute -top-3 -left-3 bg-white/95 backdrop-blur-sm border border-[#DCE8F5] shadow-md rounded-2xl px-3.5 py-2 text-xs font-extrabold text-[#0B3C5D]">
                    <GraduationCap className="w-4 h-4 text-[#1E5AA8]" aria-hidden="true" />
                    <span>Grades 1–10</span>
                  </div>
                  <div className="hidden sm:flex items-center gap-2 absolute -bottom-3 -right-3 bg-white/95 backdrop-blur-sm border border-[#CCFBF1] shadow-md rounded-2xl px-3.5 py-2 text-xs font-extrabold text-[#0B3C5D]">
                    <Sparkles className="w-4 h-4 text-[#00A8A8]" aria-hidden="true" />
                    <span>Learning for Every Child</span>
                  </div>
                </div>
              </MotionReveal>
            </div>
          </div>
        </SectionContainer>
      </section>

      <SectionContainer>
        {/* 2. Why Choose ePathshala? — Clean Minimal Editorial Layout */}
        <section ref={whyChooseRef} className="py-14 md:py-20 border-b border-gray-100">
          <div className="max-w-2xl mb-12">
            <span
              className={`inline-block text-xs font-bold tracking-[0.22em] uppercase text-[#00A8A8] transition-opacity duration-500 motion-reduce:transition-none motion-reduce:opacity-100 ${
                whyChooseVisible ? "opacity-100" : "opacity-0"
              }`}
            >
              WHY CHOOSE EPATHSHALA
            </span>
            <h2
              style={{ transitionDelay: whyChooseVisible ? "60ms" : "0ms" }}
              className={`section-heading text-2xl sm:text-3xl md:text-4xl mt-2 transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
                whyChooseVisible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
              }`}
            >
              <TextRevealWords text="LEARNING BUILT FOR" delayStepMs={40} />{" "}
              <span className="text-[#1E5AA8]">
                <TextRevealWords text="EVERY STUDENT" delayStepMs={45} />
              </span>
            </h2>
            <div
              style={{ transitionDelay: whyChooseVisible ? "140ms" : "0ms" }}
              className={`w-16 h-0.5 bg-[#FFC107] mt-4 rounded-full origin-left transition-transform duration-500 ease-out motion-reduce:transition-none motion-reduce:scale-x-100 ${
                whyChooseVisible ? "scale-x-100" : "scale-x-0"
              }`}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
            {WHY_CHOOSE.map((item, idx) => {
              const base = idx * 85;
              return (
                <div
                  key={item.title}
                  className="group relative p-4 sm:-mx-4 rounded-2xl hover:bg-[#F8FAFC]/80 transition-colors duration-300"
                >
                  {/* Animated Top Divider */}
                  <div
                    style={{ transitionDelay: whyChooseVisible ? `${base}ms` : "0ms" }}
                    className={`h-px w-full bg-gray-200/80 group-hover:bg-[#00A8A8] origin-left transition-all duration-500 ease-out mb-5 motion-reduce:transition-none motion-reduce:scale-x-100 ${
                      whyChooseVisible ? "scale-x-100" : "scale-x-0"
                    }`}
                    aria-hidden="true"
                  />

                  <div className="flex items-center justify-between mb-4">
                    <span
                      style={{ transitionDelay: whyChooseVisible ? `${base + 60}ms` : "0ms" }}
                      className={`w-9 h-9 rounded-lg bg-[#F8FAFC] border border-gray-200/80 text-[#0B3C5D] group-hover:text-[#1E5AA8] group-hover:border-[#1E5AA8]/40 group-hover:bg-white flex items-center justify-center transition-all duration-400 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
                        whyChooseVisible
                          ? "scale-100 rotate-0 opacity-100"
                          : "scale-75 -rotate-6 opacity-0"
                      }`}
                    >
                      {item.icon}
                    </span>
                    <span
                      style={{ transitionDelay: whyChooseVisible ? `${base + 80}ms` : "0ms" }}
                      className={`text-xs font-bold tracking-[0.18em] text-[#94A3B8] group-hover:text-[#00A8A8] transition-all duration-400 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
                        whyChooseVisible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </div>

                  <div
                    style={{ transitionDelay: whyChooseVisible ? `${base + 120}ms` : "0ms" }}
                    className={`transition-all duration-400 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
                      whyChooseVisible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                    }`}
                  >
                    <h3 className="text-lg font-extrabold text-[#0B3C5D] group-hover:text-[#1E5AA8] font-heading transition-colors duration-300">
                      {item.title}
                    </h3>
                    <div
                      className="h-0.5 w-0 group-hover:w-10 bg-[#00A8A8] rounded-full transition-all duration-300 mt-1"
                      aria-hidden="true"
                    />
                  </div>

                  <p
                    style={{ transitionDelay: whyChooseVisible ? `${base + 160}ms` : "0ms" }}
                    className={`text-sm text-[#475569] mt-2 leading-relaxed font-body transition-all duration-400 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
                      whyChooseVisible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                    }`}
                  >
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. Admission Overview */}
        <section ref={overviewRef} className="py-14 md:py-20 border-b border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 min-w-0">
              <div
                style={{ transitionDelay: overviewVisible ? "0ms" : "0ms" }}
                className={`transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
                  overviewVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
              >
                <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#00A8A8]">
                  ADMISSION OVERVIEW
                </span>
              </div>

              <div
                style={{ transitionDelay: overviewVisible ? "70ms" : "0ms" }}
                className={`border-l-2 border-[#FFC107] pl-4 mt-2 transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
                  overviewVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
              >
                <h2 className="section-heading text-2xl sm:text-3xl">
                  GRADES 1 TO 10 <span className="text-[#1E5AA8]">ADMISSIONS</span>
                </h2>
              </div>

              <p
                style={{ transitionDelay: overviewVisible ? "140ms" : "0ms" }}
                className={`text-sm md:text-base text-[#475569] mt-4 leading-relaxed font-body transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
                  overviewVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
              >
                ePathshala welcomes applications for Grades 1 to 10. Our admission team guides parents through grade placement, documentation, and enrollment formalities.
              </p>

              <div
                style={{ transitionDelay: overviewVisible ? "210ms" : "0ms" }}
                className={`mt-6 transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
                  overviewVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
              >
                <a
                  href="tel:+917887889306"
                  className="group inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-gray-200/80 hover:border-[#1E5AA8] text-sm font-bold text-[#0B3C5D] transition-all duration-300"
                >
                  <span className="w-8 h-8 rounded-lg bg-[#00A8A8]/10 text-[#00A8A8] group-hover:bg-[#1E5AA8] group-hover:text-white flex items-center justify-center transition-colors duration-300">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span>Admission Helpline: +91 7887889306</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 min-w-0 rounded-3xl p-4 sm:p-5 bg-[#F8FAFC]/80 border border-gray-200/70">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    label: "Grades Offered",
                    value: "Grade 1 to Grade 10",
                    icon: <GraduationCap className="w-4 h-4" aria-hidden="true" />,
                    accent: "text-[#1E5AA8] bg-[#EFF6FF]",
                  },
                  {
                    label: "Who Can Apply",
                    value: "New & transferring students",
                    icon: <Users className="w-4 h-4" aria-hidden="true" />,
                    accent: "text-[#00A8A8] bg-[#F0FDFA]",
                  },
                  {
                    label: "Application Mode",
                    value: "Online Form / Helpline",
                    icon: <Laptop className="w-4 h-4" aria-hidden="true" />,
                    accent: "text-[#0B3C5D] bg-[#F1F5F9]",
                  },
                  {
                    label: "Admission Support",
                    value: "Dedicated parent guidance",
                    icon: <Phone className="w-4 h-4" aria-hidden="true" />,
                    accent: "text-[#B45309] bg-[#FFFDF2]",
                  },
                ].map((card, idx) => (
                  <div
                    key={card.label}
                    style={{ transitionDelay: overviewVisible ? `${260 + idx * 80}ms` : "0ms" }}
                    className={`group rounded-2xl p-5 bg-white border border-gray-200/80 hover:border-[#1E5AA8]/50 hover:bg-[#F8FAFC]/50 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
                      overviewVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className={`w-8 h-8 rounded-lg flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${card.accent}`}
                      >
                        {card.icon}
                      </span>
                      <span className="text-[11px] font-bold tracking-widest text-[#94A3B8]">
                        0{idx + 1}
                      </span>
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#00A8A8]">
                      {card.label}
                    </span>
                    <p className="text-base font-extrabold text-[#0B3C5D] font-heading mt-1">
                      {card.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Admission Process — 7-Step Journey Timeline */}
        <section ref={processRef} className="py-14 md:py-20 border-b border-gray-100">
          <div className="text-center max-w-2xl mx-auto mb-12">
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
          </div>

          {/* Desktop Horizontal 7-Step Timeline */}
          <div className="hidden lg:block relative pt-2">
            {/* Base & Animated Connecting Line */}
            <div
              className="absolute left-[7%] right-[7%] top-7 h-0.5 bg-gray-200/80"
              aria-hidden="true"
            />
            <div
              className={`absolute left-[7%] right-[7%] top-7 h-0.5 bg-gradient-to-r from-[#1E5AA8] via-[#00A8A8] to-[#0B3C5D] origin-left transition-transform duration-[1400ms] ease-out motion-reduce:transition-none motion-reduce:scale-x-100 ${
                processVisible ? "scale-x-100" : "scale-x-0"
              }`}
              aria-hidden="true"
            />

            <div className="grid grid-cols-7 gap-3 relative z-10">
              {ADMISSION_STEPS.map((item, idx) => {
                const icons = [
                  <BookOpen key="0" className="w-4 h-4" aria-hidden="true" />,
                  <Phone key="1" className="w-4 h-4" aria-hidden="true" />,
                  <ClipboardCheck key="2" className="w-4 h-4" aria-hidden="true" />,
                  <FileText key="3" className="w-4 h-4" aria-hidden="true" />,
                  <Users key="4" className="w-4 h-4" aria-hidden="true" />,
                  <CheckCircle2 key="5" className="w-4 h-4" aria-hidden="true" />,
                  <GraduationCap key="6" className="w-4 h-4" aria-hidden="true" />,
                ];
                const isFinal = idx === ADMISSION_STEPS.length - 1;
                return (
                  <div key={item.step} className="group flex flex-col items-center text-center">
                    <div
                      style={{ transitionDelay: processVisible ? `${idx * 170}ms` : "0ms" }}
                      className={`w-11 h-11 rounded-full border-2 flex items-center justify-center shadow-sm transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:scale-100 motion-reduce:opacity-100 ${
                        isFinal
                          ? "bg-[#0B3C5D] border-[#00A8A8] text-[#FFC107] group-hover:ring-4 group-hover:ring-[#00A8A8]/20"
                          : "bg-white border-[#00A8A8] text-[#1E5AA8] group-hover:bg-[#1E5AA8] group-hover:text-white group-hover:ring-4 group-hover:ring-[#1E5AA8]/15"
                      } ${processVisible ? "scale-100 opacity-100" : "scale-75 opacity-0"}`}
                    >
                      {icons[idx]}
                    </div>
                    <div
                      style={{ transitionDelay: processVisible ? `${idx * 170 + 80}ms` : "0ms" }}
                      className={`mt-4 px-1 transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
                        processVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                      }`}
                    >
                      <span className="text-[11px] font-extrabold tracking-widest text-[#00A8A8]">
                        {item.step}
                      </span>
                      <h3 className="text-sm font-extrabold text-[#0B3C5D] group-hover:text-[#1E5AA8] font-heading mt-1 transition-colors duration-300">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#475569] mt-1.5 leading-relaxed font-body">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile & Tablet Vertical 7-Step Timeline */}
          <div className="lg:hidden relative pl-8 space-y-6">
            <div
              className="absolute left-3.5 top-2 bottom-2 w-0.5 bg-gray-200/80"
              aria-hidden="true"
            />
            <div
              className={`absolute left-3.5 top-2 bottom-2 w-0.5 bg-gradient-to-b from-[#1E5AA8] via-[#00A8A8] to-[#0B3C5D] origin-top transition-transform duration-[1200ms] ease-out motion-reduce:transition-none motion-reduce:scale-y-100 ${
                processVisible ? "scale-y-100" : "scale-y-0"
              }`}
              aria-hidden="true"
            />
            {ADMISSION_STEPS.map((item, idx) => {
              const isFinal = idx === ADMISSION_STEPS.length - 1;
              return (
                <div
                  key={item.step}
                  style={{ transitionDelay: processVisible ? `${idx * 110}ms` : "0ms" }}
                  className={`relative transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
                    processVisible ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"
                  }`}
                >
                  <span
                    className={`absolute -left-8 top-0.5 w-7 h-7 rounded-full border-2 flex items-center justify-center text-[10px] font-extrabold ${
                      isFinal
                        ? "bg-[#0B3C5D] border-[#00A8A8] text-[#FFC107]"
                        : "bg-white border-[#00A8A8] text-[#1E5AA8]"
                    }`}
                  >
                    {item.step}
                  </span>
                  <div className="rounded-2xl p-4 bg-[#F8FAFC] border border-gray-200/80">
                    <h3 className="text-sm sm:text-base font-extrabold text-[#0B3C5D] font-heading">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#475569] mt-1 leading-relaxed font-body">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 5. Eligibility Criteria & 6. Required Documents */}
        <section ref={eligDocsRef} className="py-14 md:py-20 border-b border-gray-100 overflow-x-clip">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Eligibility */}
            <div className="lg:col-span-5 min-w-0">
              <span
                className={`inline-block text-xs font-bold tracking-[0.22em] uppercase text-[#00A8A8] transition-opacity duration-500 motion-reduce:transition-none motion-reduce:opacity-100 ${
                  eligDocsVisible ? "opacity-100" : "opacity-0"
                }`}
              >
                ELIGIBILITY CRITERIA
              </span>
              <h2
                style={{ transitionDelay: eligDocsVisible ? "60ms" : "0ms" }}
                className={`section-heading text-2xl sm:text-3xl mt-2 transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
                  eligDocsVisible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                }`}
              >
                WHO CAN <span className="text-[#1E5AA8]">APPLY?</span>
              </h2>
              <div
                style={{ transitionDelay: eligDocsVisible ? "120ms" : "0ms" }}
                className={`w-14 h-0.5 bg-[#FFC107] mt-3 rounded-full origin-left transition-transform duration-500 ease-out motion-reduce:transition-none motion-reduce:scale-x-100 ${
                  eligDocsVisible ? "scale-x-100" : "scale-x-0"
                }`}
              />

              <div className="mt-6 space-y-4">
                {/* Class-Wise Eligibility */}
                <div
                  style={{ transitionDelay: eligDocsVisible ? "150ms" : "0ms" }}
                  className={`group rounded-2xl p-5 bg-[#F4F8FF]/80 border border-[#DCE8F5] hover:border-[#1E5AA8]/50 hover:bg-[#F4F8FF] transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
                    eligDocsVisible ? "translate-x-0 opacity-100" : "-translate-x-5 opacity-0"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span className="w-8 h-8 rounded-lg bg-[#1E5AA8] text-white flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                      <GraduationCap className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0B3C5D] font-heading">
                      Class-Wise Eligibility
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed font-body">
                    Admissions are open for Grades 1 to 10 based on successful completion of the previous grade.
                  </p>
                  <div className="mt-3 pt-3 border-t border-[#DCE8F5] flex flex-wrap gap-1.5" aria-label="Grades 1 to 10">
                    {Array.from({ length: 10 }, (_, i) => (
                      <span
                        key={i + 1}
                        style={{ transitionDelay: eligDocsVisible ? `${200 + i * 30}ms` : "0ms" }}
                        className={`w-6 h-6 rounded-md bg-white border border-[#DCE8F5] text-[10px] font-extrabold text-[#1E5AA8] flex items-center justify-center transition-all duration-300 motion-reduce:transition-none motion-reduce:opacity-100 ${
                          eligDocsVisible ? "scale-100 opacity-100" : "scale-75 opacity-0"
                        }`}
                      >
                        {i + 1}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Age & Transfer Requirements */}
                <div
                  style={{ transitionDelay: eligDocsVisible ? "240ms" : "0ms" }}
                  className={`group rounded-2xl p-5 bg-[#FFFDF2]/80 border border-[#FEF08A] hover:border-[#FFC107] hover:bg-[#FFFDF2] transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
                    eligDocsVisible ? "translate-x-0 opacity-100" : "-translate-x-5 opacity-0"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span className="w-8 h-8 rounded-lg bg-[#FFC107] text-[#0B3C5D] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                      <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0B3C5D] font-heading">
                      Age &amp; Transfer Requirements
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed font-body">
                    Age criteria and transfer formalities follow applicable school norms. Please contact our admission team for exact grade-specific details.
                  </p>
                </div>
              </div>
            </div>

            {/* Required Documents */}
            <div className="lg:col-span-7 min-w-0 lg:border-l lg:border-gray-200/70 lg:pl-10">
              <span
                className={`inline-block text-xs font-bold tracking-[0.22em] uppercase text-[#00A8A8] transition-opacity duration-500 motion-reduce:transition-none motion-reduce:opacity-100 ${
                  eligDocsVisible ? "opacity-100" : "opacity-0"
                }`}
              >
                DOCUMENT CHECKLIST
              </span>
              <h2
                style={{ transitionDelay: eligDocsVisible ? "60ms" : "0ms" }}
                className={`section-heading text-2xl sm:text-3xl mt-2 transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
                  eligDocsVisible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                }`}
              >
                REQUIRED <span className="text-[#1E5AA8]">DOCUMENTS</span>
              </h2>
              <div
                style={{ transitionDelay: eligDocsVisible ? "120ms" : "0ms" }}
                className={`w-14 h-0.5 bg-[#00A8A8] mt-3 rounded-full origin-left transition-transform duration-500 ease-out motion-reduce:transition-none motion-reduce:scale-x-100 ${
                  eligDocsVisible ? "scale-x-100" : "scale-x-0"
                }`}
              />

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {REQUIRED_DOCUMENTS.map((doc, idx) => (
                  <div
                    key={doc.title}
                    style={{ transitionDelay: eligDocsVisible ? `${140 + idx * 55}ms` : "0ms" }}
                    className={`group rounded-xl p-4 border border-gray-200/80 hover:border-[#00A8A8] bg-white hover:bg-[#F8FAFC]/60 flex items-start gap-3 transition-all duration-400 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
                      eligDocsVisible ? "translate-x-0 opacity-100" : "translate-x-5 opacity-0"
                    }`}
                  >
                    <span className="w-8 h-8 rounded-lg bg-[#F8FAFC] border border-gray-200/80 text-[#1E5AA8] group-hover:bg-[#00A8A8] group-hover:text-white group-hover:border-[#00A8A8] flex items-center justify-center shrink-0 transition-colors duration-300">
                      <FileText className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[#0B3C5D] font-heading">{doc.title}</h3>
                      <p className="text-xs text-[#475569] mt-0.5 font-body leading-relaxed">{doc.why}</p>
                      <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#00A8A8] mt-1.5">
                        {doc.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. Multi-Step Admission Enquiry / Application Form */}
        <section id="admission-form" className="py-14 md:py-20 border-b border-gray-100 scroll-mt-24">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <MotionReveal direction="up" distance={14}>
                <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#00A8A8]">
                  ONLINE APPLICATION
                </span>
                <h2 className="section-heading text-2xl sm:text-3xl md:text-4xl mt-2">
                  ADMISSION <span className="text-[#1E5AA8]">APPLICATION FORM</span>
                </h2>
                <p className="text-sm text-[#475569] mt-2 font-body">
                  Complete your child&apos;s admission application in five simple steps.
                </p>
                <div className="w-20 h-1 bg-[#FFC107] mx-auto mt-4 rounded-full" />
              </MotionReveal>
            </div>

            {/* Connected 5-Step Progress Stepper (Desktop) */}
            <div className="hidden sm:block relative mb-8 px-4">
              <div className="absolute left-10 right-10 top-4 h-0.5 bg-gray-200" aria-hidden="true" />
              <div
                className="absolute left-10 top-4 h-0.5 bg-[#00A8A8] transition-all duration-500 ease-out"
                style={{ width: `calc(${((status === "success" ? 4 : step - 1) / 4) * 100}% - 5rem)` }}
                aria-hidden="true"
              />
              <div className="relative z-10 flex items-center justify-between">
                {["Student", "Parent", "Details", "Documents", "Review"].map((label, idx) => {
                  const stepNum = idx + 1;
                  const active = step === stepNum && status !== "success";
                  const done = step > stepNum || status === "success";
                  return (
                    <button
                      key={label}
                      type="button"
                      disabled={!done || status === "success"}
                      onClick={() => done && status !== "success" && setStep(stepNum)}
                      className={`flex flex-col items-center gap-1.5 group ${
                        done && status !== "success" ? "cursor-pointer" : "cursor-default"
                      }`}
                    >
                      <span
                        className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-extrabold border-2 transition-all duration-300 ${
                          done
                            ? "bg-[#00A8A8] border-[#00A8A8] text-white"
                            : active
                            ? "bg-[#0B3C5D] border-[#0B3C5D] text-[#FFC107] ring-4 ring-[#1E5AA8]/15 scale-105"
                            : "bg-white border-gray-200 text-gray-400"
                        }`}
                      >
                        {done ? <CheckCircle2 className="w-4 h-4" /> : stepNum}
                      </span>
                      <span
                        className={`text-xs font-bold transition-colors ${
                          active || done ? "text-[#0B3C5D]" : "text-gray-400"
                        }`}
                      >
                        {label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Compact Progress Indicator (Mobile) */}
            <div className="sm:hidden mb-6">
              <div className="flex items-center justify-between text-xs font-bold text-[#0B3C5D] mb-2">
                <span>
                  Step {step} of 5:{" "}
                  <span className="text-[#1E5AA8]">
                    {["Student", "Parent", "Details", "Documents", "Review"][step - 1]}
                  </span>
                </span>
                <span className="text-[#00A8A8]">{Math.round((step / 5) * 100)}%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-gray-200 overflow-hidden">
                <div
                  className="h-full bg-[#00A8A8] transition-all duration-500 ease-out"
                  style={{ width: `${(step / 5) * 100}%` }}
                />
              </div>
            </div>

            <div className="rounded-3xl border border-gray-200/90 bg-white p-6 sm:p-10 shadow-sm">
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
        <section ref={infoCardsRef} className="py-14 md:py-20 overflow-x-clip">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: Fee Information */}
            <div
              style={{ transitionDelay: infoCardsVisible ? "0ms" : "0ms" }}
              className={`group h-full rounded-2xl p-6 sm:p-7 bg-white border border-[#DCE8F5] hover:border-[#1E5AA8] shadow-sm hover:shadow-md transition-all duration-400 ease-out hover:-translate-y-1 flex flex-col justify-between motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
                infoCardsVisible ? "translate-x-0 opacity-100" : "-translate-x-5 opacity-0"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="w-10 h-10 rounded-xl bg-[#0B3C5D] text-white flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                    <FileText className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#1E5AA8]">
                    FEE INFORMATION
                  </span>
                </div>
                <div className="h-0.5 w-10 bg-[#1E5AA8] rounded-full mb-3" aria-hidden="true" />
                <h3 className="text-xl font-extrabold text-[#0B3C5D] font-heading">
                  Fee Structure
                </h3>
                <p className="text-sm text-[#475569] mt-2 leading-relaxed font-body">
                  For detailed fee information, please contact our admission team.
                </p>
              </div>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#1E5AA8] hover:text-[#0B3C5D]"
              >
                <span>Enquire About Fees</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>

            {/* Card 2: Important Dates */}
            <div
              style={{ transitionDelay: infoCardsVisible ? "100ms" : "0ms" }}
              className={`group h-full rounded-2xl p-6 sm:p-7 bg-[#FFFDF2] border border-[#FEF08A] hover:border-[#FFC107] shadow-sm hover:shadow-md transition-all duration-400 ease-out hover:-translate-y-1 flex flex-col justify-between motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
                infoCardsVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="w-10 h-10 rounded-xl bg-[#FFC107] text-[#0B3C5D] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                    <Calendar className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#B45309]">
                    IMPORTANT DATES
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-[#0B3C5D] font-heading">
                  Academic Session
                </h3>
                <p className="text-sm text-[#475569] mt-2 leading-relaxed font-body">
                  Please contact our admission team for confirmed application windows and session commencement dates.
                </p>
              </div>
              <a
                href="#admission-form"
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0B3C5D] hover:text-[#1E5AA8]"
              >
                <span>Request Schedule</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </div>

            {/* Card 3: Parent Guidelines */}
            <div
              style={{ transitionDelay: infoCardsVisible ? "200ms" : "0ms" }}
              className={`group h-full rounded-2xl p-6 sm:p-7 bg-[#F0FDFA] border border-[#CCFBF1] hover:border-[#00A8A8] shadow-sm hover:shadow-md transition-all duration-400 ease-out hover:-translate-y-1 motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
                infoCardsVisible ? "translate-x-0 opacity-100" : "translate-x-5 opacity-0"
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="w-10 h-10 rounded-xl bg-[#00A8A8] text-white flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#00A8A8]">
                  PARENT GUIDELINES
                </span>
              </div>
              <h3 className="text-xl font-extrabold text-[#0B3C5D] font-heading">
                Admission Guidelines
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-[#475569] font-body">
                {[
                  "Provide accurate student and parent details.",
                  "Verify all entries before submitting the form.",
                  "Follow official communication from the admission team.",
                ].map((guideline, gIdx) => (
                  <li
                    key={guideline}
                    style={{ transitionDelay: infoCardsVisible ? `${260 + gIdx * 70}ms` : "0ms" }}
                    className={`flex items-start gap-2.5 transition-all duration-400 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
                      infoCardsVisible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                    }`}
                  >
                    <ClipboardCheck className="w-4 h-4 text-[#00A8A8] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{guideline}</span>
                  </li>
                ))}
              </ul>
            </div>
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
            <div className="lg:col-span-5 min-w-0">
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
