import Link from "next/link"

const site = [
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Ventures", href: "/ventures" },
  { label: "Research", href: "/research" },
  { label: "Speaking", href: "/speaking" },
  { label: "Contact", href: "/contact" },
]

const book = [
  { label: "Towards Deep Tech in Africa", href: "/book/towards-deep-tech-in-africa" },
  { label: "Read the opening free", href: "/book/sample" },
  { label: "Ideas", href: "/ideas" },
  { label: "Reading list", href: "/reading-list" },
  { label: "Press kit", href: "/press" },
]

const elsewhere = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ogwuche-destiny-innosuccess/" },
  { label: "Ambitful AI", href: "https://ambitful.ai" },
  { label: "Tellit", href: "https://tellit.io" },
  { label: "Email", href: "mailto:ogwuche.innosuccess@gmail.com" },
]

function Column({ title, links, external }: { title: string; links: { label: string; href: string }[]; external?: boolean }) {
  return (
    <div>
      <h2 className="mono text-[0.8125rem] font-normal text-(--s-ink-3)">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            {external ? (
              <a href={l.href} target={l.href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener" className="text-[0.9375rem] text-(--s-ink-2) hover:text-(--s-ink)">
                {l.label}
              </a>
            ) : (
              <Link href={l.href} className="text-[0.9375rem] text-(--s-ink-2) hover:text-(--s-ink)">
                {l.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="site border-t border-(--s-line) bg-(--s-bg)">
      <div className="mx-auto max-w-[1200px] px-6 py-16 lg:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="text-[1.0625rem] font-medium text-(--s-ink)">
              Destiny Ogwuche
            </Link>
            <p className="mt-3 max-w-[36ch] text-[0.9375rem] leading-[1.6] text-(--s-ink-2)">
              Deep tech engineer, founder and author, based in Amsterdam.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 md:col-span-7">
            <Column title="Site" links={site} />
            <Column title="Book" links={book} />
            <Column title="Elsewhere" links={elsewhere} external />
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-(--s-line) pt-6 text-[0.8125rem] text-(--s-ink-3) sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Destiny Innosuccess Ogwuche</p>
          <Link href="/privacy" className="hover:text-(--s-ink)">
            Privacy
          </Link>
        </div>
      </div>
    </footer>
  )
}
