import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock, User } from "lucide-react";
import SectionContainer from "@/components/SectionContainer";
import { PUBLISHED_ARTICLES } from "@/screens/Blog/data";

export function generateStaticParams() {
  return PUBLISHED_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = PUBLISHED_ARTICLES.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found | ePathshala" };

  return {
    title: `${article.title} | ePathshala Blog`,
    description: article.excerpt,
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.isoDate,
      images: [{ url: article.image }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const currentIndex = PUBLISHED_ARTICLES.findIndex((a) => a.slug === slug);
  if (currentIndex === -1) notFound();

  const article = PUBLISHED_ARTICLES[currentIndex];
  const prevArticle = currentIndex > 0 ? PUBLISHED_ARTICLES[currentIndex - 1] : null;
  const nextArticle =
    currentIndex < PUBLISHED_ARTICLES.length - 1 ? PUBLISHED_ARTICLES[currentIndex + 1] : null;

  const relatedArticles = PUBLISHED_ARTICLES.filter(
    (a) =>
      a.slug !== article.slug &&
      (a.category === article.category || a.tags.some((t) => article.tags.includes(t)))
  ).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.isoDate,
    author: { "@type": "Organization", name: article.author },
    image: article.image,
  };

  return (
    <main className="bg-white py-12 md:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SectionContainer className="max-w-4xl mx-auto">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E5AA8] hover:text-[#0B3C5D] mb-6"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Blog</span>
        </Link>

        <span className="inline-block px-3 py-1 rounded-full bg-[#EFF6FF] text-xs font-bold uppercase tracking-widest text-[#1E5AA8]">
          {article.category}
        </span>

        <h1 className="section-heading text-2xl sm:text-4xl mt-3 leading-tight">
          {article.title}
        </h1>
        <p className="text-base sm:text-lg text-[#475569] mt-3 font-body">{article.subtitle}</p>

        <div className="flex flex-wrap items-center gap-4 text-xs text-[#64748B] font-semibold mt-4">
          <span className="inline-flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-[#00A8A8]" aria-hidden="true" />
            {article.author}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#00A8A8]" aria-hidden="true" />
            {article.date}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#00A8A8]" aria-hidden="true" />
            {article.readTime}
          </span>
        </div>

        <figure className="my-8">
          <div className="relative h-72 sm:h-96 w-full rounded-3xl overflow-hidden shadow-md">
            <Image
              src={article.image}
              alt={article.title}
              fill
              sizes="(max-width: 768px) 100vw, 896px"
              className="object-cover object-[center_20%]"
              priority
            />
          </div>
          {article.imageCaption && (
            <figcaption className="text-xs text-[#64748B] mt-2 text-center">
              {article.imageCaption}
            </figcaption>
          )}
        </figure>

        {/* Table of Contents */}
        {article.sections.length > 1 && (
          <nav
            aria-label="Table of contents"
            className="rounded-2xl bg-[#F8FAFC] border border-gray-200 p-5 mb-8"
          >
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#0B3C5D] mb-2">
              In This Article
            </h2>
            <ul className="space-y-1.5 text-sm text-[#1E5AA8] font-semibold">
              {article.sections.map((sec) => (
                <li key={sec.id}>
                  <a href={`#${sec.id}`} className="hover:underline">
                    {sec.heading}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {/* Article Body */}
        <article className="space-y-8 text-base text-[#334155] leading-relaxed font-body">
          {article.sections.map((sec) => (
            <section key={sec.id} id={sec.id} className="scroll-mt-24 space-y-4">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B3C5D] font-heading">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
              {sec.bullets && (
                <ul className="list-disc pl-6 space-y-1.5 text-[#334155]">
                  {sec.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
              {sec.quote && (
                <blockquote className="border-l-4 border-[#FFC107] bg-[#FFFDF2] px-5 py-4 rounded-r-2xl italic text-[#0B3C5D] font-medium">
                  &ldquo;{sec.quote}&rdquo;
                </blockquote>
              )}
            </section>
          ))}
        </article>

        {/* Share Links */}
        <div className="mt-10 pt-6 border-t border-gray-200 flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0B3C5D]">
            Share this article:
          </span>
          <div className="flex items-center gap-3 text-xs font-bold">
            <a
              href={`https://wa.me/?text=${encodeURIComponent(article.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full bg-[#F8FAFC] border border-gray-200 text-[#0B3C5D] hover:border-[#00A8A8]"
            >
              WhatsApp
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`/blog/${article.slug}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full bg-[#F8FAFC] border border-gray-200 text-[#0B3C5D] hover:border-[#1E5AA8]"
            >
              LinkedIn
            </a>
          </div>
        </div>

        {/* Previous / Next Navigation */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {prevArticle ? (
            <Link
              href={`/blog/${prevArticle.slug}`}
              className="rounded-2xl border border-gray-200 p-4 hover:border-[#1E5AA8] transition-colors"
            >
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                Previous Article
              </span>
              <p className="text-sm font-extrabold text-[#0B3C5D] mt-1">{prevArticle.title}</p>
            </Link>
          ) : (
            <div />
          )}
          {nextArticle && (
            <Link
              href={`/blog/${nextArticle.slug}`}
              className="rounded-2xl border border-gray-200 p-4 hover:border-[#1E5AA8] transition-colors sm:text-right"
            >
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                Next Article
              </span>
              <p className="text-sm font-extrabold text-[#0B3C5D] mt-1">{nextArticle.title}</p>
            </Link>
          )}
        </div>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="mt-12 pt-10 border-t border-gray-200">
            <h2 className="text-xl font-extrabold text-[#0B3C5D] font-heading mb-6">
              Related Articles
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/blog/${rel.slug}`}
                  className="group rounded-2xl border border-gray-200 overflow-hidden bg-white hover:shadow-md transition-all flex flex-col"
                >
                  <div className="relative h-36 w-full overflow-hidden">
                    <Image
                      src={rel.image}
                      alt={rel.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-[center_20%] transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#00A8A8]">
                        {rel.category}
                      </span>
                      <h3 className="text-sm font-extrabold text-[#0B3C5D] mt-1 group-hover:text-[#1E5AA8]">
                        {rel.title}
                      </h3>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#1E5AA8]">
                      Read More <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </SectionContainer>
    </main>
  );
}
