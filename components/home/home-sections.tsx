import Link from "next/link"
import Image from "next/image"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import portrait from "@/lib/images/portrait_hero.jpg"
import cleanroom from "@/lib/images/precison-engineer.jpeg"
import lab from "@/lib/images/asml.jpeg"
import talk from "@/lib/images/moment_presentation.jpg"
import masterclass from "@/lib/images/early_masterclass.jpg"
import { book, author } from "@/lib/book/content"
import { ideas } from "@/lib/book/ideas"

const container = "mx-auto max-w-[1200px] px-6 lg:px-10"

function Label({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`mono text-[0.8125rem] text-(--s-ink-3) ${className}`}>{children}</p>
}

function MoreLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="mt-6 inline-flex items-center gap-1.5 text-[0.9375rem] text-(--s-ink) hover:text-(--s-accent)">
      {children}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  )
}

/* 1. Opening: who, what, and a way in */
export function Hero() {
  return (
    <section className="pt-24 pb-12 md:pt-36 md:pb-20">
      <div className={`${container} grid gap-10 lg:grid-cols-12 lg:gap-14`}>
        <div className="lg:col-span-7 lg:pt-4">
          <Label>
            <span className="hidden sm:inline">Destiny Ogwuche · </span>Engineer, founder, author<span className="hidden sm:inline"> · Amsterdam</span>
          </Label>
          <h1 className="serif mt-5 text-[2.375rem] leading-[1.08] md:mt-6 text-(--s-ink) md:text-[3.5rem] lg:text-[4rem]">
            I build hard technology, and I study why it grows in some places and not in others.
          </h1>
          <p className="mt-6 max-w-[60ch] text-[1rem] leading-[1.7] text-(--s-ink-2) md:mt-8 md:text-[1.0625rem]">
            For eight years I have built and tested hard technology: a waste-to-electricity bioreactor in Nigeria, then
            lithography systems at ASML, carbon capture at Skytree, marine instruments at Nortek and the world&apos;s first
            autonomous blood-drawing robot at Vitestro. I grew up in Nigeria. My doctoral research, and the book
            that came out of it, ask why this kind of work is still so hard to do at home, and what would change that.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 md:mt-10">
            <Link href="/book/sample" className="s-btn s-btn-solid w-full justify-center sm:w-auto">
              Read the opening of my book
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a href={`mailto:${author.email}`} className="s-link text-[0.9375rem] text-(--s-ink)">
              Email me
            </a>
          </div>
        </div>

        <figure className="-order-1 lg:order-none lg:col-span-5">
          <div className="relative mx-auto aspect-[4/3] w-full max-w-[460px] sm:aspect-[4/5] overflow-hidden rounded-[3px] bg-(--s-line) lg:ml-auto">
            <Image
              src={portrait}
              alt="Portrait of Destiny Ogwuche"
              fill
              priority
              placeholder="blur"
              sizes="(min-width: 1024px) 460px, 90vw"
              className="object-cover object-[50%_18%] sm:object-top"
            />
          </div>
        </figure>
      </div>
    </section>
  )
}

/* 2. Now: what I am doing at the moment */
const now = [
  { k: "Engineering", v: "Verification and validation lead at Vitestro, on an autonomous robotic phlebotomy device" },
  { k: "Writing", v: `Finishing ${book.title}, ${book.launchLabel.toLowerCase()}` },
  { k: "Building", v: "Ambitful AI, an opportunity intelligence platform for ambitious people in Africa" },
  { k: "Learning", v: "Fellow of the VC Lab Venture Institute, Spring 2026 cohort" },
]

