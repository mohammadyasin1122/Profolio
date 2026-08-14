import type { Metadata } from "next";
import { TubesCursor } from "@/components/ui/tubes-cursor";

export const metadata: Metadata = {
  title: "Tubes Cursor",
  description: "Standalone demo of the WebGL tube cursor used on the portfolio.",
};

/** Full-screen demo of the effect on its own — click anywhere to reroll colors. */
export default function TubesPage() {
  return (
    <div className="relative h-screen w-full overflow-hidden bg-black">
      <TubesCursor randomizeOnClick className="fixed inset-0 z-0" />

      <div className="relative z-10 flex h-full select-none flex-col items-center justify-center gap-2.5">
        <h1 className="u-display text-[15vw] font-bold uppercase leading-none text-white [text-shadow:0_0_20px_rgba(0,0,0,1)] sm:text-[80px]">
          Tubes
        </h1>
        <h2 className="u-display text-[11vw] font-medium uppercase leading-none text-white [text-shadow:0_0_20px_rgba(0,0,0,1)] sm:text-[60px]">
          Cursor
        </h2>
        <p className="text-sm leading-none text-white [text-shadow:0_0_20px_rgba(0,0,0,1)] sm:text-xl">
          Click to change colors
        </p>
      </div>
    </div>
  );
}
