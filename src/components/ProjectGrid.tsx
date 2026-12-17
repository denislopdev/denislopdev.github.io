import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { projects as curatedProjects, type Project } from "@/data/projects"
import { fetchGithubProjects, mergeProjects } from "@/lib/github-repos"
import { ExternalLink } from "lucide-react"

function ProjectTile({ project, large = false }: { project: Project; large?: boolean }) {
  return (
    <article
      className={`project-tile group flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[rgb(18_25_34_/0.86)] backdrop-blur-sm ${
        large ? "sm:col-span-2 sm:grid sm:grid-cols-2" : ""
      }`}
    >
      <a
        href={project.href}
        target="_blank"
        rel="noreferrer"
        className={`relative block overflow-hidden ${large ? "min-h-56 sm:min-h-full" : "aspect-[16/10]"}`}
        aria-label={`Open ${project.name}`}
      >
        <img
          src={project.image}
          alt=""
          className="h-full w-full object-cover"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[rgb(11_16_22_/0.55)] via-transparent to-transparent" />
      </a>

      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-[var(--border)] px-2 py-0.5 text-[11px] tracking-wide text-[var(--lab-mist)] uppercase"
            >
              {tag}
            </span>
          ))}
        </div>
        <div>
          <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--lab-paper)] sm:text-2xl">
            {project.name}
          </h3>
          <p className="mt-1 text-sm font-medium text-[var(--lab-teal)]">{project.tagline}</p>
          <p className="mt-3 text-sm leading-relaxed text-[var(--lab-mist)]">{project.description}</p>
        </div>
        <div className="mt-auto pt-1">
          <Button
            asChild
            className="rounded-xl bg-[var(--lab-amber)] text-[var(--primary-foreground)] hover:bg-[color-mix(in_oklab,var(--lab-amber),white_12%)]"
          >
            <a href={project.href} target="_blank" rel="noreferrer">
              Launch
              <ExternalLink data-icon="inline-end" />
            </a>
          </Button>
        </div>
      </div>
    </article>
  )
}

export function ProjectGrid() {
  const [items, setItems] = useState<Project[]>(curatedProjects)
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error">("idle")
  const [extraCount, setExtraCount] = useState(0)

  useEffect(() => {
    let cancelled = false
    setStatus("loading")

    fetchGithubProjects()
      .then((fromGithub) => {
        if (cancelled) return
        const merged = mergeProjects(curatedProjects, fromGithub)
        setItems(merged)
        setExtraCount(Math.max(0, merged.length - curatedProjects.length))
        setStatus("ready")
      })
      .catch(() => {
        if (cancelled) return
        setItems(curatedProjects)
        setExtraCount(0)
        setStatus("error")
      })

    return () => {
      cancelled = true
    }
  }, [])

  const featured = items.filter((p) => p.featured)
  const rest = items.filter((p) => !p.featured)

  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <div className="max-w-2xl">
        <p className="font-display text-xs font-semibold tracking-[0.3em] text-[var(--lab-amber)] uppercase">
          Projects
        </p>
        <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-[var(--lab-paper)] sm:text-5xl">
          Open something. Press play.
        </h2>
        <p className="mt-4 text-base leading-relaxed text-[var(--lab-mist)]">
          Featured experiments stay curated. New public GitHub repos from Denis Lop appear here automatically.
        </p>
        <p className="mt-2 text-sm text-[var(--lab-mist)]/80" aria-live="polite">
          {status === "loading" && "Checking GitHub for new repositories…"}
          {status === "ready" &&
            (extraCount > 0
              ? `Loaded ${extraCount} additional public ${extraCount === 1 ? "repository" : "repositories"} from GitHub.`
              : "Synced with GitHub — no new public repositories beyond the featured set.")}
          {status === "error" && "Showing curated projects — GitHub sync unavailable right now."}
        </p>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {featured.map((project) => (
          <ProjectTile key={project.id} project={project} large />
        ))}
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((project) => (
          <ProjectTile key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}
