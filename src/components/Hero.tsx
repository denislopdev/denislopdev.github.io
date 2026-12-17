import { Button } from "@/components/ui/button"
import { ArrowDownRight } from "lucide-react"

const mosaic = [
  "/projects/localfriends.webp",
  "/projects/casi.webp",
  "/projects/mixy.webp",
]

export function Hero() {
  return (
    <section className="lab-grain relative isolate min-h-[100svh] overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        {/* Four-panel mosaic: portrait on half the screen, three project stills on the other half */}
        <div className="mesh-drift absolute inset-[-2%] grid grid-cols-1 gap-2 opacity-55 sm:grid-cols-2 sm:gap-3 sm:opacity-60">
          <div className="min-h-[48svh] overflow-hidden sm:min-h-full">
            <img
              src="/portrait.webp"
              alt=""
              className="h-full w-full object-cover object-[center_18%] sm:min-h-[104svh]"
            />
          </div>
          <div className="grid min-h-[48svh] grid-rows-3 gap-2 sm:min-h-full sm:gap-3">
            {mosaic.map((src) => (
              <div key={src} className="overflow-hidden">
                <img src={src} alt="" className="h-full w-full object-cover sm:min-h-[34svh]" />
              </div>
            ))}
          </div>
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(11_16_22_/0.55)_0%,rgb(11_16_22_/0.62)_40%,rgb(11_16_22_/0.94)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[var(--lab-ink)] to-transparent" />
      </div>

      <div className="mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 sm:px-8 sm:pb-20">
        <p className="reveal font-display text-xs font-semibold tracking-[0.35em] text-[var(--lab-teal)] uppercase sm:text-sm">
          Creative Lab
        </p>
        <h1 className="reveal reveal-delay-1 font-display mt-4 max-w-4xl text-5xl leading-[0.95] font-semibold tracking-tight text-[var(--lab-paper)] sm:text-7xl lg:text-8xl">
          Denis Lop
        </h1>
        <p className="reveal reveal-delay-2 mt-5 max-w-xl text-base leading-relaxed text-[var(--lab-mist)] sm:text-lg">
          Free browser tools, interactive experiments, and small apps for people who want to press play — not fill out a form.
        </p>
        <div className="reveal reveal-delay-3 mt-8 flex flex-wrap items-center gap-3">
          <Button
            asChild
            size="lg"
            className="h-11 rounded-xl px-5 text-base bg-[var(--lab-amber)] text-[var(--primary-foreground)] hover:bg-[color-mix(in_oklab,var(--lab-amber),white_12%)]"
          >
            <a href="#projects">
              Explore projects
              <ArrowDownRight data-icon="inline-end" />
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-11 rounded-xl border-[var(--border)] bg-transparent px-5 text-base text-[var(--lab-paper)] hover:bg-white/5"
          >
            <a href="https://buymeacoffee.com/denislopdev" target="_blank" rel="noreferrer">
              Buy me a coffee
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
