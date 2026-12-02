import { useEffect, useMemo, useState, type FormEvent } from "react";
import { KINDS, SEED, STORAGE_KEY, type Kind, type Post } from "@/lib/board";

const FILTERS: { id: "all" | Kind; label: string }[] = [
  { id: "all", label: "All" },
  { id: "shift", label: "Time" },
  { id: "gear", label: "Gear" },
  { id: "table", label: "Table" },
];

export function Board() {
  const [posts, setPosts] = useState<Post[]>(SEED);
  const [ready, setReady] = useState(false);
  const [filter, setFilter] = useState<"all" | Kind>("all");
  const [kind, setKind] = useState<Kind>("shift");
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Post[];
        if (Array.isArray(parsed) && parsed.length > 0) setPosts(parsed);
      }
    } catch {
      /* keep the seed board */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  }, [posts, ready]);

  const visible = useMemo(
    () => (filter === "all" ? posts : posts.filter((post) => post.kind === filter)),
    [filter, posts],
  );

  function postCard(event: FormEvent) {
    event.preventDefault();
    const nextTitle = title.trim();
    const nextDetail = detail.trim();
    if (!nextTitle) {
      setError("Give the card a title.");
      return;
    }
    setPosts((current) => [
      {
        id: `user-${Date.now()}`,
        kind,
        title: nextTitle,
        detail: nextDetail || "Posted to the house board.",
        meta: "Just posted",
        taken: false,
      },
      ...current,
    ]);
    setTitle("");
    setDetail("");
    setError("");
    setFilter("all");
  }

  function toggle(id: string) {
    setPosts((current) =>
      current.map((post) => (post.id === id ? { ...post, taken: !post.taken } : post)),
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <form onSubmit={postCard} className="flex flex-col gap-4 lg:col-span-4">
        <p className="font-sans text-xs font-medium tracking-widest text-ember uppercase">
          Post a card
        </p>
        <label className="flex flex-col gap-2 text-sm text-muted">
          Desk
          <select
            value={kind}
            onChange={(event) => setKind(event.target.value as Kind)}
            className="min-h-11 border border-line bg-paper px-3 text-base text-ink"
          >
            {KINDS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-2 text-sm text-muted">
          Title
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="What the company should see"
            className="min-h-11 border border-line bg-paper px-3 text-base text-ink placeholder:text-muted"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-muted">
          Detail
          <textarea
            value={detail}
            onChange={(event) => setDetail(event.target.value)}
            rows={4}
            placeholder="Watch, size, or when."
            className="border border-line bg-paper px-3 py-3 text-base text-ink placeholder:text-muted"
          />
        </label>
        {error ? <p className="text-sm text-ember">{error}</p> : null}
        <button
          type="submit"
          className="min-h-11 bg-ember px-4 text-sm font-medium tracking-wide text-paper"
        >
          Pin it to the board
        </button>
      </form>

      <div className="lg:col-span-8">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter the board">
          {FILTERS.map((item) => {
            const on = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setFilter(item.id)}
                className={`min-h-11 px-4 text-sm ${
                  on ? "bg-station text-paper" : "border border-line text-ink"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <ul className="mt-6 divide-y divide-line border-y border-line">
          {visible.length === 0 ? (
            <li className="py-8 text-muted">Nothing on this desk. Pin a card and it will sit here.</li>
          ) : (
            visible.map((post) => {
              const label = KINDS.find((item) => item.id === post.kind)?.label ?? post.kind;
              return (
                <li key={post.id} className="grid gap-3 py-5 sm:grid-cols-[7rem_1fr_auto] sm:items-start">
                  <p className="text-xs font-medium tracking-widest text-ember uppercase">{label}</p>
                  <div className={post.taken ? "opacity-50" : undefined}>
                    <h3 className="font-display text-2xl leading-tight font-medium text-ink">
                      {post.taken ? <s>{post.title}</s> : post.title}
                    </h3>
                    <p className="mt-1 text-base text-ink">{post.detail}</p>
                    <p className="mt-2 text-sm text-muted">{post.meta}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggle(post.id)}
                    className="min-h-11 self-start border border-station px-4 text-sm text-station sm:mt-1"
                  >
                    {post.taken ? "Put back" : "I'll take it"}
                  </button>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </div>
  );
}
