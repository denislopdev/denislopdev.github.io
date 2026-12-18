import type { Project } from "@/data/projects"

const GITHUB_USER = "denislopdev"
const CACHE_KEY = "creative-lab-repos-v3"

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

function pagesBase(repo: GithubRepo): string | null {
  const home = normalizeHomepage(repo.homepage)
  if (home?.includes(`${GITHUB_USER}.github.io`)) return home.endsWith("/") ? home : `${home}/`
  if (repo.has_pages) return `https://${GITHUB_USER}.github.io/${repo.name}/`
  return null
}

function titleFromRepoName(name: string): string {
  return name
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
}

/** Creative Lab branded cover — used when a project has no real preview art. */
export function brandedCover(title: string, accent = "#2fbfa3"): string {
  const label = escapeXml(title)
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0b1016"/>
      <stop offset="55%" stop-color="#121922"/>
      <stop offset="100%" stop-color="#0b1016"/>
    </linearGradient>
    <radialGradient id="r" cx="82%" cy="18%" r="55%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.42"/>
      <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="r2" cx="12%" cy="88%" r="45%">
      <stop offset="0%" stop-color="#e4a35a" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#e4a35a" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <rect width="1200" height="630" fill="url(#r)"/>
  <rect width="1200" height="630" fill="url(#r2)"/>
  <circle cx="980" cy="120" r="180" fill="${accent}" fill-opacity="0.08"/>
  <text x="72" y="118" font-family="Georgia, 'Times New Roman', serif" font-size="28" fill="${accent}" letter-spacing="6">CREATIVE LAB</text>
  <text x="72" y="320" font-family="Georgia, 'Times New Roman', serif" font-size="64" fill="#f3efe6">${label}</text>
  <rect x="72" y="360" width="120" height="4" fill="#e4a35a"/>
  <text x="72" y="520" font-family="Arial, sans-serif" font-size="24" fill="#9aa6b5">Denis Lop</text>
</svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

function matchMeta(html: string, property: string): string | null {
  const patterns = [
    new RegExp(
      `property=["']og:${property}["']\\s+content=["']([^"']+)["']`,
      "i",
    ),
    new RegExp(
      `content=["']([^"']+)["']\\s+property=["']og:${property}["']`,
      "i",
    ),
    new RegExp(
      `name=["']${property}["']\\s+content=["']([^"']+)["']`,
      "i",
    ),
    new RegExp(
      `content=["']([^"']+)["']\\s+name=["']${property}["']`,
      "i",
    ),
  ]
  for (const pattern of patterns) {
    const match = html.match(pattern)
    if (match?.[1]) return match[1].trim()
  }
  return null
}

async function urlExists(url: string): Promise<boolean> {
  try {
    const head = await fetch(url, { method: "HEAD", cache: "no-store" })
    if (head.ok) return true
    // Some hosts reject HEAD — fall back to a tiny GET range when possible
    const get = await fetch(url, {
      method: "GET",
      cache: "no-store",
      headers: { Range: "bytes=0-0" },
    })
    return get.ok || get.status === 206
  } catch {
    return false
  }
}

const COMMON_OG_PATHS = [
  "og.svg",
  "og.png",
  "og.jpg",
  "og-image.png",
  "og-image.jpg",
  "og-image.webp",
  "og/default.svg",
  "preview.png",
  "preview.jpg",
  "assets/og.png",
  "assets/og-image.png",
]

async function resolveRepoMedia(
  repo: GithubRepo,
  title: string,
): Promise<{ image: string; description?: string }> {
  const base = pagesBase(repo)
  let description: string | undefined
  let image: string | undefined

  if (base) {
    try {
      const page = await fetch(base, { cache: "no-store" })
      if (page.ok) {
        const html = await page.text()
        const ogImage = matchMeta(html, "image")
        if (ogImage && !/opengraph\.githubassets\.com/i.test(ogImage)) {
          image = ogImage
        }
        description = matchMeta(html, "description") || undefined
      }
    } catch {
      // continue to path probing
    }

    if (!image) {
      for (const path of COMMON_OG_PATHS) {
        const candidate = new URL(path, base).toString()
        if (await urlExists(candidate)) {
          image = candidate
          break
        }
      }
    }
  }

  if (!image) {
    const rawCandidates = [
      `https://raw.githubusercontent.com/${GITHUB_USER}/${repo.name}/main/public/og.svg`,
      `https://raw.githubusercontent.com/${GITHUB_USER}/${repo.name}/main/public/og-image.png`,
      `https://raw.githubusercontent.com/${GITHUB_USER}/${repo.name}/main/public/og/default.svg`,
      `https://raw.githubusercontent.com/${GITHUB_USER}/${repo.name}/main/og-image.png`,
    ]
    for (const candidate of rawCandidates) {
      if (await urlExists(candidate)) {
        image = candidate
        break
      }
    }
  }

  return {
    image: image || brandedCover(title),
    description,
  }
}

async function repoToProject(repo: GithubRepo): Promise<Project> {
  const title = titleFromRepoName(repo.name)
  const topics = (repo.topics || []).slice(0, 3)
  const tags = [
    ...topics.map((t) => t.replace(/-/g, " ")),
    ...(topics.length ? [] : repo.language ? [repo.language] : ["GitHub"]),
  ]

  const media = await resolveRepoMedia(repo, title)

  const description =
    repo.description?.trim() ||
    media.description?.trim() ||
    `Public repository on GitHub — open it to explore the code and latest updates.`

  return {
    id: `gh-${repo.name}`,
    name: title,
    tagline: repo.homepage
      ? "Live project"
      : repo.has_pages
        ? "GitHub Pages"
        : "Open source on GitHub",
    description,
    href: launchUrl(repo),
    image: media.image,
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

/** Map repos with limited concurrency so image lookups stay snappy. */
async function mapWithConcurrency<T, R>(
  items: T[],
  limit: number,
  mapper: (item: T) => Promise<R>,
): Promise<R[]> {
  const results = new Array<R>(items.length)
  let next = 0

  async function worker() {
    while (next < items.length) {
      const index = next
      next += 1
      results[index] = await mapper(items[index])
    }
  }

  const workers = Array.from({ length: Math.min(limit, items.length) }, () => worker())
  await Promise.all(workers)
  return results
}

/** Always hits GitHub so brand-new public repos show up on the next visit. */
export async function fetchGithubProjects(): Promise<Project[]> {
  const repos = await fetchAllPublicRepos()
  const filtered = repos
    .filter((repo) => !repo.fork && !repo.archived && !EXCLUDED_REPOS.has(repo.name))
    .sort((a, b) => +new Date(b.pushed_at) - +new Date(a.pushed_at))

  const projects = await mapWithConcurrency(filtered, 4, repoToProject)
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
