"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronDown, Menu, X } from "lucide-react"
import { ThemeToggle } from "./theme-toggle"

const primary = [
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/ventures", label: "Ventures" },
  { href: "/research", label: "Research" },
  { href: "/book/towards-deep-tech-in-africa", label: "Book" },
  { href: "/speaking", label: "Speaking" },
]

const more = [
  { href: "/ideas", label: "Ideas" },
  { href: "/reading-list", label: "Reading list" },
  { href: "/journal", label: "Journal" },
  { href: "/journal/photos", label: "Photos" },
  { href: "/awards", label: "Awards" },
  { href: "/press", label: "Press" },
]

export function Navigation() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const moreRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
    setMoreOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!moreOpen) return
    const close = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) setMoreOpen(false)
    }
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setMoreOpen(false)
    document.addEventListener("mousedown", close)
    document.addEventListener("keydown", esc)
    return () => {
      document.removeEventListener("mousedown", close)
      document.removeEventListener("keydown", esc)
    }
  }, [moreOpen])

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)
  const moreActive = more.some((l) => isActive(l.href))

  return (
    <header
      className={`site fixed inset-x-0 top-0 z-100 transition-colors duration-300 ${
        scrolled || open ? "bg-(--s-bg)/95 backdrop-blur border-b border-(--s-line)" : "bg-(--s-bg) border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6 lg:px-10" aria-label="Main">
        <Link href="/" className="text-[1.0625rem] font-medium tracking-[-0.01em] text-(--s-ink)">
          Destiny Ogwuche
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {primary.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`text-[0.9375rem] transition-colors hover:text-(--s-ink) ${
                isActive(l.href) ? "text-(--s-ink)" : "text-(--s-ink-2)"
              }`}
            >
              {l.label}
            </Link>
          ))}

          <div className="relative" ref={moreRef}>
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              aria-expanded={moreOpen}
              aria-haspopup="true"
              className={`flex items-center gap-1 text-[0.9375rem] transition-colors hover:text-(--s-ink) ${
                moreActive ? "text-(--s-ink)" : "text-(--s-ink-2)"
              }`}
            >
              More
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${moreOpen ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>
            {moreOpen && (
              <div className="absolute right-0 top-full mt-3 w-48 rounded-md border border-(--s-line) bg-(--s-surface) py-2 shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
                {more.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className={`block px-4 py-2 text-[0.9375rem] hover:bg-(--s-bg) ${
                      isActive(l.href) ? "text-(--s-ink)" : "text-(--s-ink-2)"
                    }`}
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <ThemeToggle />
          <Link href="/contact" className="s-btn s-btn-solid h-9! px-4! text-[0.875rem]!">
            Contact
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 items-center justify-center text-(--s-ink)"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-(--s-line) bg-(--s-bg) lg:hidden">
          <div className="mx-auto max-w-[1200px] px-6 py-6">
            <ul className="grid gap-1">
              {[...primary, ...more].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className={`block py-2 text-[1.0625rem] ${isActive(l.href) ? "text-(--s-ink)" : "text-(--s-ink-2)"}`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/contact" className="s-btn s-btn-solid mt-6 w-full justify-center">
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
