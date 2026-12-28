import type { Metadata } from "next";
import { StoryShelf } from "@/components/story-shelf";
import { getAuthor, getGenres, getStories } from "@/lib/stories";

export const metadata: Metadata = {
  title: "Story shelf",
  description: "Every story Humza has published so far.",
};

export default function StoriesPage() {
  const author = getAuthor();
  const stories = getStories();
  const genres = getGenres();

  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-12">
      <p className="font-hand text-2xl text-[color:var(--forest)]">The bookshelf</p>
      <h1 className="mt-2 font-display text-5xl">Stories by {author.name}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-[color:var(--ink-soft)]">
        Pick a book, find a quiet corner, and read. New stories appear here whenever
        a grown-up adds them to the shelf.
      </p>
      <div className="mt-10">
        <StoryShelf stories={stories} genres={genres} />
      </div>
    </main>
  );
}
