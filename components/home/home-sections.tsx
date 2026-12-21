import Link from "next/link"
import Image from "next/image"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import portrait from "@/lib/images/portrait_hero.jpg"
import { book, author } from "@/lib/book/content"

const container = "mx-auto max-w-[1200px] px-6 lg:px-10"

function SectionHead({ title, link }: { title: string; link?: { href: string; label: string } }) {
  return (
    <div className="lg:col-span-4">
      <h2 className="text-[1.75rem] leading-tight md:text-[2rem]">{title}</h2>
      {link && (
        <Link href={link.href} className="mt-4 inline-flex items-center gap-1.5 text-[0.9375rem] text-(--s-ink-2) hover:text-(--s-ink)">
          {link.label}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  )
}

export function Hero() {
  return (
    <section className="pt-28 pb-16 md:pt-36 md:pb-24">
      <div className={`${container} grid items-end gap-12 lg:grid-cols-12 lg:gap-16`}>
        <div className="lg:col-span-7">
          <p className="mono text-[0.8125rem] text-(--s-ink-3)">Engineer · Founder · Author</p>
          <h1 className="mt-5 text-[3rem] leading-[1.02] tracking-[-0.035em] md:text-[4.5rem] lg:text-[5.25rem]">
            Destiny Ogwuche
          </h1>
          <p className="mt-8 max-w-[34ch] text-[1.375rem] leading-[1.4] text-(--s-ink) md:text-[1.625rem]">
            I build and test hard technology, and I study why it takes root in some places and not in others.
          </p>
          <p className="mt-6 max-w-[58ch] text-[1.0625rem] leading-[1.65] text-(--s-ink-2)">
            Over eight years in semiconductors, medical robotics, carbon capture and marine instrumentation, at ASML,
            Vitestro, Skytree and Nortek. Founder of Ambitful AI. My doctoral research compares the deep tech
            ecosystems of the Netherlands and Nigeria, and it became my first book.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link href={book.path} className="s-btn s-btn-solid">
              About the book
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/contact" className="s-btn s-btn-line">
              Get in touch
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[440px] overflow-hidden rounded-[4px] bg-(--s-line) lg:ml-auto">
            <Image
              src={portrait}
              alt="Portrait of Destiny Ogwuche"
              fill
              priority
              placeholder="blur"
              sizes="(min-width: 1024px) 440px, 90vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>

      <div className={`${container} mt-16 md:mt-24`}>
        <dl className="grid gap-8 border-t border-(--s-line) pt-8 text-[0.9375rem] md:grid-cols-3">
          <div>
            <dt className="mono text-[0.8125rem] text-(--s-ink-3)">Engineering</dt>
            <dd className="mt-2 text-(--s-ink)">ASML, Vitestro, Skytree, Nortek</dd>
          </div>
          <div>
            <dt className="mono text-[0.8125rem] text-(--s-ink-3)">Education</dt>
            <dd className="mt-2 text-(--s-ink)">
              DBA, Golden Gate University · MSc, University of Glasgow · BEng, FUT Minna
            </dd>
          </div>
          <div>
            <dt className="mono text-[0.8125rem] text-(--s-ink-3)">Based in</dt>
            <dd className="mt-2 text-(--s-ink)">Amsterdam, the Netherlands</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}

export function BookBand() {
  return (
    <section className="bg-(--s-dark) py-20 text-(--s-dark-ink) md:py-28" aria-labelledby="home-book">
      <div className={`${container} grid items-center gap-12 lg:grid-cols-12 lg:gap-16`}>
        <div className="lg:col-span-4">
          <Link href={book.path} className="mx-auto block w-52 md:w-60 lg:mx-0">
            <Image
              src={book.coverPath}
              alt={`Cover of ${book.fullTitle}`}
              width={1200}
              height={1800}
              className="h-auto w-full shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
            />
          </Link>
        </div>
        <div className="lg:col-span-8">
          <p className="mono text-[0.8125rem] text-(--s-dark-ink-2)">The book · {book.launchLabel}</p>
          <h2 id="home-book" className="mt-4 text-[2.25rem] leading-[1.08] text-white md:text-[3rem]">
            {book.title}
          </h2>
          <p className="mt-2 text-[1.25rem] text-(--s-dark-ink-2) md:text-[1.375rem]">{book.subtitle}</p>
          <p className="mt-8 max-w-[56ch] text-[1.125rem] leading-[1.6]">{book.pitch}</p>
          <p className="mt-4 max-w-[56ch] text-[1rem] leading-[1.6] text-(--s-dark-ink-2)">
            Built on a doctoral study of Nigeria and the Netherlands: six years of data and 22 interviews with founders,
            investors, academics and policymakers.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href={book.path} className="s-btn bg-white text-[#101418] hover:bg-(--s-dark-ink-2)">
              About the book
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/book/sample" className="s-btn border border-(--s-dark-line) text-white hover:border-white">
              Read the opening free
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

const work = [
  {
    period: "2024 – now",
    org: "Vitestro",
    role: "Verification and Validation Lead",
    summary:
      "Validation strategy for the world's first autonomous robotic phlebotomy device. Co-led commercialisation of the €38M Series B-funded device.",
  },
  {
    period: "2022 – 2024",
    org: "Nortek",
    role: "Technical Project Lead",
    summary: "Technical and commercial lead for more than 22 clients in defence, marine robotics and energy.",
  },
  {
    period: "2021 – 2023",
    org: "ASML",
    role: "Systems Engineer, Qualifications and Test",
    summary: "Qualification and test of EUV lithography systems, with metrology and wafer alignment at nanometre accuracy.",
  },
  {
    period: "2021",
    org: "Skytree",
    role: "Product Test Engineer",
    summary: "Testing atmospheric carbon capture technology at a European Space Agency spinout.",
  },
]

export function Work() {
  return (
    <section className="py-20 md:py-28">
      <div className={`${container} grid gap-10 lg:grid-cols-12 lg:gap-16`}>
        <SectionHead title="Engineering" link={{ href: "/experience", label: "Full experience" }} />
        <ol className="lg:col-span-8">
          {work.map((w) => (
            <li key={w.org} className="grid gap-2 border-t border-(--s-line) py-7 last:border-b md:grid-cols-[9rem_1fr] md:gap-8">
              <p className="mono pt-1 text-[0.8125rem] text-(--s-ink-3)">{w.period}</p>
              <div>
                <h3 className="text-[1.25rem] leading-snug">
                  {w.org}
                  <span className="text-(--s-ink-3)"> · {w.role}</span>
                </h3>
                <p className="mt-2 max-w-[60ch] text-[1rem] leading-[1.6] text-(--s-ink-2)">{w.summary}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

const ventures = [
  {
    name: "Ambitful AI",
    role: "Founder",
    summary:
      "An opportunity intelligence platform that helps ambitious people, especially in Africa, find and win the opportunities they would otherwise never hear about.",
    href: "https://ambitful.ai",
  },
  {
    name: "Meyana Bio Energy",
    role: "Co-founder, Group Lead Engineering · 2018 – 2024",
    summary:
      "Led a 12-person team commercialising a modular waste-to-electricity bioreactor, and secured $155K in non-dilutive funding from Innovate UK and C40 Cities.",
    href: null,
  },
  {
    name: "Tellit",
    role: "Co-founder and CEO",
    summary: "A platform for young Nigerians to publish their voices, stories and ideas.",
    href: "https://tellit.io",
  },
]

export function Ventures() {
  return (
    <section className="bg-(--s-surface) py-20 md:py-28">
      <div className={`${container} grid gap-10 lg:grid-cols-12 lg:gap-16`}>
        <SectionHead title="Ventures" link={{ href: "/ventures", label: "All ventures" }} />
        <div className="grid gap-10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3 lg:gap-8">
          {ventures.map((v) => (
            <div key={v.name} className="border-t border-(--s-ink) pt-5">
              <h3 className="text-[1.25rem]">
                {v.href ? (
                  <a href={v.href} target="_blank" rel="noopener" className="inline-flex items-center gap-1 hover:text-(--s-accent)">
                    {v.name}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  v.name
                )}
              </h3>
              <p className="mono mt-1 text-[0.8125rem] text-(--s-ink-3)">{v.role}</p>
              <p className="mt-4 text-[1rem] leading-[1.6] text-(--s-ink-2)">{v.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Research() {
  return (
    <section className="py-20 md:py-28">
      <div className={`${container} grid gap-10 lg:grid-cols-12 lg:gap-16`}>
        <SectionHead title="Research" link={{ href: "/research", label: "Research and publications" }} />
        <div className="lg:col-span-8">
          <p className="text-[1.375rem] leading-[1.45] md:text-[1.5rem]">
            A comparative analysis of deep tech ecosystems in the Netherlands and Nigeria, using the MIT iEcosystem
            model.
          </p>
          <p className="mt-5 max-w-[62ch] text-[1rem] leading-[1.65] text-(--s-ink-2)">
            Doctoral research at Golden Gate University, San Francisco, combining six years of national data with 22
            interviews. Presented at the ELGCB Conference 2025 at the University of Bolton. The study asks why some places
            turn science into companies and others do not, and what can be built to change that.
          </p>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[0.9375rem]">
            <a
              href="https://greatermanchester.ac.uk/assets/Uploads/Conference-Proceedings.pdf"
              target="_blank"
              rel="noopener"
              className="s-link inline-flex items-center gap-1"
            >
              Conference proceedings
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link href="/ideas" className="s-link">
              Ideas from the book
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

const recognition = [
  { year: "2026", title: "Venture Institute Fellowship, VC Lab" },
  { year: "2025", title: "Deep Tech Venturing and Innovation Programme, DT Launchpad (EU-funded)" },
  { year: "2024", title: "Finalist, Leaders of Africa Research Fellowship" },
  { year: "2023", title: "HightechXL Co-Founder Program" },
  { year: "2022", title: "Global Leadership Scholarship for Doctoral Studies" },
]

export function Recognition() {
  return (
    <section className="border-t border-(--s-line) py-20 md:py-28">
      <div className={`${container} grid gap-10 lg:grid-cols-12 lg:gap-16`}>
        <SectionHead title="Recognition" link={{ href: "/awards", label: "All awards" }} />
        <ul className="lg:col-span-8">
          {recognition.map((r) => (
            <li
              key={r.title}
              className="grid grid-cols-[4.5rem_1fr] gap-4 border-t border-(--s-line) py-4 text-[1.0625rem] last:border-b"
            >
              <span className="mono pt-0.5 text-[0.8125rem] text-(--s-ink-3)">{r.year}</span>
              <span>{r.title}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const press = [
  {
    outlet: "The Sun Nigeria",
    title: "Expert voice on Nigeria's deep tech potential",
    href: "https://thesun.ng/nigeria-must-embrace-bold-brilliant-innovation-to-tackle-global-issues-expert/",
  },
  {
    outlet: "The Sun Nigeria",
    title: "Coverage of the launch of Ambitful AI",
    href: "https://thesun.ng/ambitful-ai-launches-to-fix-africas-hidden-opportunity-crisis-shows-how-to-win/",
  },
  {
    outlet: "FUOYE Engineering Journal",
    title: "Peer-reviewed paper on a robotic fire vehicle using radio-frequency control (2019)",
    href: "https://journal.engineering.fuoye.edu.ng/index.php/engineer/article/view/260",
  },
]

export function Press() {
  return (
    <section className="bg-(--s-surface) py-20 md:py-28">
      <div className={`${container} grid gap-10 lg:grid-cols-12 lg:gap-16`}>
        <SectionHead title="Press and talks" link={{ href: "/press", label: "Press kit" }} />
        <div className="lg:col-span-8">
          <ul>
            {press.map((p) => (
              <li key={p.href} className="border-t border-(--s-line) last:border-b">
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener"
                  className="group grid gap-1 py-5 md:grid-cols-[14rem_1fr_auto] md:items-baseline md:gap-8"
                >
                  <span className="mono text-[0.8125rem] text-(--s-ink-3)">{p.outlet}</span>
                  <span className="text-[1.0625rem] group-hover:text-(--s-accent)">{p.title}</span>
                  <ArrowUpRight className="hidden h-4 w-4 text-(--s-ink-3) group-hover:text-(--s-accent) md:block" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[0.9375rem] leading-[1.6] text-(--s-ink-2)">
            Also featured by Daily Assets and Best of LinkedIn (Venture Capital), and on Global TV. Guest speaker for the
            WAAW Foundation and the iBUILD Young African Initiative.
          </p>
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section className="py-24 md:py-32">
      <div className={`${container} grid gap-10 lg:grid-cols-12 lg:gap-16`}>
        <div className="lg:col-span-8 lg:col-start-5">
          <h2 className="text-[2rem] leading-[1.1] md:text-[2.75rem]">Talks, advisory and technical diligence.</h2>
          <p className="mt-6 max-w-[56ch] text-[1.0625rem] leading-[1.65] text-(--s-ink-2)">
            I speak on deep tech in Africa and Europe, advise founders on verification and funding, and review
            hardware ventures for investors.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link href="/contact" className="s-btn s-btn-solid">
              Get in touch
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a href={`mailto:${author.email}`} className="s-link text-[0.9375rem] text-(--s-ink-2)">
              {author.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
