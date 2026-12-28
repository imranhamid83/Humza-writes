import Link from "next/link";
import { BookCover } from "@/components/book-cover";
import { formatStoryDate, readingTimeMinutes, type Story } from "@/lib/stories";

export function StoryCard({ story }: { story: Story }) {
  return (
    <Link
      href={`/stories/${story.slug}`}
      className="story-card group flex flex-col gap-5 rounded-[1.6rem] border border-[color:var(--line)] bg-[color:var(--card)] p-5 shadow-[0_10px_30px_rgba(42,33,24,0.06)] transition hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(42,33,24,0.12)]"
    >
      <div className="flex justify-center pt-2">
        <BookCover story={story} />
      </div>
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[color:var(--amber)]">
          {story.genre}
        </p>
        <h2 className="mt-2 font-display text-2xl leading-tight text-[color:var(--ink)]">
          {story.title}
        </h2>
        <p className="mt-3 text-[color:var(--ink-soft)]">{story.blurb}</p>
        <p className="mt-4 text-sm text-[color:var(--ink-soft)]">
          {formatStoryDate(story.date)} · {readingTimeMinutes(story)} min read
        </p>
      </div>
    </Link>
  );
}
