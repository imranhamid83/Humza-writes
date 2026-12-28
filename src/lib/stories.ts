import catalog from "@/data/stories.json";

export type StoryMotif = "kite" | "map" | "moon" | "boat" | "star" | "watch" | "tv";

export type Story = {
  slug: string;
  title: string;
  date: string;
  genre: string;
  blurb: string;
  cover: {
    from: string;
    to: string;
    accent: string;
    motif: StoryMotif;
  };
  note?: string;
  paragraphs: string[];
};

export type Author = {
  name: string;
  age: number;
  tagline: string;
  welcome: string;
  about: string;
  grownupNote: string;
};

export type Catalog = {
  author: Author;
  stories: Story[];
};

const data = catalog as Catalog;

export function getAuthor(): Author {
  return data.author;
}

export function getStories(): Story[] {
  return [...data.stories].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
}

export function getStory(slug: string): Story | undefined {
  return data.stories.find((story) => story.slug === slug);
}

export function getGenres(): string[] {
  return [...new Set(getStories().map((story) => story.genre))];
}

export function getAdjacentStories(slug: string): {
  previous: Story | null;
  next: Story | null;
} {
  const stories = getStories();
  const index = stories.findIndex((story) => story.slug === slug);

  if (index === -1) {
    return { previous: null, next: null };
  }

  return {
    previous: stories[index + 1] ?? null,
    next: stories[index - 1] ?? null,
  };
}

export function formatStoryDate(date: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`));
}

export function readingTimeMinutes(story: Story): number {
  const words = story.paragraphs.join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 140));
}
