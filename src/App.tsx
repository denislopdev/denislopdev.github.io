import { Hero } from "@/components/Hero"
import { ProjectGrid } from "@/components/ProjectGrid"
import { SiteFooter } from "@/components/SiteFooter"
import { SiteHeader } from "@/components/SiteHeader"

export default function App() {
  return (
    <div id="top" className="min-h-svh">
      <SiteHeader />
      <main>
        <Hero />
        <ProjectGrid />
      </main>
      <SiteFooter />
    </div>
  )
}
