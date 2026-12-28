import Link from "next/link";
import { getAuthor } from "@/lib/stories";

export function SiteHeader() {
  const author = getAuthor();

  return (
    <header className="sticky top-0 z-20 border-b border-[color:var(--line)] bg-[color:var(--paper)]/90 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-5 sm:py-4">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[color:var(--forest)] font-display text-lg text-[color:var(--paper)] shadow-sm">
            {author.name.slice(0, 1)}
          </span>
          <span className="min-w-0">
            <span className="block truncate font-display text-lg leading-none text-[color:var(--ink)] sm:text-xl">
              {author.name}&apos;s Stories
            </span>
            <span className="hidden font-hand text-base text-[color:var(--ink-soft)] sm:inline">
              a young writer&apos;s shelf
            </span>
          </span>
        </Link>
        <nav className="flex shrink-0 items-center gap-2 text-sm font-semibold">
          <Link
            href="/"
            className="hidden rounded-full px-3 py-2 text-[color:var(--ink-soft)] transition hover:bg-[color:var(--paper-deep)] hover:text-[color:var(--ink)] sm:inline"
          >
            Home
          </Link>
          <Link
            href="/stories"
            className="whitespace-nowrap rounded-full bg-[color:var(--amber)] px-4 py-2 text-white shadow-sm transition hover:bg-[color:var(--amber-deep)]"
          >
            Read stories
          </Link>
        </nav>
      </div>
    </header>
  );
}
