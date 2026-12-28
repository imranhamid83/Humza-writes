import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col items-center px-5 py-24 text-center">
      <p className="font-hand text-3xl text-[color:var(--amber)]">Lost page</p>
      <h1 className="mt-3 font-display text-5xl">This story is not on the shelf.</h1>
      <p className="mt-4 text-lg text-[color:var(--ink-soft)]">
        Maybe it is still being written. Let&apos;s go back and choose another book.
      </p>
      <Link
        href="/stories"
        className="mt-8 rounded-full bg-[color:var(--amber)] px-6 py-3 font-semibold text-white"
      >
        Return to the stories
      </Link>
    </main>
  );
}
