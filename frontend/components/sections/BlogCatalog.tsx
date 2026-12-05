"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  type BlogCategory,
} from "@/config/blog";

export function BlogCatalog() {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory>("All");
  const [query, setQuery] = useState<string>("");

  const filteredPosts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;
      const matchesSearch =
        !normalized ||
        post.title.toLowerCase().includes(normalized) ||
        post.excerpt.toLowerCase().includes(normalized) ||
        post.category.toLowerCase().includes(normalized);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, query]);

  return (
    <div>
      {/* Filter Tabs & Search */}
      <div className="mt-6 flex flex-col justify-between gap-4 border-b border-red-100 pb-6 md:flex-row md:items-center">
        <div className="flex flex-wrap gap-2">
          {BLOG_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full border px-4 py-1.5 text-xs font-bold transition ${
                  active
                    ? "border-red-600 bg-red-600 text-white shadow-xs"
                    : "border-neutral-200 bg-white text-neutral-700 hover:border-red-300 hover:text-red-600"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-64">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides..."
            aria-label="Search blog guides"
            className="w-full rounded-full border border-neutral-200 bg-white py-2 pl-10 pr-4 text-xs text-neutral-900 placeholder:text-neutral-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20 sm:text-sm"
          />
        </div>
      </div>

      {/* Blog List */}
      {filteredPosts.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-red-100 bg-white p-10 text-center">
          <p className="text-sm font-bold text-neutral-900">
            No matching guides found
          </p>
          <p className="mt-1 text-xs text-neutral-600">
            Try another keyword or switch category filter.
          </p>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              className="group rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs transition hover:border-red-400 hover:shadow-md sm:p-6"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
                <span>{post.date}</span>
                <span>•</span>
                <span>{post.readTime}</span>
                <span>•</span>
                <span className="font-bold text-red-600">{post.category}</span>
              </div>

              <h2 className="mt-2 text-lg font-extrabold text-neutral-900 transition group-hover:text-red-600 sm:text-xl">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>

              <p className="mt-2 text-xs leading-relaxed text-neutral-600 sm:text-sm">
                {post.excerpt}
              </p>

              <div className="mt-4">
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-red-600 transition hover:text-red-700 sm:text-sm"
                >
                  <span>Read guide</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