export function Now() {
  return (
    <section aria-labelledby="home-now">
      <div className={container}>
        <div className="grid gap-6 border-t border-(--s-ink) pt-6 md:grid-cols-12">
          <h2 id="home-now" className="mono text-[0.8125rem] font-normal text-(--s-ink-3) md:col-span-3">
            Now
          </h2>
          <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-2 md:col-span-9">
            {now.map((n) => (
              <div key={n.k}>
                <dt className="text-[0.9375rem] font-medium text-(--s-ink)">{n.k}</dt>
                <dd className="mt-1 text-[0.9375rem] leading-[1.55] text-(--s-ink-2)">{n.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

/* 3. Proof: real photographs from the work */
const photos = [
  { src: cleanroom, alt: "Destiny Ogwuche in a cleanroom suit at ASML", caption: "Cleanroom, ASML", pos: "50% 30%" },
  { src: lab, alt: "Destiny Ogwuche working at a laboratory bench", caption: "At the bench", pos: "60% 50%" },
  { src: talk, alt: "Destiny Ogwuche speaking at a Golden Gate University seminar", caption: "Seminar, Golden Gate University", pos: "80% 50%" },
  { src: masterclass, alt: "Destiny Ogwuche teaching a room of participants", caption: "Teaching a masterclass", pos: "15% 50%" },
]

export function Proof() {
  return (
    <section className="py-14 md:py-24" aria-label="Photographs from the work">
      <div className={`${container} -mx-0 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto pb-2 [scrollbar-width:none] md:grid md:grid-cols-4 md:gap-5 md:overflow-visible md:pb-0`}>
        {photos.map((p) => (
          <figure key={p.caption} className="w-[72%] shrink-0 snap-start sm:w-[44%] md:w-auto">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[3px] bg-(--s-line)">
              <Image src={p.src} alt={p.alt} fill placeholder="blur" sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" style={{ objectPosition: p.pos }} />
            </div>
            <figcaption className="mono mt-3 text-[0.75rem] text-(--s-ink-3)">{p.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

/* 4. The path so far: a dated timeline */
const path = [
  { year: "2016", title: "BEng, Federal University of Technology, Minna", note: "First place, NIMechE national engineering competition, student category (2015)" },
  { year: "2018", title: "Co-founded Meyana Bio Energy", note: "A modular waste-to-electricity bioreactor; $155K in non-dilutive funding from Innovate UK and C40 Cities" },
  { year: "2020", title: "MSc Mechatronics, University of Glasgow", note: "Fully funded; modelled an aircraft on the university's flight simulator" },
  { year: "2021", title: "Skytree, then ASML", note: "Carbon capture testing; qualification and test of EUV lithography systems" },
  { year: "2022", title: "Nortek", note: "Technical lead for more than 22 clients in defence, marine robotics and energy" },
  { year: "2024", title: "Vitestro", note: "Validation of the first autonomous robotic phlebotomy device; co-led its commercialisation" },
  { year: "2026", title: "DBA, Golden Gate University", note: "Deep tech ecosystems in the Netherlands and Nigeria; the basis of the book" },
]

export function Path() {
  return (
    <section className="border-t border-(--s-line) py-16 md:py-24" aria-labelledby="home-path">
      <div className={`${container} grid gap-10 lg:grid-cols-12 lg:gap-14`}>
        <div className="lg:col-span-4">
          <h2 id="home-path" className="serif text-[2rem] leading-tight md:text-[2.5rem]">
            The path so far
          </h2>
          <p className="mt-4 max-w-[34ch] text-[1rem] leading-[1.6] text-(--s-ink-2)">
            From an engineering degree in Minna to the cleanrooms of the Netherlands.
          </p>
          <MoreLink href="/experience">Full experience</MoreLink>
        </div>
        <ol className="relative lg:col-span-8">
          <span className="absolute left-[4.5rem] top-3 bottom-3 hidden w-px bg-(--s-line) md:block" aria-hidden="true" />
          {path.map((p) => (
            <li key={p.year + p.title} className="relative grid grid-cols-[3.25rem_1fr] gap-x-4 py-4 md:grid-cols-[4.5rem_1fr] md:gap-x-8">
              <span className="mono pt-0.5 text-[0.875rem] text-(--s-ink)">{p.year}</span>
              <span className="absolute left-[4.5rem] top-[1.55rem] hidden h-[7px] w-[7px] -translate-x-[3px] rounded-full bg-(--s-ink) md:block" aria-hidden="true" />
              <div>
                <p className="text-[1.0625rem] font-medium leading-snug text-(--s-ink)">{p.title}</p>
                <p className="mt-1 text-[0.9375rem] leading-[1.55] text-(--s-ink-2)">{p.note}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* 5. The book */
export function BookBand() {
  return (
    <section className="bg-(--s-dark) py-20 text-(--s-dark-ink) md:py-28" aria-labelledby="home-book">
      <div className={`${container} grid items-center gap-12 lg:grid-cols-12 lg:gap-16`}>
        <div className="lg:col-span-4">
          <Link href={book.path} className="mx-auto block w-40 sm:w-52 md:w-60 lg:mx-0">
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
          <h2 id="home-book" className="serif mt-4 text-[2.5rem] leading-[1.05] text-white md:text-[3.25rem]">
            {book.title}
          </h2>
          <p className="serif mt-2 text-[1.375rem] italic text-(--s-dark-ink-2)">{book.subtitle}</p>
          <p className="mt-8 max-w-[56ch] text-[1.125rem] leading-[1.6]">{book.pitch}</p>
          <blockquote className="mt-8 max-w-[52ch] border-l border-(--s-dark-line) pl-5">
            <p className="serif text-[1.25rem] leading-[1.45] text-white">
              &ldquo;A reason describes the wall. An excuse is what you say when you decide not to look for the door.&rdquo;
            </p>
          </blockquote>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/book/sample" className="s-btn bg-white text-[#101418] hover:bg-(--s-dark-ink-2)">
              Read the opening free
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href={book.path} className="s-btn border border-(--s-dark-line) text-white hover:border-white">
              About the book
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

/* 6. Ideas: what I believe, in my own terms */
const ideaSlugs = ["the-gate", "software-trap", "substitution-tax", "drive-and-depth"]

export function Ideas() {
  const list = ideaSlugs.map((s) => ideas.find((i) => i.slug === s)).filter(Boolean) as typeof ideas
  return (
    <section className="py-16 md:py-28" aria-labelledby="home-ideas">
      <div className={`${container} grid gap-10 lg:grid-cols-12 lg:gap-14`}>
        <div className="lg:col-span-4">
          <h2 id="home-ideas" className="serif text-[2rem] leading-tight md:text-[2.5rem]">
            Ideas I work with
          </h2>
          <p className="mt-4 max-w-[34ch] text-[1rem] leading-[1.6] text-(--s-ink-2)">
            Named in the book, so that founders, investors and governments can argue about the same thing.
          </p>
          <MoreLink href="/ideas">All ideas</MoreLink>
        </div>
        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-8">
          {list.map((i) => (
            <Link key={i.slug} href={`/ideas/${i.slug}`} className="group block border-t border-(--s-line) pt-5">
              <h3 className="serif text-[1.5rem] leading-snug group-hover:text-(--s-accent)">{i.term}</h3>
              <p className="mt-3 text-[0.9375rem] leading-[1.6] text-(--s-ink-2)">{i.definition}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

/* 7. Work with me */
const offers = [
  { title: "Talks", text: "Keynotes and panels on deep tech in Africa and Europe, and on what it takes to build hard technology.", href: "/speaking" },
  { title: "Founder advisory", text: "For hardware and deep tech founders: verification, product validation and non-dilutive funding.", href: "/contact" },
  { title: "Technical diligence", text: "For investors: an engineer's read of a hardware or deep tech venture before you commit.", href: "/contact" },
]

export function WorkWithMe() {
  return (
    <section className="bg-(--s-surface) py-16 md:py-28" aria-labelledby="home-work">
      <div className={container}>
        <h2 id="home-work" className="serif text-[2rem] leading-tight md:text-[2.5rem]">
          Work with me
        </h2>
        <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
          {offers.map((o) => (
            <Link key={o.title} href={o.href} className="group block border-t border-(--s-ink) pt-5">
              <h3 className="flex items-center justify-between text-[1.125rem]">
                {o.title}
                <ArrowUpRight className="h-4 w-4 text-(--s-ink-3) group-hover:text-(--s-accent)" aria-hidden="true" />
              </h3>
              <p className="mt-3 text-[0.9375rem] leading-[1.6] text-(--s-ink-2)">{o.text}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

/* 8. Press */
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
    outlet: "ELGCB Conference 2025",
    title: "Doctoral research on deep tech ecosystems in the Netherlands and Nigeria",
    href: "https://greatermanchester.ac.uk/assets/Uploads/Conference-Proceedings.pdf",
  },
]

export function Press() {
  return (
    <section className="py-20 md:py-24" aria-labelledby="home-press">
      <div className={`${container} grid gap-10 lg:grid-cols-12 lg:gap-14`}>
        <div className="lg:col-span-4">
          <h2 id="home-press" className="serif text-[2rem] leading-tight md:text-[2.5rem]">
            In the press
          </h2>
          <MoreLink href="/press">Press kit</MoreLink>
        </div>
        <ul className="lg:col-span-8">
          {press.map((p) => (
            <li key={p.href} className="border-t border-(--s-line) last:border-b">
              <a href={p.href} target="_blank" rel="noopener" className="group grid gap-1 py-5 md:grid-cols-[13rem_1fr_auto] md:items-baseline md:gap-8">
                <span className="mono text-[0.8125rem] text-(--s-ink-3)">{p.outlet}</span>
                <span className="text-[1.0625rem] group-hover:text-(--s-accent)">{p.title}</span>
                <ArrowUpRight className="hidden h-4 w-4 text-(--s-ink-3) group-hover:text-(--s-accent) md:block" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* 9. Contact */
export function Contact() {
  return (
    <section className="border-t border-(--s-line) py-20 md:py-32">
      <div className={container}>
        <p className="serif max-w-[22ch] text-[2.25rem] leading-[1.1] md:text-[3.5rem]">
          Building something hard? I would like to hear about it.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a href={`mailto:${author.email}`} className="s-link text-[1.125rem] text-(--s-ink) md:text-[1.25rem]">
            {author.email}
          </a>
          <a href={author.linkedin} target="_blank" rel="noopener" className="s-link text-[1rem] text-(--s-ink-2)">
            LinkedIn
          </a>
          <Link href="/contact" className="s-link text-[1rem] text-(--s-ink-2)">
            Contact form
          </Link>
        </div>
      </div>
    </section>
  )
}
