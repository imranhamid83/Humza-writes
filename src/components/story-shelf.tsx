"use client";

import { useMemo, useState } from "react";
import { StoryCard } from "@/components/story-card";
import type { Story } from "@/lib/stories";

export function StoryShelf({
  stories,
  genres,
}: {
  stories: Story[];
  genres: string[];
}) {
  const [genre, setGenre] = useState("All");

  const visible = useMemo(() => {
    if (genre === "All") {
      return stories;
    }
    return stories.filter((story) => story.genre === genre);
  }, [genre, stories]);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {["All", ...genres].map((item) => {
          const active = item === genre;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setGenre(item)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                active
                  ? "bg-[color:var(--forest)] text-[color:var(--paper)]"
                  : "bg-[color:var(--card)] text-[color:var(--ink-soft)] ring-1 ring-[color:var(--line)] hover:text-[color:var(--ink)]"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>
      {visible.length === 0 ? (
        <p className="rounded-3xl bg-[color:var(--card)] p-8 text-[color:var(--ink-soft)]">
          No stories in this corner of the shelf yet.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((story) => (
            <StoryCard key={story.slug} story={story} />
          ))}
        </div>
      )}
    </div>
  );
}
