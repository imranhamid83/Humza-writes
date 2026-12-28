import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BookCover } from "@/components/book-cover";
import { ReadingProgress } from "@/components/reading-progress";
import {
  formatStoryDate,
  getAdjacentStories,
  getAuthor,
  getStories,
  getStory,
  readingTimeMinutes,
} from "@/lib/stories";

type StoryPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getStories().map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({
  params,
}: StoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const story = getStory(slug);

  if (!story) {
    return { title: "Story not found" };
  }

  return {
    title: story.title,
    description: story.blurb,
  };
}

async function StoryContent({ params }: StoryPageProps) {
  const { slug } = await params;
  const story = getStory(slug);

  if (!story) {
    notFound();
  }

  const author = getAuthor();
  const { previous, next } = getAdjacentStories(story.slug);

  return (
    <>
      <article className="mt-6 rounded-[2rem] border border-[color:var(--line)] bg-[color:var(--card)] px-6 py-8 shadow-[0_18px_40px_rgba(42,33,24,0.08)] sm:px-10 sm:py-12">
        <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-start">
          <BookCover story={story} size="sm" />
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[color:var(--amber)]">
              {story.genre}
            </p>
            <h1 className="mt-2 font-display text-4xl leading-tight sm:text-5xl">
              {story.title}
            </h1>
            <p className="mt-4 text-[color:var(--ink-soft)]">
              By {author.name} · {formatStoryDate(story.date)} ·{" "}
              {readingTimeMinutes(story)} min read
            </p>
            {story.note ? (
              <p className="mt-5 rounded-2xl bg-[color:var(--paper)] px-4 py-3 font-hand text-xl text-[color:var(--forest)]">
                {author.name}&apos;s note: {story.note}
              </p>
            ) : null}
          </div>
        </div>

        <div className="story-body font-story mt-10 text-lg leading-9 text-[color:var(--ink)]">
          {story.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <p className="mt-10 text-center font-hand text-3xl text-[color:var(--amber)]">
          The End
        </p>
      </article>

      <nav className="no-print mt-8 grid gap-4 sm:grid-cols-2">
        {previous ? (
          <Link
            href={`/stories/${previous.slug}`}
            className="rounded-3xl border border-[color:var(--line)] bg-[color:var(--card)] p-5 transition hover:-translate-y-0.5"
          >
            <p className="text-xs uppercase tracking-[0.16em] text-[color:var(--ink-soft)]">
              Older story
            </p>
            <p className="mt-2 font-display text-xl">{previous.title}</p>
          </Link>
        ) : (
          <div />
        )}
        {next ? (
          <Link
            href={`/stories/${next.slug}`}
            className="rounded-3xl border border-[color:var(--line)] bg-[color:var(--card)] p-5 text-right transition hover:-translate-y-0.5"
          >
            <p className="text-xs uppercase tracking-[0.16em] text-[color:var(--ink-soft)]">
              Newer story
            </p>
            <p className="mt-2 font-display text-xl">{next.title}</p>
          </Link>
        ) : null}
      </nav>
    </>
  );
}

export default function StoryPage({ params }: StoryPageProps) {
  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-10">
      <ReadingProgress />
      <p className="no-print">
        <Link
          href="/stories"
          className="font-semibold text-[color:var(--amber)] hover:underline"
        >
          ← Back to the shelf
        </Link>
      </p>
      <Suspense
        fallback={
          <p className="mt-8 font-hand text-2xl text-[color:var(--forest)]">
            Opening the story...
          </p>
        }
      >
        <StoryContent params={params} />
      </Suspense>
    </main>
  );
}
