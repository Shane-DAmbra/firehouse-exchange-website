import { createFileRoute } from "@tanstack/react-router";
import { Board } from "@/components/board";
import { SiteShell } from "@/components/site-shell";

export const Route = createFileRoute("/board")({
  head: () => ({
    meta: [{ title: "The Board · Firehouse Exchange Website" }],
  }),
  component: BoardPage,
});

function BoardPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-medium tracking-widest text-ember uppercase">The board</p>
          <h1 className="mt-3 font-display text-4xl font-medium sm:text-5xl">What is up this tour.</h1>
          <p className="mt-4 text-lg">
            Cards stay on this browser. Taking one strikes it. Put it back if the trade falls through.
          </p>
        </div>
        <Board />
      </section>
    </SiteShell>
  );
}
