import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

const LINKS = [
  { to: "/", label: "Home", exact: true },
  { to: "/board", label: "The Board", exact: true },
  { to: "/house", label: "The House", exact: true },
] as const;

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <div className="h-1 bg-ember" />
      <header className="border-b border-station bg-station text-paper">
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-x-6 gap-y-2 px-5 py-5 sm:px-8">
          <Link to="/" className="min-h-11">
            <p className="text-xs font-medium tracking-widest text-paper/70 uppercase">Firehouse Exchange</p>
            <p className="font-display text-3xl leading-none font-medium tracking-tight sm:text-4xl">
              Firehouse <span className="italic">Exchange</span>
            </p>
          </Link>
          <nav className="flex flex-wrap gap-1 text-sm" aria-label="Pages">
            {LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.exact }}
                className="inline-flex min-h-11 items-center px-3 text-paper/70"
                activeProps={{
                  className:
                    "inline-flex min-h-11 items-center px-3 text-paper underline decoration-ember decoration-2 underline-offset-8",
                }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-6 text-sm text-muted sm:px-8">
          <p className="font-display text-lg text-ink">Firehouse Exchange</p>
          <nav className="flex gap-4" aria-label="Footer">
            <Link to="/board" className="min-h-11 py-3 hover:text-ink">
              The Board
            </Link>
            <Link to="/house" className="min-h-11 py-3 hover:text-ink">
              The House
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
