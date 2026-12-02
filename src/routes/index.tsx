import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

const NAV = [
  { id: "home", label: "Home" },
  { id: "kitchen", label: "In the Kitchen" },
  { id: "job", label: "The job" },
  { id: "rentals", label: "Rentals" },
  { id: "exchange", label: "Marketplace" },
  { id: "vendors", label: "Vendors" },
  { id: "boards", label: "Station boards" },
  { id: "fitness", label: "Physical fitness" },
  { id: "mental", label: "Mental fitness" },
  { id: "baby", label: "Baby exchange" },
  { id: "streaming", label: "Streaming" },
  { id: "reading", label: "Reading & podcasts" },
] as const;

const CITIES = [
  "Everywhere",
  "Chula Vista",
  "Coronado",
  "Imperial Beach",
  "San Diego",
  "North County",
] as const;

type City = (typeof CITIES)[number];

const PHOTOS = [
  {
    id: "kitchen",
    label: "In the Kitchen",
    src: "/kitchen.jpg",
    alt: "Sliced steak with herb butter, garlic bread, and a spinach salad",
  },
  {
    id: "rentals",
    label: "Rentals",
    src: "/rentals.jpg",
    alt: "Oceanfront balcony at sunset with chairs looking over the beach",
  },
  {
    id: "exchange",
    label: "Marketplace",
    src: "/marketplace.jpg",
    alt: "A cobblestone street market with produce, flowers, and stone shops",
  },
  {
    id: "boards",
    label: "Station boards",
    src: "/boards.jpg",
    alt: "The Station Boards mark, a helmet, and a mug on a firehouse bench",
  },
] as const;

const CITY_LINE: Record<City, string> = {
  Everywhere: "SOUTH BAY FIRE FAMILY",
  "Chula Vista": "CHULA VISTA FIREFIGHTER  |  SOUTH SAN DIEGO",
  Coronado: "CORONADO FIREFIGHTER  |  SOUTH SAN DIEGO",
  "Imperial Beach": "IMPERIAL BEACH FIREFIGHTER  |  SOUTH SAN DIEGO",
  "San Diego": "SAN DIEGO FIREFIGHTER",
  "North County": "NORTH COUNTY FIREFIGHTER",
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Firehouse Exchange" },
      {
        name: "description",
        content: "Where the fire family connects. Chula Vista and South San Diego.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const [city, setCity] = useState<City>("Chula Vista");
  const [section, setSection] = useState<(typeof NAV)[number]["id"]>("home");
  const [signingIn, setSigningIn] = useState(false);

  function go(id: (typeof NAV)[number]["id"]) {
    setSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="min-h-screen bg-[#0c0c0c] text-white">
      <header className="border-b border-white/10 bg-[#101010]">
        <div className="mx-auto flex max-w-6xl items-start justify-between gap-4 px-4 pt-4 sm:px-6">
          <p className="text-[15px] font-medium tracking-wide text-white">Firehouse Exchange</p>
          <button
            type="button"
            onClick={() => setSigningIn((open) => !open)}
            className="min-h-9 shrink-0 rounded-md border border-white/30 px-3 text-xs font-medium text-white"
          >
            Sign in
          </button>
        </div>
        {signingIn ? (
          <form
            className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-4 pt-3 sm:px-6"
            onSubmit={(event) => {
              event.preventDefault();
              setSigningIn(false);
            }}
          >
            <label className="sr-only" htmlFor="sign-in-email">
              Email
            </label>
            <input
              id="sign-in-email"
              type="email"
              required
              placeholder="Work email"
              className="h-9 min-w-0 flex-1 rounded-md border border-white/20 bg-black px-3 text-sm text-white placeholder:text-white/40"
            />
            <button type="submit" className="h-9 rounded-md bg-[#e4570e] px-3 text-sm font-medium text-white">
              Continue
            </button>
          </form>
        ) : null}
        <nav className="mx-auto max-w-6xl overflow-x-auto px-4 py-3 sm:px-6" aria-label="Sections">
          <ul className="flex w-max gap-x-4 gap-y-2 text-[13px] text-white/75">
            {NAV.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => go(item.id)}
                  className={`min-h-8 whitespace-nowrap ${
                    section === item.id ? "text-white" : "hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 pb-3 sm:px-6" role="tablist" aria-label="City">
          {CITIES.map((name) => {
            const on = city === name;
            return (
              <button
                key={name}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setCity(name)}
                className={`h-7 shrink-0 rounded-md px-2.5 text-xs font-medium ${
                  on ? "bg-[#e4570e] text-white" : "bg-[#2a2a2a] text-white"
                }`}
              >
                {name}
              </button>
            );
          })}
        </div>
      </header>

      <section id="home" className="relative h-[calc(100svh-10.75rem)] min-h-[480px] bg-black">
        <img
          src="/bay.jpg"
          alt="Two fire engines coming out of the apparatus bay doors"
          className="h-full w-full object-cover object-[center_42%]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/35" />
        <div className="absolute inset-x-0 top-[7%] px-4 text-center sm:top-[9%]">
          <h1 className="font-sign text-[12vw] leading-none font-semibold tracking-[0.08em] text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)] sm:text-7xl lg:text-8xl">
            FIREHOUSE EXCHANGE
          </h1>
          <p className="mt-2 text-[10px] tracking-[0.18em] text-white/90 sm:text-xs">{CITY_LINE[city]}</p>
        </div>
        <p className="font-serif absolute bottom-[14%] left-[6%] max-w-[16rem] text-3xl leading-tight text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)] sm:max-w-md sm:text-5xl">
          Where the fire family connects
        </p>
      </section>

      <section className="bg-black">
        {PHOTOS.map((photo) => (
          <article key={photo.id} id={photo.id} className="scroll-mt-28 border-t border-white/10">
            <img src={photo.src} alt={photo.alt} className="max-h-[78vh] w-full object-cover" />
            <div className="mx-auto flex max-w-6xl items-baseline justify-between gap-4 px-4 py-4 sm:px-6">
              <h2 className="text-xl font-medium">{photo.label}</h2>
              <p className="text-xs tracking-[0.16em] text-white/60 uppercase">{city}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {NAV.filter((item) => item.id !== "home" && !PHOTOS.some((photo) => photo.id === item.id)).map(
            (item) => (
              <li key={item.id} id={item.id} className="scroll-mt-28">
                <button
                  type="button"
                  onClick={() => go(item.id)}
                  className={`w-full rounded-md border px-4 py-4 text-left ${
                    section === item.id ? "border-[#e4570e] bg-[#1a1a1a]" : "border-white/10 bg-[#141414]"
                  }`}
                >
                  <span className="block text-base font-medium">{item.label}</span>
                  <span className="mt-1 block text-xs tracking-wide text-white/55 uppercase">{city}</span>
                </button>
              </li>
            ),
          )}
        </ul>
      </section>
    </div>
  );
}
