import Link from "next/link";
import { BookCover } from "@/components/book-cover";
import { StoryCard } from "@/components/story-card";
import {
  formatStoryDate,
  getAuthor,
  getStories,
  readingTimeMinutes,
} from "@/lib/stories";

export default function HomePage() {
  const author = getAuthor();
  const stories = getStories();
  const featured = stories[0];
  const rest = stories.slice(1, 4);

  return (
    <main>
      <section className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:py-20">
        <div className="hero-panel rounded-[2rem] border border-[color:var(--line)] p-8 shadow-[0_20px_50px_rgba(42,33,24,0.08)] sm:p-10">
          <p className="font-hand text-2xl text-[color:var(--forest)]">
            Hello, I am {author.name}
          </p>
          <h1 className="mt-3 font-display text-5xl leading-[0.95] text-[color:var(--ink)] sm:text-6xl">
            A little shelf for big adventures.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[color:var(--ink-soft)]">
            {author.welcome}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/stories"
              className="rounded-full bg-[color:var(--amber)] px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-[color:var(--amber-deep)]"
            >
              Open the story shelf
            </Link>
            {featured ? (
              <Link
                href={`/stories/${featured.slug}`}
                className="rounded-full bg-[color:var(--card)] px-6 py-3 font-semibold text-[color:var(--ink)] ring-1 ring-[color:var(--line)] transition hover:bg-white"
              >
                Read the newest story
              </Link>
            ) : null}
          </div>
          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-[color:var(--line)] pt-6 text-center">
            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-[color:var(--ink-soft)]">
                Writer
              </dt>
              <dd className="mt-1 font-display text-2xl">{author.name}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-[color:var(--ink-soft)]">
                Age
              </dt>
              <dd className="mt-1 font-display text-2xl">{author.age}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-[color:var(--ink-soft)]">
                Stories
              </dt>
              <dd className="mt-1 font-display text-2xl">{stories.length}</dd>
            </div>
          </dl>
        </div>

        {featured ? (
          <Link
            href={`/stories/${featured.slug}`}
            className="group mx-auto flex max-w-sm flex-col items-center rounded-[2rem] bg-[color:var(--forest)] px-8 py-10 text-center text-[color:var(--paper)] shadow-[0_24px_50px_rgba(47,93,80,0.28)]"
          >
            <p className="font-hand text-2xl text-[color:var(--gold)]">Newest story</p>
            <div className="mt-6 transition group-hover:-translate-y-1">
              <BookCover story={featured} size="lg" />
            </div>
            <h2 className="mt-8 font-display text-3xl leading-tight">{featured.title}</h2>
            <p className="mt-3 text-sm text-white/80">
              {formatStoryDate(featured.date)} · {readingTimeMinutes(featured)} min read
            </p>
          </Link>
        ) : null}
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 pb-8">
        <div className="rounded-[2rem] border border-[color:var(--line)] bg-[color:var(--card)] p-8 sm:p-10">
          <p className="font-hand text-2xl text-[color:var(--amber)]">About the writer</p>
          <h2 className="mt-2 font-display text-3xl">Why these stories are here</h2>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-[color:var(--ink-soft)]">
            {author.about}
          </p>
        </div>
      </section>

      {rest.length > 0 ? (
        <section className="mx-auto w-full max-w-6xl px-5 py-12">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="font-hand text-2xl text-[color:var(--forest)]">From the shelf</p>
              <h2 className="font-display text-4xl">More stories to wander into</h2>
            </div>
            <Link
              href="/stories"
              className="hidden rounded-full px-4 py-2 font-semibold text-[color:var(--amber)] hover:bg-[color:var(--paper-deep)] sm:inline-flex"
            >
              See all
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {rest.map((story) => (
              <StoryCard key={story.slug} story={story} />
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
