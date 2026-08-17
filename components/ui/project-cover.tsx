"use client";

import Image from "next/image";

/**
 * Deterministic hue from the project name, so a given project always gets the
 * same cover across reloads and re-renders.
 */
function hueFor(name: string) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % 360;
  return h;
}

/**
 * Preview panel for a project card.
 *
 * Real screenshots are the goal — drop a file in `public/projects/` and set
 * `image` on the project in `lib/data.ts` and it is used instead. Until then
 * this renders a procedural cover: a two-tone mesh keyed to the project name
 * with the initials set large. It reads as a deliberate design system rather
 * than a missing-image placeholder.
 */
export function ProjectCover({
  name,
  image,
  className = "",
}: {
  name: string;
  image?: string;
  className?: string;
}) {
  const hue = hueFor(name);
  const initials = name
    .replace(/[^A-Za-z ]/g, " ")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <div
      className={`relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-line bg-bg-inset ${className}`}
    >
      {image ? (
        <Image
          src={image}
          alt={`${name} preview`}
          fill
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
        />
      ) : (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08]"
            style={{
              background: `
                radial-gradient(120% 90% at 18% 12%, hsl(${hue} 72% 58% / 0.55), transparent 60%),
                radial-gradient(110% 90% at 85% 88%, hsl(${(hue + 62) % 360} 78% 54% / 0.45), transparent 62%),
                linear-gradient(140deg, #101015, #08080a 70%)
              `,
            }}
          />
          {/* hairline grid, echoes an iOS layout guide */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.14]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)",
              backgroundSize: "44px 44px",
              maskImage:
                "radial-gradient(120% 100% at 50% 0%, #000 30%, transparent 75%)",
            }}
          />
          <span
            aria-hidden="true"
            className="u-display absolute bottom-3 right-5 text-[5rem] leading-none text-white/10"
          >
            {initials}
          </span>
        </>
      )}

      {/* keeps badges and titles legible over any cover */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#08080a] via-transparent to-transparent"
      />
    </div>
  );
}
