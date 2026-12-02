export type Kind = "shift" | "gear" | "table";

export type Post = {
  id: string;
  kind: Kind;
  title: string;
  detail: string;
  meta: string;
  taken: boolean;
};

export const KINDS: { id: Kind; label: string; desk: string; line: string }[] = [
  {
    id: "shift",
    label: "Time",
    desk: "Shifts",
    line: "Cover a tour or give one away. A trade stays up until someone takes it.",
  },
  {
    id: "gear",
    label: "Gear",
    desk: "The rack",
    line: "Hoods, gloves, boots, and whatever is sitting in a locker. First name on the card.",
  },
  {
    id: "table",
    label: "Table",
    desk: "Kitchen",
    line: "Chili, drills, and the thing said at roll call that should be written down.",
  },
];

export const SEED: Post[] = [
  {
    id: "seed-sat",
    kind: "shift",
    title: "Saturday night, Engine — need coverage",
    detail: "1900 to 0700. I can give back a weekday day tour next set.",
    meta: "A shift",
    taken: false,
  },
  {
    id: "seed-hood",
    kind: "gear",
    title: "Large hood, worn twice",
    detail: "Left on the rack after a transfer. Nomex, no patches. First hand up.",
    meta: "Until taken",
    taken: false,
  },
  {
    id: "seed-chili",
    kind: "table",
    title: "Chili, two pots, Wednesday",
    detail: "On by 1700. Sign the card if you are working so we know how many bowls.",
    meta: "Kitchen",
    taken: false,
  },
  {
    id: "seed-ot",
    kind: "shift",
    title: "Thursday day, Truck, overtime open",
    detail: "Posted at roll call. Not a trade — straight OT if you want the seat.",
    meta: "Posted today",
    taken: false,
  },
  {
    id: "seed-boots",
    kind: "gear",
    title: "Looking for station boots, 10.5",
    detail: "Mine split on the last working fire. Will take a decent used pair.",
    meta: "Need",
    taken: false,
  },
  {
    id: "seed-vent",
    kind: "table",
    title: "Ventilation drill, Sunday 0900",
    detail: "Back lot. Bring a hook if you have a spare. Coffee is on the officer.",
    meta: "House",
    taken: false,
  },
];

export const STORAGE_KEY = "fhx-board-v1";
