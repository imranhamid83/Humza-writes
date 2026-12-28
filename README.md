# Humza's Stories

A small family website for sharing stories written by Humza.

The site has:

- a welcome page
- a story shelf
- a reading page for each story

Stories live in one file: `src/data/stories.json`. There is no database to look after.

## Run it on this computer

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Add a new story

1. Open `src/data/stories.json`.
2. Copy one of the story blocks inside `"stories"`.
3. Change the `slug`, `title`, `date`, `genre`, `blurb`, `note`, and `paragraphs`.
4. Keep the `slug` short, lowercase, and hyphenated, for example `the-brave-spoon`.
5. Save the file. The new story will appear on the shelf.

Each paragraph is one item in the `paragraphs` list.

## Free hosting

This is a simple Next.js site, so it can be hosted for free on [Vercel](https://vercel.com) or [Cloudflare Pages](https://pages.cloudflare.com).

A database is not needed unless you later want to add stories from a phone without editing the JSON file.

## Privacy

This site uses Humza's first name only. It has no public comments. A grown-up decides what gets published.
