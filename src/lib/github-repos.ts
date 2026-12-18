import type { Project } from "@/data/projects"

const GITHUB_USER = "denislopdev"
const CACHE_KEY = "creative-lab-repos-v2"

const EXCLUDED_REPOS = new Set([
  "denislopdev.github.io",
])

type GithubRepo = {
  id: number
  name: string
  full_name: string
  description: string | null
  html_url: string
  homepage: string | null
  fork: boolean
  archived: boolean
  has_pages: boolean
  topics?: string[]
  language: string | null
  pushed_at: string
  stargazers_count: number
}

type CachePayload = {
  savedAt: number
  projects: Project[]
}

/** Soft cache for instant paint only — never skips a fresh GitHub fetch. */
export function readCachedGithubProjects(): Project[] | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as CachePayload
    if (!parsed?.savedAt || !Array.isArray(parsed.projects)) return null
    return parsed.projects
  } catch {
    return null
  }
}

function writeCache(projects: Project[]) {
  try {
    const payload: CachePayload = { savedAt: Date.now(), projects }
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload))
  } catch {
    // ignore quota / private mode
  }
}

function normalizeHomepage(value: string | null | undefined): string | null {
  const raw = (value || "").trim()
  if (!raw) return null
  if (/^https?:\/\//i.test(raw)) return raw
  return `https://${raw}`
}

function launchUrl(repo: GithubRepo): string {
  const home = normalizeHomepage(repo.homepage)
  if (home) return home
  if (repo.has_pages) return `https://${GITHUB_USER}.github.io/${repo.name}/`
  return repo.html_url
}

function titleFromRepoName(name: string): string {
  return name
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
}

function repoToProject(repo: GithubRepo): Project {
  const description =
    repo.description?.trim() ||
    `Public repository on GitHub — open it to explore the code and latest updates.`
  const topics = (repo.topics || []).slice(0, 3)
  const tags = [
    ...topics.map((t) => t.replace(/-/g, " ")),
    ...(topics.length ? [] : repo.language ? [repo.language] : ["GitHub"]),
  ]

  return {
    id: `gh-${repo.name}`,
    name: titleFromRepoName(repo.name),
    tagline: repo.homepage
      ? "Live project"
      : repo.has_pages
        ? "GitHub Pages"
        : "Open source on GitHub",
    description,
    href: launchUrl(repo),
    image: `https://opengraph.githubassets.com/1/${GITHUB_USER}/${repo.name}`,
    tags,
    githubRepo: repo.name,
  }
}

async function fetchAllPublicRepos(): Promise<GithubRepo[]> {
  const repos: GithubRepo[] = []
  let page = 1

  while (page <= 5) {
    const url = `https://api.github.com/users/${GITHUB_USER}/repos?type=owner&sort=updated&per_page=100&page=${page}`
    const res = await fetch(url, {
      cache: "no-store",
      headers: {
        Accept: "application/vnd.github+json",
      },
    })
    if (!res.ok) {
      throw new Error(`GitHub API ${res.status}`)
    }
    const batch = (await res.json()) as GithubRepo[]
    repos.push(...batch)
    if (batch.length < 100) break
    page += 1
  }

  return repos
}

/** Always hits GitHub so brand-new public repos show up on the next visit. */
export async function fetchGithubProjects(): Promise<Project[]> {
  const repos = await fetchAllPublicRepos()
  const projects = repos
    .filter((repo) => !repo.fork && !repo.archived && !EXCLUDED_REPOS.has(repo.name))
    .sort((a, b) => +new Date(b.pushed_at) - +new Date(a.pushed_at))
    .map(repoToProject)

  writeCache(projects)
  return projects
}

export function splitCuratedAndNew(
  curated: Project[],
  fromGithub: Project[],
): { featured: Project[]; curatedRest: Project[]; fromGithubNew: Project[] } {
  const used = new Set(
    curated
      .map((project) => project.githubRepo?.toLowerCase())
      .filter((key): key is string => Boolean(key)),
  )

  const fromGithubNew = fromGithub.filter((project) => {
    const key = project.githubRepo?.toLowerCase()
    return Boolean(key) && !used.has(key!)
  })

  return {
    featured: curated.filter((p) => p.featured),
    curatedRest: curated.filter((p) => !p.featured),
    fromGithubNew,
  }
}
