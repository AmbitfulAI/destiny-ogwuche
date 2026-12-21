import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Hero, Now, Proof, Path, BookBand, Ideas, WorkWithMe, Press, Contact } from "@/components/home/home-sections"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

export default function HomePage() {
  return (
    <div className="site min-h-screen bg-(--s-bg)">
      <Navigation />
      <main>
        <Hero />
        <Now />
        <Proof />
        <Path />
        <BookBand />
        <Ideas />
        <WorkWithMe />
        <Press />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
