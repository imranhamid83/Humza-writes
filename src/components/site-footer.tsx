import { getAuthor, getStories } from "@/lib/stories";

export function SiteFooter() {
  const author = getAuthor();
  const count = getStories().length;

  return (
    <footer className="mt-auto border-t border-[color:var(--line)] bg-[color:var(--paper-deep)]">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-5 py-8 text-sm text-[color:var(--ink-soft)] sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-lg text-[color:var(--ink)]">
            {count} {count === 1 ? "story" : "stories"} on the shelf
          </p>
          <p className="mt-1 max-w-xl">{author.grownupNote}</p>
        </div>
        <p className="font-hand text-lg text-[color:var(--forest)]">
          Keep writing, {author.name}.
        </p>
      </div>
    </footer>
  );
}
