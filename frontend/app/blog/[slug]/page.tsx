import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Article, BreadcrumbList, Graph } from "schema-dts";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { LivePhoneText, LiveWhatsAppLink } from "@/components/providers/SitePhoneProvider";
import { BLOG_POSTS } from "@/config/blog";
import { isProductionDomainConfigured, siteConfig } from "@/config/seo";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) {
    return { title: "Article Not Found | Vape Shop Bangalore" };
  }

  return {
    title: `${post.title} | Vape Shop Bangalore`,
    description: post.excerpt,
    ...(isProductionDomainConfigured
      ? {
          alternates: {
            canonical: `/blog/${post.slug}`,
          },
        }
      : {}),
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      locale: siteConfig.locale,
      siteName: siteConfig.brandName,
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const baseUrl = isProductionDomainConfigured ? siteConfig.siteUrl : undefined;
  const articleSchema: Article = {
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    author: {
      "@type": "Organization",
      name: siteConfig.brandName,
    },
    ...(baseUrl ? { mainEntityOfPage: `${baseUrl}/blog/${post.slug}` } : {}),
  };

  const breadcrumbSchema: BreadcrumbList = {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        ...(baseUrl ? { item: `${baseUrl}/` } : {}),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        ...(baseUrl ? { item: `${baseUrl}/blog` } : {}),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
      },
    ],
  };

  const graph: Graph = {
    "@context": "https://schema.org",
    "@graph": [articleSchema, breadcrumbSchema],
  };

  const whatsappMessage = `Hi Vape Shop Bangalore, I read "${post.title}" and want to check stock.`;

  const morePosts = BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
        }}
      />
      <Header />

      <main className="flex-1 bg-neutral-50/50 py-8 sm:py-12">
        <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-medium text-neutral-500 sm:text-sm"
          >
            <Link href="/" className="transition hover:text-red-600">
              Home
            </Link>
            <span>/</span>
            <Link href="/blog" className="transition hover:text-red-600">
              Blog
            </Link>
            <span>/</span>
            <span className="font-semibold text-neutral-900">{post.category}</span>
          </nav>

          {/* Article Card */}
          <div className="mt-5 rounded-3xl border border-neutral-200 bg-white p-6 shadow-xs sm:p-10">
            <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
              <span>{post.date}</span>
              <span>•</span>
              <span>{post.readTime}</span>
              <span>•</span>
              <span className="font-bold text-red-600">{post.category}</span>
            </div>

            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-3xl">
              {post.title}
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
              {post.excerpt}
            </p>

            <div className="mt-8 space-y-6 border-t border-red-100 pt-6">
              {post.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-lg font-extrabold text-neutral-900">
                    {section.heading}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600 sm:text-base">
                    {section.body}
                  </p>
                </section>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-red-200 bg-red-50/60 p-5">
              <div>
                <p className="text-sm font-extrabold text-neutral-900">
                  Need Same-Day Delivery in Bangalore?
                </p>
                <p className="mt-0.5 text-xs text-neutral-600">
                  Message our desk on WhatsApp (<LivePhoneText />) for live stock.
                </p>
              </div>
              <LiveWhatsAppLink
                message={whatsappMessage}
                className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-red-700 sm:text-sm"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Order on WhatsApp</span>
              </LiveWhatsAppLink>
            </div>
          </div>

          {/* Back + More Guides */}
          <div className="mt-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-red-600 hover:text-red-700 sm:text-sm"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to all 20 guides</span>
            </Link>

            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {morePosts.map((item) => (
                <Link
                  key={item.id}
                  href={`/blog/${item.slug}`}
                  className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-xs transition hover:border-red-400"
                >
                  <p className="text-[11px] font-bold text-red-600">{item.category}</p>
                  <h3 className="mt-1 line-clamp-2 text-sm font-extrabold text-neutral-900">
                    {item.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
