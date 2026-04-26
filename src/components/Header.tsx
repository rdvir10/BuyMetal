"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { CATEGORIES } from "@/lib/catalog";

const SEARCH_DEPTS = [
  { value: "", label: "All Materials" },
  ...CATEGORIES.map((c) => ({ value: c.key, label: c.label })),
];

const SECONDARY_LINKS = [
  { href: "/shop", label: "All" },
  { href: "/drops", label: "Today's Deals" },
  ...CATEGORIES.map((c) => ({
    href: `/shop?category=${c.key}`,
    label: c.label,
  })),
];

export default function Header() {
  const { itemCount } = useCart();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [dept, setDept] = useState("");

  function onSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (dept) params.set("category", dept);
    router.push(`/shop${params.toString() ? `?${params}` : ""}`);
  }

  return (
    <header className="sticky top-0 z-30">
      {/* Primary dark bar — wraps to two rows on mobile so the search gets full width */}
      <div className="bg-brand-700 text-white">
        <div className="max-w-[1500px] mx-auto px-2 py-2 md:py-0 md:h-[60px] flex flex-wrap items-center gap-2">
          <Link
            href="/"
            className="header-link flex items-center gap-1 px-2 h-12"
          >
            <span aria-hidden className="inline-block w-2 h-2 rounded-full bg-accent" />
            <span className="font-extrabold text-xl sm:text-2xl tracking-tight">
              BuyMetal
            </span>
            <span className="hidden sm:inline text-[11px] text-steel-300 self-end mb-1">.com</span>
          </Link>

          <Link href="/shop" className="header-link hidden lg:flex flex-col h-12 justify-center">
            <span className="text-[11px] text-steel-300 leading-tight">Deliver to</span>
            <span className="font-bold text-sm leading-tight">📍 USA</span>
          </Link>

          {/* Right-side cart — stays on row 1 on mobile so the search can drop to row 2 */}
          <Link
            href="/cart"
            className="header-link relative flex items-end gap-1 h-12 pb-1 ml-auto order-2 md:order-none"
          >
            <span className="relative">
              <CartIcon />
              <span className="absolute -top-1 -right-2 text-accent font-bold text-sm">
                {itemCount}
              </span>
            </span>
            <span className="font-bold text-sm hidden sm:inline">Cart</span>
          </Link>

          <Link
            href="/shop"
            className="header-link hidden lg:flex flex-col h-12 justify-center order-3 md:order-none"
          >
            <span className="text-[11px] text-steel-300 leading-tight">Hello, sign in</span>
            <span className="font-bold text-sm leading-tight">Account &amp; Lists</span>
          </Link>

          <Link
            href="/cart"
            className="header-link hidden lg:flex flex-col h-12 justify-center order-4 md:order-none"
          >
            <span className="text-[11px] text-steel-300 leading-tight">Returns</span>
            <span className="font-bold text-sm leading-tight">&amp; Orders</span>
          </Link>

          {/* Search — full-width on mobile (drops to its own row via flex-wrap), inline on md+ */}
          <form
            onSubmit={onSearch}
            className="order-last md:order-none w-full md:w-auto md:flex-1 flex items-stretch h-10 rounded overflow-hidden focus-within:ring-2 focus-within:ring-accent md:max-w-3xl"
          >
            <select
              value={dept}
              onChange={(e) => setDept(e.target.value)}
              className="hidden sm:block bg-steel-100 hover:bg-steel-200 text-xs text-steel-900 px-2 border-r border-steel-300 focus:outline-none cursor-pointer max-w-[8rem]"
              aria-label="Department"
            >
              {SEARCH_DEPTS.map((d) => (
                <option key={d.value} value={d.value}>
                  {d.label}
                </option>
              ))}
            </select>
            <input
              type="search"
              placeholder="Search materials…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 min-w-0 px-3 text-sm text-steel-900 focus:outline-none"
            />
            <button
              type="submit"
              className="bg-accent hover:bg-accent-dark text-brand-900 px-4 flex items-center justify-center shrink-0"
              aria-label="Search"
            >
              <SearchIcon />
            </button>
          </form>
        </div>
      </div>

      {/* Secondary nav strip */}
      <div className="bg-brand-500 text-white">
        <div className="max-w-[1500px] mx-auto px-2 h-[39px] flex items-center gap-1 overflow-x-auto">
          <button className="header-link inline-flex items-center gap-1 font-bold text-sm whitespace-nowrap">
            ☰ All
          </button>
          {SECONDARY_LINKS.slice(1).map((l) => (
            <Link key={l.href} href={l.href} className="header-link text-sm whitespace-nowrap">
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}

function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="11" cy="11" r="7" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  );
}
