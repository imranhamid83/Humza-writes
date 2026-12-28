import { getAuthor, type Story } from "@/lib/stories";

function Motif({ motif, accent }: { motif: Story["cover"]["motif"]; accent: string }) {
  if (motif === "kite") {
    return (
      <svg viewBox="0 0 120 120" className="h-24 w-24" aria-hidden="true">
        <path d="M60 12 L96 52 L60 92 L24 52 Z" fill={accent} opacity="0.95" />
        <path d="M60 12 L60 92 M24 52 L96 52" stroke="#2a2118" strokeWidth="2" opacity="0.35" />
        <path d="M60 92 C58 104, 70 110, 64 118" fill="none" stroke={accent} strokeWidth="3" />
      </svg>
    );
  }

  if (motif === "map") {
    return (
      <svg viewBox="0 0 120 120" className="h-24 w-24" aria-hidden="true">
        <rect x="22" y="28" width="76" height="64" rx="6" fill={accent} />
        <path d="M34 48 H86 M34 62 H70 M34 76 H78" stroke="#2a2118" strokeWidth="3" opacity="0.35" />
        <circle cx="78" cy="74" r="8" fill="#c46b2c" />
      </svg>
    );
  }

  if (motif === "moon") {
    return (
      <svg viewBox="0 0 120 120" className="h-24 w-24" aria-hidden="true">
        <circle cx="62" cy="58" r="28" fill={accent} />
        <circle cx="74" cy="50" r="22" fill="#14213d" opacity="0.35" />
        <circle cx="28" cy="30" r="3" fill={accent} />
        <circle cx="96" cy="86" r="2.5" fill={accent} />
      </svg>
    );
  }

  if (motif === "boat") {
    return (
      <svg viewBox="0 0 120 120" className="h-24 w-24" aria-hidden="true">
        <path d="M24 70 H96 L84 92 H36 Z" fill={accent} />
        <path d="M60 28 L60 70 L88 70 Z" fill={accent} opacity="0.8" />
        <path d="M20 98 C36 90, 52 106, 68 98 C84 90, 96 104, 108 96" fill="none" stroke={accent} strokeWidth="3" />
      </svg>
    );
  }

  if (motif === "tv") {
    return (
      <svg viewBox="0 0 120 120" className="h-24 w-24" aria-hidden="true">
        <rect x="22" y="30" width="76" height="52" rx="6" fill={accent} />
        <rect x="30" y="38" width="60" height="36" rx="3" fill="#1b2430" opacity="0.35" />
        <path d="M48 88 H72 L78 98 H42 Z" fill={accent} />
        <circle cx="78" cy="48" r="4" fill="#c44536" />
      </svg>
    );
  }

  if (motif === "watch") {
    return (
      <svg viewBox="0 0 120 120" className="h-24 w-24" aria-hidden="true">
        <circle cx="60" cy="66" r="30" fill={accent} />
        <circle cx="60" cy="66" r="22" fill="none" stroke="#3b2a1a" strokeWidth="3" opacity="0.35" />
        <path d="M60 66 L60 50 M60 66 L74 72" stroke="#3b2a1a" strokeWidth="3" strokeLinecap="round" />
        <rect x="54" y="24" width="12" height="12" rx="2" fill={accent} />
        <path d="M50 20 H70" stroke={accent} strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 120" className="h-24 w-24" aria-hidden="true">
      <path
        d="M60 16 L70 46 L102 46 L76 66 L86 96 L60 76 L34 96 L44 66 L18 46 L50 46 Z"
        fill={accent}
      />
    </svg>
  );
}

export function BookCover({
  story,
  size = "md",
}: {
  story: Story;
  size?: "sm" | "md" | "lg";
}) {
  const sizeClass =
    size === "lg" ? "h-72 w-52" : size === "sm" ? "h-40 w-28" : "h-56 w-40";

  return (
    <div
      className={`book-cover relative overflow-hidden rounded-r-md rounded-l-sm shadow-[8px_12px_0_rgba(42,33,24,0.12)] ${sizeClass}`}
      style={{
        background: `linear-gradient(160deg, ${story.cover.from}, ${story.cover.to})`,
      }}
    >
      <div className="absolute inset-y-0 left-0 w-2 bg-black/20" />
      <div className="flex h-full flex-col justify-between p-4 pl-5 text-left">
        <p className="font-hand text-sm tracking-wide text-white/80">{story.genre}</p>
        <div className="flex justify-center">
          <Motif motif={story.cover.motif} accent={story.cover.accent} />
        </div>
        {size === "sm" ? (
          <p className="font-hand text-lg text-white/90">by {getAuthor().name}</p>
        ) : (
          <h3 className="font-display text-lg leading-tight text-white drop-shadow-sm">
            {story.title}
          </h3>
        )}
      </div>
    </div>
  );
}
