"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Search,
  Clock,
  Calendar,
  Sparkles,
  CheckCircle2,
  ChevronDown,
  X,
} from "lucide-react";
import SectionContainer from "@/components/SectionContainer";
import { MotionReveal } from "@/components/ui/MotionPrimitives";
import { ImageReveal, TextRevealWords } from "@/components/ui/InteractiveEffects";
import { BLOG_CATEGORIES, PUBLISHED_ARTICLES } from "./data";

const INITIAL_COUNT = 6;
const LOAD_STEP = 3;

export default function BlogScreen() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All Articles");
  const [isCategoryMenuOpen, setIsCategoryMenuOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortOrder, setSortOrder] = useState<"latest" | "oldest">("latest");
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_COUNT);

  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [newsletterMsg, setNewsletterMsg] = useState("");

  const heroRef = useRef<HTMLElement>(null);
  const [heroVisible, setHeroVisible] = useState(true);
  const [heroGlow, setHeroGlow] = useState({ x: 50, y: 35 });
  const [cardTilt, setCardTilt] = useState({ rx: 0, ry: 0 });
  const [canHoverPointer, setCanHoverPointer] = useState(false);

  const featuredRef = useRef<HTMLElement>(null);
  const [featuredVisible, setFeaturedVisible] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);
  const [gridVisible, setGridVisible] = useState(false);
  const newsletterRef = useRef<HTMLElement>(null);
  const [newsletterVisible, setNewsletterVisible] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    setCanHoverPointer(!reduced && finePointer);

    if (reduced) {
      setHeroVisible(true);
      setFeaturedVisible(true);
      setGridVisible(true);
      setNewsletterVisible(true);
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

    const o0 = observe(heroRef.current, setHeroVisible);
    const o1 = observe(featuredRef.current, setFeaturedVisible);
    const o2 = observe(gridRef.current, setGridVisible);
    const o3 = observe(newsletterRef.current, setNewsletterVisible);

    return () => {
      o0?.disconnect();
      o1?.disconnect();
      o2?.disconnect();
      o3?.disconnect();
    };
  }, []);

  const heroArticle = PUBLISHED_ARTICLES[0];
  const secondaryFeatured = PUBLISHED_ARTICLES.filter(
    (a) => a.featured && a.slug !== heroArticle.slug
  ).slice(0, 2);
  const editorsPicks = PUBLISHED_ARTICLES.filter((a) => a.editorsPick).slice(0, 3);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PUBLISHED_ARTICLES.filter((article) => {
      const matchesCat =
        selectedCategory === "All Articles" || article.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        article.tags.some((t) => t.toLowerCase().includes(q))
      );
    });

    return [...list].sort((a, b) => {
      const timeA = new Date(a.isoDate).getTime();
      const timeB = new Date(b.isoDate).getTime();
      return sortOrder === "latest" ? timeB - timeA : timeA - timeB;
    });
  }, [selectedCategory, searchQuery, sortOrder]);

  const displayedArticles = filteredArticles.slice(0, visibleCount);
  const hasMore = visibleCount < filteredArticles.length;

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setVisibleCount(INITIAL_COUNT);
  };

  const clearFilters = () => {
    setSelectedCategory("All Articles");
    setSearchQuery("");
    setSortOrder("latest");
    setVisibleCount(INITIAL_COUNT);
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterStatus === "loading") return;
    if (!newsletterEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail)) {
      setNewsletterStatus("error");
      setNewsletterMsg("Please enter a valid email address.");
      return;
    }
    setNewsletterStatus("loading");
    setNewsletterMsg("");
    try {
      const res = await fetch("/api/leads/capture", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Blog Newsletter Subscriber",
          email: newsletterEmail,
          phone: "0000000000",
          source: "blog-newsletter",
          notes: "Subscribed via ePathshala Blog newsletter.",
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setNewsletterStatus("success");
      setNewsletterMsg("Thank you for subscribing to ePathshala updates.");
      setNewsletterEmail("");
    } catch {
      setNewsletterStatus("error");
      setNewsletterMsg("Unable to subscribe right now. Please try again later.");
    }
  };

  return (
    <main className="bg-white">
      {/* 1. Blog Hero — Interactive Pointer Glow & Word-by-Word Cinematic Reveal */}
      <section
        ref={heroRef}
        onMouseMove={(e) => {
          if (!canHoverPointer) return;
          const rect = e.currentTarget.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          const y = ((e.clientY - rect.top) / rect.height) * 100;
          setHeroGlow({ x, y });
        }}
        className="relative py-12 md:py-16 border-b border-gray-100 bg-gradient-to-b from-[#F8FAFC] to-white overflow-x-clip"
      >
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <div
            className="hidden md:block absolute w-96 h-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-[#1E5AA8]/10 to-[#00A8A8]/12 blur-3xl transition-all duration-500 ease-out motion-reduce:transition-none"
            style={{ left: `${heroGlow.x}%`, top: `${heroGlow.y}%` }}
          />
        </div>

        <SectionContainer className="relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span
              className={`inline-block text-xs font-bold tracking-[0.22em] uppercase text-[#00A8A8] transition-all duration-500 motion-reduce:transition-none motion-reduce:opacity-100 ${
                heroVisible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
              }`}
            >
              ePATHSHALA BLOG &amp; INSIGHTS
            </span>
            <h1 className="section-heading text-3xl sm:text-4xl md:text-5xl leading-tight mt-2">
              <TextRevealWords text="Stories, Ideas & Inspiration" delayStepMs={45} />{" "}
              <span className="text-[#1E5AA8] hover:text-[#00A8A8] transition-colors duration-300">
                <TextRevealWords text="for Every Learner" delayStepMs={50} />
              </span>
            </h1>
            <p
              style={{ transitionDelay: heroVisible ? "150ms" : "0ms" }}
              className={`text-sm md:text-base text-[#475569] leading-relaxed font-body mt-3 transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
                heroVisible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
              }`}
            >
              Explore academic updates, parenting guides, student activities, and insights from our Grades 1–10 learning community.
            </p>
          </div>

          {/* 2. Featured Article — Interactive Tilt & Clip-Path Image Reveal */}
          <div
            onMouseMove={(e) => {
              if (!canHoverPointer) return;
              const rect = e.currentTarget.getBoundingClientRect();
              const nx = (e.clientX - rect.left) / rect.width - 0.5;
              const ny = (e.clientY - rect.top) / rect.height - 0.5;
              setCardTilt({ rx: -ny * 3, ry: nx * 3 });
            }}
            onMouseLeave={() => setCardTilt({ rx: 0, ry: 0 })}
            style={{
              transform: canHoverPointer
                ? `perspective(1000px) rotateX(${cardTilt.rx}deg) rotateY(${cardTilt.ry}deg)`
                : undefined,
            }}
            className="group grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl border border-gray-200/80 hover:border-[#00A8A8]/50 bg-white p-5 sm:p-8 shadow-sm hover:shadow-lg transition-all duration-300 ease-out"
          >
            <div className="lg:col-span-6">
              <ImageReveal className="rounded-2xl overflow-hidden">
                <div className="relative h-64 sm:h-80 w-full overflow-hidden">
                  <Image
                    src={heroArticle.image}
                    alt={heroArticle.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-[center_20%] transition-transform duration-700 group-hover:scale-105"
                    priority
                  />
                  <div className="absolute inset-0 bg-[#0B3C5D]/0 group-hover:bg-[#0B3C5D]/5 transition-colors duration-500 pointer-events-none" />
                </div>
              </ImageReveal>
            </div>
            <div className="lg:col-span-6 space-y-3">
              <div
                style={{ transitionDelay: heroVisible ? "100ms" : "0ms" }}
                className={`transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
                  heroVisible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                }`}
              >
                <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
                  <span className="px-3 py-1 rounded-full bg-[#EFF6FF] group-hover:bg-[#1E5AA8] text-[#1E5AA8] group-hover:text-white uppercase tracking-wider transition-colors duration-300">
                    {heroArticle.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#64748B]">
                    <Calendar className="w-3.5 h-3.5 group-hover:text-[#00A8A8] transition-colors" aria-hidden="true" />
                    {heroArticle.date}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#64748B]">
                    <Clock className="w-3.5 h-3.5 group-hover:text-[#00A8A8] transition-colors" aria-hidden="true" />
                    {heroArticle.readTime}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B3C5D] group-hover:text-[#1E5AA8] font-heading leading-snug mt-3 transition-colors duration-300">
                  {heroArticle.title}
                </h2>
                <p className="text-sm md:text-base text-[#475569] leading-relaxed font-body mt-2">
                  {heroArticle.excerpt}
                </p>
                <div className="pt-4">
                  <Link
                    href={`/blog/${heroArticle.slug}`}
                    className="inline-flex items-center gap-2 bg-[#FFC107] hover:bg-[#FFB300] text-[#0B3C5D] font-heading font-extrabold text-xs sm:text-sm uppercase tracking-wider px-6 py-3 rounded-full shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5AA8]"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </SectionContainer>
      </section>

      <SectionContainer>
        {/* 3. Featured Stories (Distinct Editorial Cards) & Editor's Picks (Numbered Curated List) */}
        <section ref={featuredRef} className="py-12 md:py-16 border-b border-gray-100 overflow-x-clip">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8">
              <div className="mb-6">
                <h2
                  className={`text-lg sm:text-xl font-extrabold text-[#0B3C5D] font-heading transition-all duration-500 motion-reduce:transition-none motion-reduce:opacity-100 ${
                    featuredVisible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                  }`}
                >
                  Featured Stories
                </h2>
                <div
                  className={`h-0.5 w-12 bg-[#FFC107] rounded-full mt-1.5 origin-left transition-transform duration-500 motion-reduce:transition-none motion-reduce:scale-x-100 ${
                    featuredVisible ? "scale-x-100" : "scale-x-0"
                  }`}
                  aria-hidden="true"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {secondaryFeatured.map((article, idx) => {
                  const isFirst = idx === 0;
                  return (
                    <Link
                      key={article.slug}
                      href={`/blog/${article.slug}`}
                      style={{ transitionDelay: featuredVisible ? `${idx * 120}ms` : "0ms" }}
                      className={`group rounded-2xl border bg-white overflow-hidden shadow-sm hover:shadow-md transition-all duration-600 ease-out hover:-translate-y-1 flex flex-col motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
                        isFirst
                          ? "border-gray-200/80 hover:border-[#1E5AA8]"
                          : "border-gray-200/80 hover:border-[#00A8A8]"
                      } ${
                        featuredVisible
                          ? "translate-x-0 translate-y-0 opacity-100"
                          : isFirst
                          ? "-translate-x-6 opacity-0"
                          : "translate-y-6 opacity-0"
                      }`}
                    >
                      <div className="relative h-48 w-full overflow-hidden">
                        <Image
                          src={article.image}
                          alt={article.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover object-[center_20%] transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-[#0B3C5D]/0 group-hover:bg-[#0B3C5D]/10 transition-colors duration-400 pointer-events-none" />
                      </div>
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <span
                            className={`text-[11px] font-bold uppercase tracking-wider transition-colors duration-300 ${
                              isFirst
                                ? "text-[#1E5AA8] group-hover:text-[#0B3C5D]"
                                : "text-[#00A8A8] group-hover:text-[#1E5AA8]"
                            }`}
                          >
                            {article.category}
                          </span>
                          <h3 className="text-base font-extrabold text-[#0B3C5D] font-heading mt-1.5 group-hover:text-[#1E5AA8] transition-colors duration-300">
                            {article.title}
                          </h3>
                          <p className="text-xs text-[#475569] mt-2 line-clamp-2 font-body leading-relaxed">
                            {article.excerpt}
                          </p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-[11px] text-[#64748B] font-semibold">
                          <span>
                            {article.date} · {article.readTime}
                          </span>
                          <span className="inline-flex items-center gap-1 font-extrabold text-[#1E5AA8]">
                            Read
                            <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Editor's Picks — Curated Numbered Reading List */}
            <div
              className={`lg:col-span-4 transition-all duration-600 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
                featuredVisible ? "translate-x-0 opacity-100" : "translate-x-5 opacity-0"
              }`}
            >
              <div className="rounded-2xl bg-[#F8FAFC] border border-gray-200/80 p-6 h-full">
                <h2 className="text-lg font-extrabold text-[#0B3C5D] font-heading flex items-center gap-2 mb-5">
                  <Sparkles className="w-4 h-4 text-[#FFC107]" aria-hidden="true" />
                  Editor&apos;s Picks
                </h2>
                <div className="space-y-4">
                  {editorsPicks.map((pick, idx) => (
                    <Link
                      key={pick.slug}
                      href={`/blog/${pick.slug}`}
                      style={{ transitionDelay: featuredVisible ? `${140 + idx * 90}ms` : "0ms" }}
                      className={`group flex items-start gap-3.5 pb-4 border-b border-gray-200/70 last:border-b-0 last:pb-0 transition-all duration-400 ease-out hover:translate-x-1 motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
                        featuredVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                      }`}
                    >
                      <span className="text-xs font-extrabold tracking-widest text-[#94A3B8] group-hover:text-[#00A8A8] pt-0.5 transition-colors duration-300">
                        0{idx + 1}
                      </span>
                      <div className="flex-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#1E5AA8]">
                          {pick.category}
                        </span>
                        <h3 className="text-sm font-bold text-[#0B3C5D] group-hover:text-[#1E5AA8] transition-colors duration-300 mt-0.5">
                          {pick.title}
                        </h3>
                        <span className="text-[11px] text-[#64748B] mt-1 block">{pick.readTime}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Search, Categories & Sorting */}
        <section className="py-10 overflow-x-clip">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div
              className={`relative flex-1 max-w-md group transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
                gridVisible ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"
              }`}
            >
              <Search className="w-4 h-4 text-[#64748B] group-focus-within:text-[#1E5AA8] group-focus-within:scale-110 absolute left-4 top-1/2 -translate-y-1/2 transition-all" aria-hidden="true" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(INITIAL_COUNT);
                }}
                placeholder="Search articles, topics, or tags..."
                aria-label="Search blog articles"
                className="w-full rounded-full border border-gray-300 bg-white pl-10 pr-9 py-2.5 text-sm text-[#0B3C5D] focus:outline-none focus:border-[#00A8A8] focus:ring-2 focus:ring-[#00A8A8]/15 transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#0B3C5D]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div
              className={`flex items-center gap-3 transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
                gridVisible ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"
              }`}
            >
              <label htmlFor="blog-sort" className="text-xs font-bold text-[#0B3C5D]">
                Sort by:
              </label>
              <select
                id="blog-sort"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as "latest" | "oldest")}
                className="rounded-full border border-gray-300 bg-white px-4 py-2 text-xs font-bold text-[#0B3C5D] focus:outline-none focus:border-[#00A8A8] focus:ring-2 focus:ring-[#00A8A8]/15 transition-all"
              >
                <option value="latest">Latest First</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>
          </div>

          {/* Mobile & Small Tablet Category Toggle Menu */}
          <div className="lg:hidden mb-6 relative">
            <button
              type="button"
              onClick={() => setIsCategoryMenuOpen((prev) => !prev)}
              aria-expanded={isCategoryMenuOpen}
              className="w-full flex items-center justify-between gap-3 rounded-2xl border border-gray-300 bg-[#F8FAFC] px-4 py-3 text-xs font-bold text-[#0B3C5D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5AA8]"
            >
              <span>
                Category: <span className="text-[#1E5AA8]">{selectedCategory}</span>
              </span>
              <ChevronDown
                className={`w-4 h-4 text-[#0B3C5D] transition-transform duration-200 ${
                  isCategoryMenuOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            {isCategoryMenuOpen && (
              <div className="mt-2 rounded-2xl border border-gray-200 bg-white shadow-lg p-2 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {BLOG_CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        handleCategoryChange(cat);
                        setIsCategoryMenuOpen(false);
                      }}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                        active
                          ? "bg-[#0B3C5D] text-white"
                          : "text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0B3C5D]"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Desktop Category Pills */}
          <div
            className="hidden lg:flex flex-wrap gap-2 mb-6"
            role="tablist"
            aria-label="Blog categories"
          >
            {BLOG_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategoryChange(cat)}
                  className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold transition-all duration-300 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5AA8] ${
                    active
                      ? "bg-[#0B3C5D] text-white shadow-sm"
                      : "bg-[#F8FAFC] text-[#475569] border border-gray-200 hover:border-[#1E5AA8] hover:text-[#0B3C5D]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Result Count & Clear */}
          <div className="flex items-center justify-between text-xs text-[#64748B] mb-6">
            <span>
              Showing <strong className="text-[#0B3C5D]">{displayedArticles.length}</strong> of{" "}
              <strong className="text-[#0B3C5D]">{filteredArticles.length}</strong> matching articles
            </span>
            {(selectedCategory !== "All Articles" || searchQuery) && (
              <button
                type="button"
                onClick={clearFilters}
                className="font-bold text-[#1E5AA8] hover:underline cursor-pointer"
              >
                Clear Filters
              </button>
            )}
          </div>

          {/* 5. Latest Articles Grid — Row-Based Staggered Reveal */}
          {filteredArticles.length === 0 ? (
            <div className="rounded-3xl border border-gray-200 bg-[#F8FAFC] p-10 text-center">
              <h3 className="text-lg font-extrabold text-[#0B3C5D] font-heading">
                No Matching Articles Found
              </h3>
              <p className="text-sm text-[#475569] mt-2 font-body">
                Try adjusting your search keywords or selecting another category.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-5 inline-flex items-center gap-2 bg-[#0B3C5D] text-white font-heading font-bold text-xs uppercase tracking-wider px-6 py-2.5 rounded-full"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div ref={gridRef}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayedArticles.map((article, idx) => {
                  const col = idx % 3;
                  const rowDelay = Math.floor(idx / 3) * 100 + col * 55;
                  const hiddenClass =
                    col === 0
                      ? "-translate-x-5 opacity-0"
                      : col === 1
                      ? "translate-y-5 opacity-0"
                      : "translate-x-5 opacity-0";
                  return (
                    <article
                      key={article.slug}
                      style={{ transitionDelay: gridVisible ? `${rowDelay}ms` : "0ms" }}
                      className={`group h-full rounded-2xl border border-gray-200/80 hover:border-[#00A8A8]/60 bg-white overflow-hidden shadow-sm hover:shadow-md transition-all duration-600 ease-out hover:-translate-y-1 flex flex-col motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
                        gridVisible ? "translate-x-0 translate-y-0 opacity-100" : hiddenClass
                      }`}
                    >
                      <Link href={`/blog/${article.slug}`} className="relative h-48 w-full overflow-hidden block">
                        <Image
                          src={article.image}
                          alt={article.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover object-[center_20%] transition-transform duration-500 group-hover:scale-105"
                        />
                      </Link>
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                            <span className="text-[#00A8A8] uppercase tracking-wider">
                              {article.category}
                            </span>
                            <span className="text-[#64748B]">{article.readTime}</span>
                          </div>
                          <Link href={`/blog/${article.slug}`}>
                            <h3 className="text-lg font-extrabold text-[#0B3C5D] font-heading mt-2 group-hover:text-[#1E5AA8] transition-colors">
                              {article.title}
                            </h3>
                          </Link>
                          <p className="text-xs sm:text-sm text-[#475569] mt-2 leading-relaxed font-body line-clamp-3">
                            {article.excerpt}
                          </p>
                        </div>
                        <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
                          <span className="text-[11px] text-[#64748B] font-medium">
                            {article.author} · {article.date}
                          </span>
                          <Link
                            href={`/blog/${article.slug}`}
                            className="inline-flex items-center gap-1 text-xs font-extrabold text-[#1E5AA8] hover:text-[#0B3C5D]"
                          >
                            <span>Read More</span>
                            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* 6. Load More Articles */}
              <div className="mt-10 text-center">
                {hasMore ? (
                  <button
                    type="button"
                    onClick={() => setVisibleCount((c) => c + LOAD_STEP)}
                    className="group inline-flex items-center gap-2 bg-[#0B3C5D] hover:bg-[#1E5AA8] text-white font-heading font-bold text-xs uppercase tracking-wider px-7 py-3.5 rounded-full transition-colors cursor-pointer"
                  >
                    <span>Load More Articles</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </button>
                ) : (
                  <p className="text-xs font-semibold text-[#64748B]">
                    You have reached the end of the articles list.
                  </p>
                )}
              </div>
            </div>
          )}
        </section>

        {/* 7. Newsletter — Soft Upward Entrance & Subtle Background Light */}
        <section ref={newsletterRef} className="py-12 md:py-16 border-t border-gray-100">
          <div
            className={`relative overflow-hidden rounded-3xl bg-[#0B3C5D] text-white p-8 sm:p-10 text-center max-w-4xl mx-auto transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
              newsletterVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            <div
              className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#00A8A8]/20 blur-3xl pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative z-10">
              <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#FFC107]">
                STAY UPDATED
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-heading mt-2">
                Subscribe to ePathshala Insights
              </h2>
              <p className="text-sm text-white/80 mt-2 max-w-xl mx-auto font-body">
                Receive school updates, academic tips, and student activity highlights directly in your inbox.
              </p>
              {newsletterStatus === "success" ? (
                <div className="mt-6 inline-flex items-center gap-2 bg-white/10 px-5 py-3 rounded-full text-sm font-semibold text-[#FFC107]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{newsletterMsg}</span>
                </div>
              ) : (
                <form
                  onSubmit={handleNewsletterSubmit}
                  noValidate
                  className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto"
                >
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email address"
                    aria-label="Email address for newsletter"
                    className="w-full rounded-full bg-white px-5 py-3 text-sm text-[#0B3C5D] focus:outline-none focus:ring-2 focus:ring-[#FFC107]"
                  />
                  <button
                    type="submit"
                    disabled={newsletterStatus === "loading"}
                    className="w-full sm:w-auto shrink-0 bg-[#FFC107] hover:bg-[#FFB300] disabled:opacity-60 text-[#0B3C5D] font-heading font-extrabold text-xs uppercase tracking-wider px-6 py-3 rounded-full cursor-pointer transition-colors"
                  >
                    {newsletterStatus === "loading" ? "Subscribing..." : "Subscribe"}
                  </button>
                </form>
              )}
              {newsletterStatus === "error" && (
                <p className="text-xs text-[#FFC107] mt-2">{newsletterMsg}</p>
              )}
            </div>
          </div>
        </section>
      </SectionContainer>
    </main>
  );
}
