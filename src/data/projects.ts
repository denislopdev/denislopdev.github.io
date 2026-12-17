export type Project = {
  id: string
  name: string
  tagline: string
  description: string
  href: string
  image: string
  tags: string[]
  featured?: boolean
  /** GitHub repo name for auto-merge / dedupe */
  githubRepo?: string
  archived?: boolean
}

export const projects: Project[] = [
  {
    id: "local-friends",
    name: "Local Friends",
    tagline: "Meet people nearby on a living map of Canada",
    description:
      "Bilingual radio, events, city notes, and chat — no account required. Explore provinces, drop a note, press play.",
    href: "https://localfriends.ca",
    image: "/projects/localfriends.webp",
    tags: ["Map", "Radio", "Canada"],
    featured: true,
    githubRepo: "local-friends",
  },
  {
    id: "casi",
    name: "CASI Interactive House",
    tagline: "Break it virtually. Fix it professionally.",
    description:
      "A living 3D Canadian house: break appliances, call a virtual technician, share the chaos, book a real repair.",
    href: "https://denislopdev.github.io/casi-interactive-house/",
    image: "/projects/casi.webp",
    tags: ["3D", "React", "Three.js"],
    featured: true,
    githubRepo: "casi-interactive-house",
  },
  {
    id: "mixy",
    name: "Mixy",
    tagline: "Search. Press Play. Free Music.",
    description:
      "SoundCloud playlists and tracks, community Top-50, and a clean player that stays free forever.",
    href: "https://mixy.ca",
    image: "/projects/mixy.webp",
    tags: ["Music", "Player"],
    featured: true,
    githubRepo: "mixy",
  },
  {
    id: "radio-mixy",
    name: "Radio.Mixy",
    tagline: "Canadian stations, endless play",
    description:
      "Browse live radio by genre or province, save favourites, and keep listening on any device.",
    href: "https://radio.mixy.ca",
    image: "/projects/radio-mixy.webp",
    tags: ["Radio", "Canada"],
    githubRepo: "radio-mixy",
  },
  {
    id: "players",
    name: "Online Players",
    tagline: "Free M3U and Xtream Codes players",
    description:
      "Browser-based playlist tools with no subscription and no hidden paywall — open, paste, play.",
    href: "https://denislopdev.github.io/online-players-m3u-extreme-code/",
    image: "/projects/players.webp",
    tags: ["IPTV", "Tools"],
    githubRepo: "online-players-m3u-extreme-code",
  },
  {
    id: "image-cleaner",
    name: "Image Cleaner",
    tagline: "Strip metadata. Re-encode. Stay private.",
    description:
      "Resize, convert, and clean images entirely in your browser. Nothing uploads. Nothing leaves the device.",
    href: "https://denislopdev.github.io/image-cleaner/",
    image: "/projects/image-cleaner.webp",
    tags: ["Privacy", "Images"],
    githubRepo: "image-cleaner",
  },
  {
    id: "2039-tools",
    name: "2039 Tools",
    tagline: "QR, color, crop, mockups — local only",
    description:
      "A desk of free design utilities that run in the browser: palettes, QR codes, resizers, HTML editors.",
    href: "https://denislopdev.github.io/2039-tools/",
    image: "/projects/tools2039.webp",
    tags: ["Utilities", "Design"],
    githubRepo: "2039-tools",
  },
  {
    id: "stayvisible",
    name: "StayVisible",
    tagline: "AI promo pages for Canadian businesses",
    description:
      "Paste one link. Get a live page, promo image, and lead form — coast to coast, free to start.",
    href: "https://stayvisible.ca",
    image: "/projects/stayvisible.webp",
    tags: ["Business", "Canada"],
    githubRepo: "stayvisible",
  },
  {
    id: "live-trends",
    name: "StayVisible Live Trends",
    tagline: "Hashtags from what Canada is talking about",
    description:
      "Seven public catalogs and one Ask box. Copy-ready tags from search, news, and Reddit signals.",
    href: "https://stayvisible.ca/live-trends",
    image: "/projects/live-trends.webp",
    tags: ["Trends", "Hashtags"],
    githubRepo: "stayvisible-live-trends",
  },
  {
    id: "45sec",
    name: "45 Seconds Chat",
    tagline: "Meet someone new. Forty-five seconds.",
    description:
      "Random video chat without dating profiles. Extend if you click. Go private if you both want more time.",
    href: "https://45sec.chat",
    image: "/projects/45sec.webp",
    tags: ["Video", "Chat"],
    githubRepo: "45-seconds-chat",
  },
  {
    id: "maya",
    name: "Maya Personal AI Blueprint",
    tagline: "A public blueprint for a local AI workspace",
    description:
      "Chat, skills, memory, projects, and cost controls — a presentation + technical spec you can fork and build.",
    href: "https://denislopdev.github.io/maya-personal-ai-blueprint/",
    image: "/projects/maya.webp",
    tags: ["AI", "Blueprint"],
    githubRepo: "maya-personal-ai-blueprint",
  },
]
