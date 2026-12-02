import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { formatRead } from "@/lib/legislature/format";

const LINKS = [
  { to: "/week", label: "This week" },
  { to: "/upcoming", label: "Speak" },
  { to: "/bills", label: "Bills" },
  { to: "/hearings", label: "Past hearings" },
  { to: "/members", label: "Legislators" },
] as const;

export function SideMark({ side }: { side: string }) {
  if (side !== "R" && side !== "D" && side !== "both") return null;
  const label = side === "both" ? "Both" : side;
  const tone = side === "R" ? "bg-gop-bg text-gop" : side === "D" ? "bg-dem-bg text-dem" : "bg-mix-bg text-mix";
  const name = side === "R" ? "Republican sponsors" : side === "D" ? "Democratic sponsors" : "Sponsors from both parties";
  return (
    <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-sm font-medium ${tone}`}>
      {label}
      <span className="sr-only">, {name}</span>
    </span>
  );
}

export function lifeClass(life: string): string {
  if (life === "Became law") return "text-law";
  if (life === "Ended") return "text-ended";
  return "";
}

export function CopyLink() {
  const [copied, setCopied] = useState(false);

  return (
    <button
      type="button"
      className="text-sm font-medium text-accent"
      onClick={() => {
        void navigator.clipboard.writeText(window.location.href).then(() => {
          setCopied(true);
          window.setTimeout(() => setCopied(false), 2000);
        });
      }}
    >
      <span aria-live="polite">{copied ? "Link copied" : "Copy link"}</span>
    </button>
  );
}

export function Shell({
  generatedAt,
  children,
}: {
  generatedAt: string;
  children: React.ReactNode;
}) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-20 focus:rounded-lg focus:bg-accent focus:px-3 focus:py-2 focus:text-accent-fg"
      >
        Skip to content
      </a>
      <header className="border-b border-line bg-paper">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-4 min-[840px]:flex-row min-[840px]:items-end min-[840px]:justify-between">
          <Link to="/" className="block shrink-0">
            <p className="text-sm font-medium tracking-wide whitespace-nowrap text-muted">New Hampshire General Court</p>
            <p className="font-serif text-2xl font-medium tracking-tight whitespace-nowrap text-ink hover:text-accent">
              Concord Record
            </p>
          </Link>
          <nav className="flex flex-wrap gap-x-1 min-[840px]:flex-nowrap min-[840px]:justify-end" aria-label="Primary">
            {LINKS.map((link) => {
              const active = pathname === link.to || pathname.startsWith(`${link.to}/`);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={
                    active
                      ? "inline-flex h-11 items-center rounded-lg bg-accent px-3 text-sm font-medium whitespace-nowrap text-accent-fg"
                      : "inline-flex h-11 items-center rounded-lg px-3 text-sm font-medium whitespace-nowrap text-ink hover:bg-chip"
                  }
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>
      <main id="content" className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        {children}
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-6 text-sm text-muted sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p>Public legislative data, rearranged. Not an official General Court site.</p>
            <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
              <a href="https://gc.nh.gov" className="font-medium text-accent" target="_blank" rel="noreferrer">
                General Court
              </a>
              <Link to="/schedule" className="font-medium text-accent">
                Boards and commissions
              </Link>
            </p>
          </div>
          <p>Record read {formatRead(generatedAt)}.</p>
        </div>
      </footer>
    </div>
  );
}

export function PageIntro({
  kicker,
  title,
  lede,
}: {
  kicker?: string;
  title: string;
  lede: string;
}) {
  return (
    <header className="mb-8 max-w-3xl">
      {kicker ? <p className="mb-2 text-sm font-medium text-muted">{kicker}</p> : null}
      <h1 className="font-serif text-4xl font-medium tracking-tight text-ink">{title}</h1>
      <p className="mt-3 text-lg text-muted">{lede}</p>
    </header>
  );
}

export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block text-sm font-medium text-ink">
      {label}
      <div className="mt-1">{children}</div>
    </label>
  );
}

export const controlClass =
  "h-11 w-full rounded-lg border border-line bg-raised px-3 text-base text-ink outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export function Pager({
  page,
  pages,
  total,
  aside,
  previous,
  next,
}: {
  page: number;
  pages: number;
  total: number;
  aside?: React.ReactNode;
  previous?: React.ReactNode;
  next?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
      <p className="text-muted">
        {total.toLocaleString()} records
        {pages > 1 ? ` · page ${page} of ${pages}` : ""}
      </p>
      {aside || pages > 1 ? (
        <div className="flex flex-wrap items-center gap-2">
          {aside}
          {pages > 1 ? (
            <>
              {previous ?? <span className="inline-flex h-11 items-center rounded-lg px-3 text-faint">Previous</span>}
              {next ?? <span className="inline-flex h-11 items-center rounded-lg px-3 text-faint">Next</span>}
            </>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
