"use client";

// "All articles": Category, Sub-category, search and sort, styled to match superside.com/blog
// (client). Every card is in the server-rendered HTML; this only filters what is shown.

import { useState } from "react";
import { BlogCard } from "@/components/BlogCard";
import { CATEGORY_GROUPS, type Post } from "@/lib/posts";

type Menu = "category" | "sub";

export function BlogBrowser({ posts }: { posts: Post[] }) {
  const [open, setOpen] = useState<Menu | null>(null);
  const [group, setGroup] = useState("");
  const [sub, setSub] = useState("");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("latest");

  const used = new Set(posts.map((p) => p.category));
  const groups = Object.keys(CATEGORY_GROUPS).filter((g) => CATEGORY_GROUPS[g].some((c) => used.has(c)));
  const subs = (group ? CATEGORY_GROUPS[group] : Object.values(CATEGORY_GROUPS).flat()).filter((c) => used.has(c));

  const q = query.trim().toLowerCase();
  const shown = posts
    .filter((p) => !group || CATEGORY_GROUPS[group].includes(p.category))
    .filter((p) => !sub || p.category === sub)
    .filter((p) => !q || `${p.title} ${p.accent} ${p.summary} ${p.category}`.toLowerCase().includes(q))
    .sort((a, b) => (sort === "latest" ? b.published.localeCompare(a.published) : a.published.localeCompare(b.published)));

  const trigger = (menu: Menu, label: string) => (
    <button type="button" className="av-bl-trigger" aria-expanded={open === menu} aria-controls="bl-chips" onClick={() => setOpen(open === menu ? null : menu)}>
      {label}
      <svg width="16" height="16" viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="16" strokeLinecap="round" aria-hidden="true">
        <path d={open === menu ? "M64 64l128 128M192 64L64 192" : "M24 80h208M64 128h128M104 176h48"} />
      </svg>
    </button>
  );

  const options = open === "category" ? groups : subs;
  const selected = open === "category" ? group : sub;
  const choose = (value: string) => {
    if (open === "category") {
      setGroup(value);
      setSub("");
    } else {
      setSub(value);
    }
  };

  return (
    <section className="av-bl-all" aria-labelledby="bl-all">
      <div className="av-container">
        <h2 id="bl-all" className="av-sr-only">
          All articles
        </h2>
        <div className="av-bl-filters">
          <div className="av-bl-triggers">
            {trigger("category", "Category")}
            {trigger("sub", "Sub-category")}
          </div>
          <label className="av-bl-search">
            <span className="av-sr-only">Search articles</span>
            <input type="search" placeholder="Search...." value={query} onChange={(e) => setQuery(e.target.value)} />
          </label>
          <label className="av-bl-sort">
            <span>Sort by</span>
            <span className="av-bl-sort-box">
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="latest">Latest</option>
                <option value="oldest">Oldest</option>
              </select>
              <svg width="12" height="12" viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M208 96l-80 80-80-80" />
              </svg>
            </span>
          </label>
        </div>
        <ul id="bl-chips" className="av-bl-chips" hidden={!open}>
          {open &&
            ["", ...options].map((value) => (
              <li key={value || "all"}>
                <button type="button" aria-pressed={selected === value} onClick={() => choose(value)}>
                  {value || "All"}
                </button>
              </li>
            ))}
        </ul>
        <div className="av-bl-three">
          {shown.map((p) => (
            <BlogCard key={p.href} post={p} sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 360px" />
          ))}
        </div>
        <p className="av-bl-empty" role="status">
          {shown.length === 0 ? "No articles match that search." : ""}
        </p>
      </div>
    </section>
  );
}
