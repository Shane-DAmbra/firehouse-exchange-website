import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";

export const Route = createFileRoute("/house")({
  head: () => ({
    meta: [{ title: "The House · Firehouse Exchange Website" }],
  }),
  component: HousePage,
});

function HousePage() {
  return (
    <SiteShell>
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:py-16">
        <div className="lg:col-span-5">
          <p className="text-xs font-medium tracking-widest text-ember uppercase">The house</p>
          <h1 className="mt-3 font-display text-4xl font-medium sm:text-5xl">Not a department page.</h1>
        </div>
        <div className="space-y-5 text-lg lg:col-span-7">
          <p>
            Firehouse Exchange is the kitchen table, set in type. It is the company website: who can cover,
            what is spare, and what should not vanish when the group chat scrolls.
          </p>
          <p>Three desks. One board. Nothing leaves the house unless someone on the tour takes it.</p>
        </div>
      </section>

      <section className="bg-station text-paper">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
          <p className="text-xs font-medium tracking-widest text-paper/60 uppercase">How a card moves</p>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            <li>
              <span className="font-display text-4xl text-ember">1</span>
              <p className="mt-3 text-lg">Pin a card to Time, Gear, or Table.</p>
            </li>
            <li>
              <span className="font-display text-4xl text-ember">2</span>
              <p className="mt-3 text-lg">Someone on the tour takes it. The card strikes through.</p>
            </li>
            <li>
              <span className="font-display text-4xl text-ember">3</span>
              <p className="mt-3 text-lg">If the trade falls through, put the card back.</p>
            </li>
          </ol>
          <Link
            to="/board"
            className="mt-10 inline-flex min-h-11 items-center bg-ember px-4 text-sm font-medium text-paper"
          >
            Go to the board
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
