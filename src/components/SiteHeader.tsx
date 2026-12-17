import { Button } from "@/components/ui/button"

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <a href="#top" className="font-display text-sm font-semibold tracking-[0.18em] text-[var(--lab-paper)] uppercase">
          Denis Lop
        </a>
        <nav className="flex items-center gap-2 sm:gap-3">
          <Button asChild variant="ghost" size="sm" className="text-[var(--lab-mist)] hover:text-[var(--lab-paper)]">
            <a href="#projects">Projects</a>
          </Button>
          <Button
            asChild
            size="sm"
            className="bg-[var(--lab-amber)] text-[var(--primary-foreground)] hover:bg-[color-mix(in_oklab,var(--lab-amber),white_12%)]"
          >
            <a href="https://github.com/denislopdev" target="_blank" rel="noreferrer">
              GitHub
            </a>
          </Button>
        </nav>
      </div>
    </header>
  )
}
