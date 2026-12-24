"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Search,
  Clock,
  Calendar,
  Sparkles,
  CheckCircle2,
  X,
} from "lucide-react";
import SectionContainer from "@/components/SectionContainer";
import { MotionReveal } from "@/components/ui/MotionPrimitives";
import { TextRevealWords } from "@/components/ui/InteractiveEffects";
import { BLOG_CATEGORIES, PUBLISHED_ARTICLES } from "./data";

const INITIAL_COUNT = 6;
const LOAD_STEP = 3;

export default function BlogScreen() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All Articles");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortOrder, setSortOrder] = useState<"latest" | "oldest">("latest");
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_COUNT);

  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [newsletterMsg, setNewsletterMsg] = useState("");

  const heroArticle = PUBLISHED_ARTICLES[0];
  const secondaryFeatured = PUBLISHED_ARTICLES.filter((a) => a.featured && a.slug !== heroArticle.slug).slice(0, 2);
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
      {/* 1. Blog Hero Section */}
      <section className="py-12 md:py-16 border-b border-gray-100 bg-gradient-to-b from-[#F8FAFC] to-white overflow-x-clip">
        <SectionContainer>
          <div className="text-center max-w-3xl mx-auto mb-10">
            <MotionReveal direction="up" distance={14}>
              <span className="inline-block text-xs font-bold tracking-[0.22em] uppercase text-[#00A8A8]">
                ePATHSHALA BLOG &amp; INSIGHTS
              </span>
              <h1 className="section-heading text-3xl sm:text-4xl md:text-5xl leading-tight mt-2">
                <TextRevealWords text="Stories, Ideas & Inspiration" delayStepMs={45} />{" "}
                <span className="text-[#1E5AA8]">
                  <TextRevealWords text="for Every Learner" delayStepMs={50} />
                </span>
              </h1>
              <p className="text-sm md:text-base text-[#475569] leading-relaxed font-body mt-3">
                Explore academic updates, parenting guides, student activities, and insights from our Grades 1–10 learning community.
              </p>
            </MotionReveal>
          </div>

          {/* Primary Featured Article */}
          <MotionReveal direction="up" distance={18} delay={80}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl border border-gray-200/80 bg-white p-5 sm:p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="lg:col-span-6 relative h-64 sm:h-80 rounded-2xl overflow-hidden">
                <Image
                  src={heroArticle.image}
                  alt={heroArticle.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-[center_20%]"
                  priority
                />
              </div>
              <div className="lg:col-span-6 space-y-3">
                <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
                  <span className="px-3 py-1 rounded-full bg-[#EFF6FF] text-[#1E5AA8] uppercase tracking-wider">
                    {heroArticle.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#64748B]">
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    {heroArticle.date}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#64748B]">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {heroArticle.readTime}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B3C5D] font-heading leading-snug">
                  {heroArticle.title}
                </h2>
                <p className="text-sm md:text-base text-[#475569] leading-relaxed font-body">
                  {heroArticle.excerpt}
                </p>
                <div className="pt-2">
                  <Link
                    href={`/blog/${heroArticle.slug}`}
                    className="group inline-flex items-center gap-2 bg-[#FFC107] hover:bg-[#FFB300] text-[#0B3C5D] font-heading font-extrabold text-xs sm:text-sm uppercase tracking-wider px-6 py-3 rounded-full shadow-sm transition-all"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </MotionReveal>
        </SectionContainer>
      </section>

      <SectionContainer>
        {/* 2. Secondary Featured & Editor's Picks */}
        <section className="py-10 md:py-12 border-b border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8">
              <h2 className="text-lg font-extrabold text-[#0B3C5D] font-heading mb-4">
                Featured Stories
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {secondaryFeatured.map((article) => (
                  <Link
                    key={article.slug}
                    href={`/blog/${article.slug}`}
                    className="group rounded-2xl border border-gray-200/80 bg-white overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
                  >
                    <div className="relative h-44 w-full overflow-hidden">
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover object-[center_20%] transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#00A8A8]">
                          {article.category}
                        </span>
                        <h3 className="text-base font-extrabold text-[#0B3C5D] font-heading mt-1 group-hover:text-[#1E5AA8] transition-colors">
                          {article.title}
                        </h3>
                        <p className="text-xs text-[#475569] mt-2 line-clamp-2 font-body">
                          {article.excerpt}
                        </p>
                      </div>
                      <div className="mt-4 flex items-center justify-between text-[11px] text-[#64748B] font-semibold">
                        <span>{article.date}</span>
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl bg-[#F8FAFC] border border-gray-200/80 p-5 h-full">
                <h2 className="text-lg font-extrabold text-[#0B3C5D] font-heading flex items-center gap-2 mb-4">
                  <Sparkles className="w-4 h-4 text-[#FFC107]" aria-hidden="true" />
                  Editor&apos;s Picks
                </h2>
                <div className="space-y-4">
                  {editorsPicks.map((pick) => (
                    <Link
                      key={pick.slug}
                      href={`/blog/${pick.slug}`}
                      className="group block pb-3 border-b border-gray-200/70 last:border-b-0 last:pb-0"
                    >
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#1E5AA8]">
                        {pick.category}
                      </span>
                      <h3 className="text-sm font-bold text-[#0B3C5D] group-hover:text-[#00A8A8] transition-colors mt-0.5">
                        {pick.title}
                      </h3>
                      <span className="text-[11px] text-[#64748B]">{pick.readTime}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Search, Sort & Category Navigation */}
        <section className="py-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#64748B] absolute left-4 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(INITIAL_COUNT);
                }}
                placeholder="Search articles, topics, or tags..."
                aria-label="Search blog articles"
                className="w-full rounded-full border border-gray-300 bg-white pl-10 pr-9 py-2.5 text-sm text-[#0B3C5D] focus:outline-none focus:border-[#1E5AA8]"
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

            <div className="flex items-center gap-3">
              <label htmlFor="blog-sort" className="text-xs font-bold text-[#0B3C5D]">
                Sort by:
              </label>
              <select
                id="blog-sort"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as "latest" | "oldest")}
                className="rounded-full border border-gray-300 bg-white px-4 py-2 text-xs font-bold text-[#0B3C5D] focus:outline-none focus:border-[#1E5AA8]"
              >
                <option value="latest">Latest First</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label="Blog categories">
            {BLOG_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    active
                      ? "bg-[#0B3C5D] text-white shadow-sm"
                      : "bg-[#F8FAFC] text-[#475569] border border-gray-200 hover:border-[#1E5AA8]"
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

          {/* 4. Latest Blog Articles Grid */}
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
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayedArticles.map((article, idx) => (
                  <MotionReveal key={article.slug} direction="up" distance={16} delay={(idx % 3) * 60}>
                    <article className="h-full rounded-2xl border border-gray-200/80 bg-white overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col">
                      <Link href={`/blog/${article.slug}`} className="relative h-48 w-full overflow-hidden block group">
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
                            <h3 className="text-lg font-extrabold text-[#0B3C5D] font-heading mt-2 hover:text-[#1E5AA8] transition-colors">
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
                            Read More <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  </MotionReveal>
                ))}
              </div>

              {/* Load More / End of List */}
              <div className="mt-10 text-center">
                {hasMore ? (
                  <button
                    type="button"
                    onClick={() => setVisibleCount((c) => c + LOAD_STEP)}
                    className="inline-flex items-center gap-2 bg-[#0B3C5D] hover:bg-[#1E5AA8] text-white font-heading font-bold text-xs uppercase tracking-wider px-7 py-3.5 rounded-full transition-colors cursor-pointer"
                  >
                    Load More Articles
                  </button>
                ) : (
                  <p className="text-xs font-semibold text-[#64748B]">
                    You have reached the end of the articles list.
                  </p>
                )}
              </div>
            </>
          )}
        </section>

        {/* 5. Newsletter Subscription */}
        <section className="py-12 md:py-16 border-t border-gray-100">
          <div className="rounded-3xl bg-[#0B3C5D] text-white p-8 sm:p-10 text-center max-w-4xl mx-auto">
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
                  className="w-full rounded-full bg-white px-5 py-3 text-sm text-[#0B3C5D] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={newsletterStatus === "loading"}
                  className="w-full sm:w-auto shrink-0 bg-[#FFC107] hover:bg-[#FFB300] disabled:opacity-60 text-[#0B3C5D] font-heading font-extrabold text-xs uppercase tracking-wider px-6 py-3 rounded-full cursor-pointer"
                >
                  {newsletterStatus === "loading" ? "Subscribing..." : "Subscribe"}
                </button>
              </form>
            )}
            {newsletterStatus === "error" && (
              <p className="text-xs text-[#FFC107] mt-2">{newsletterMsg}</p>
            )}
          </div>
        </section>
      </SectionContainer>
    </main>
  );
}
