export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--border)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <div>
          <p className="font-display text-lg font-semibold tracking-tight text-[var(--lab-paper)]">
            Denis Lop — Creative Lab
          </p>
          <p className="mt-1 text-sm text-[var(--lab-mist)]">
            Built in Edmonton. Free tools for the open web.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-[var(--lab-mist)]">
          <a className="hover:text-[var(--lab-paper)]" href="https://github.com/denislopdev" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="hover:text-[var(--lab-paper)]" href="https://autocontent.ca/" target="_blank" rel="noreferrer">
            AutoContent
          </a>
          <a className="hover:text-[var(--lab-paper)]" href="https://buymeacoffee.com/denislopdev" target="_blank" rel="noreferrer">
            Support
          </a>
        </div>
      </div>
    </footer>
  )
}
