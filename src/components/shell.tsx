import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { billsSearchFor, readFocus, type Focus } from "@/lib/legislature/device";
import { formatRead } from "@/lib/legislature/format";
import { configureTraffic, sendVisit } from "@/lib/legislature/traffic-client";

const LINKS = [
  { to: "/week", label: "This week", also: [] },
  { to: "/upcoming", label: "Speak", also: [] },
  { to: "/bills", label: "Bills", also: ["/bill", "/watching", "/committee"] },
  { to: "/hearings", label: "Past hearings", also: [] },
  { to: "/members", label: "Legislators", also: ["/member"] },
] as const;

export function SideMark({ side, large = false }: { side: string; large?: boolean }) {
  if (side !== "R" && side !== "D" && side !== "both" && side !== "I") return null;
  const label = side === "both" ? "Both" : side;
  const tone =
    side === "R" ? "border border-gop bg-gop/30 text-gop" : side === "D" ? "border border-dem bg-dem/30 text-dem" : side === "both" ? "border border-mix bg-mix/30 text-mix" : "border border-line bg-ink/8 text-ink";
  const name = side === "R" ? "Republican" : side === "D" ? "Democrat" : side === "both" ? "Sponsors from both parties" : "Independent";
  const size = large ? "px-2.5 py-1 text-lg" : "px-1.5 text-xs leading-5";
  return (
    <span className={`inline-flex items-center rounded-md font-medium ${size} ${tone}`}>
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
  const [share, setShare] = useState(false);

  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    setShare(coarse && typeof navigator.share === "function");
  }, []);

  function copy() {
    void navigator.clipboard.writeText(window.location.href).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <button
      type="button"
      className="text-sm font-medium text-accent"
      onClick={() => {
        if (!share) {
          copy();
          return;
        }
        void navigator.share({ title: document.title, url: window.location.href }).catch((error: unknown) => {
          if (error instanceof DOMException && error.name === "AbortError") return;
          copy();
        });
      }}
    >
      <span aria-live="polite">{copied ? "Link copied" : share ? "Share" : "Copy link"}</span>
    </button>
  );
}

export function Shell({
  generatedAt,
  readOk = true,
  readError = "",
  lastSuccess = "",
  counting = false,
  topics = [],
  towns = [],
  children,
}: {
  generatedAt: string;
  readOk?: boolean;
  readError?: string;
  lastSuccess?: string;
  counting?: boolean;
  topics?: string[];
  towns?: string[];
  children: React.ReactNode;
}) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [billFocus, setBillFocus] = useState<Focus | null>(null);

  useEffect(() => {
    configureTraffic({ counting, topics, towns });
  }, [counting, topics, towns]);

  useEffect(() => {
    if (!counting) return;
    sendVisit(pathname);
  }, [pathname, counting]);

  useEffect(() => {
    setBillFocus(readFocus());
  }, [pathname]);

  return (
    <div className="min-h-screen bg-desk sm:px-4 sm:py-6">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-30 focus:rounded-lg focus:bg-accent focus:px-3 focus:py-2 focus:text-accent-fg"
      >
        Skip to content
      </a>
      <div className="sheet mx-auto flex min-h-screen w-full max-w-6xl flex-col sm:min-h-[calc(100vh-3rem)] sm:rounded-md">
      <header>
        <div className="px-4 pt-5 sm:px-6">
          <Link to="/" className="block">
            <p className="text-xs font-medium tracking-[0.18em] text-accent uppercase">The Unofficial NH General Court</p>
            <p className="mt-1 font-serif text-4xl font-medium tracking-tight text-ink hover:text-accent">Concord Record</p>
          </Link>
          <div className="mt-3 h-0.5 bg-ink" />
          <div className="mt-0.5 h-px bg-accent" />
        </div>
      </header>
      <nav className="sticky top-0 z-20 border-b border-line/70 bg-paper/95 backdrop-blur-sm" aria-label="Primary">
        <div className="flex w-full flex-wrap px-2 sm:px-4">
            {LINKS.map((link) => {
              const active =
                pathname === link.to ||
                pathname.startsWith(`${link.to}/`) ||
                link.also.some((path) => pathname === path || pathname.startsWith(`${path}/`));
              return link.to === "/bills" && billFocus ? (
                <Link
                  key={link.to}
                  to="/bills"
                  search={billsSearchFor(billFocus)}
                  aria-current={active ? "page" : undefined}
                  className={
                    active
                      ? "inline-flex h-11 items-center px-3 text-sm font-medium whitespace-nowrap text-ink underline decoration-accent decoration-2 underline-offset-8"
                      : "inline-flex h-11 items-center px-3 text-sm font-medium whitespace-nowrap text-muted hover:text-ink"
                  }
                >
                  {link.label}
                </Link>
              ) : (
                <Link
                  key={link.to}
                  to={link.to}
                  aria-current={active ? "page" : undefined}
                  className={
                    active
                      ? "inline-flex h-11 items-center px-3 text-sm font-medium whitespace-nowrap text-ink underline decoration-accent decoration-2 underline-offset-8"
                      : "inline-flex h-11 items-center px-3 text-sm font-medium whitespace-nowrap text-muted hover:text-ink"
                  }
                >
                  {link.label}
                </Link>
              );
            })}
        </div>
      </nav>
      {readOk ? null : (
        <p className="border-b border-line bg-raised" role="status">
          <span className="block w-full px-4 py-3 text-sm text-ink sm:px-6">
            The last read failed. This is the previous record{lastSuccess ? `, from ${formatRead(lastSuccess)}` : ""}. {readError}
          </span>
        </p>
      )}
      <main id="content" className="w-full flex-1 px-4 py-8 sm:px-6">
        {children}
      </main>
      <footer className="mt-auto border-t-2 border-ink">
        <div className="w-full px-4 py-6 text-sm text-muted sm:px-6">
          <p>Public legislative data, rearranged. Not an official General Court site.</p>
          <p className="mt-1">This site counts visits. It does not keep a name or an address.</p>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
            <nav aria-label="Also on the record" className="flex flex-wrap gap-x-4 gap-y-1">
              <Offsite href="https://gc.nh.gov" className="font-medium text-accent">
                General Court
              </Offsite>
              <Link to="/official" className="font-medium text-accent">
                The official record
              </Link>
              <Link to="/schedule" className="font-medium text-accent">
                Meeting schedule
              </Link>
              <Link to="/watching" className="font-medium text-accent">
                Following
              </Link>
              <Link to="/settings" className="font-medium text-accent">
                Settings
              </Link>
            </nav>
            <p>Record read {formatRead(generatedAt)}.</p>
          </div>
        </div>
      </footer>
      </div>
    </div>
  );
}

export function PageIntro({
  kicker,
  title,
  lede,
  children,
}: {
  kicker?: string;
  title: string;
  lede: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="mb-8 max-w-3xl">
      {kicker ? <p className="mb-2 text-xs font-medium tracking-[0.16em] text-muted uppercase">{kicker}</p> : null}
      <h1 className="border-b border-ink pb-3 font-serif text-4xl font-medium tracking-tight text-ink">{title}</h1>
      <p className="mt-3 text-lg text-muted">{lede}</p>
      {children}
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

export const sectionClass = "w-fit border-t-2 border-ink pt-2 font-serif text-2xl font-medium tracking-tight scroll-mt-6";

export function OnThisPage({ links }: { links: { href: string; label: string }[] }) {
  if (links.length < 2) return null;
  return (
    <nav aria-label="On this page" className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-t-2 border-ink pt-3 text-sm">
      <span className="text-xs font-medium tracking-wide text-muted uppercase">On this page</span>
      {links.map((link) => (
        <a key={link.href} href={link.href} className="text-ink underline decoration-line underline-offset-4 hover:text-accent">
          {link.label}
        </a>
      ))}
    </nav>
  );
}
export const chipClass = "rounded-md border border-line bg-chip px-2 py-1 text-xs font-medium text-ink";
export const buttonClass =
  "inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-accent px-4 font-medium text-accent-fg";
export const pageLinkClass = "inline-flex h-11 items-center rounded-md border border-line bg-raised px-3 font-medium shadow-[0_1px_2px_rgba(28,25,22,0.05)]";
export const pageNextClass = "inline-flex h-11 items-center rounded-md bg-accent px-3 font-medium text-accent-fg";

export const controlClass =
  "h-11 w-full rounded-md border border-line bg-field px-3 text-base text-ink shadow-[inset_0_1px_2px_rgba(28,25,22,0.04)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export function Pager({
  page,
  pages,
  total,
  unit = "records",
  note,
  aside,
  previous,
  next,
}: {
  page: number;
  pages: number;
  total: number;
  unit?: string;
  note?: string;
  aside?: React.ReactNode;
  previous?: React.ReactNode;
  next?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 text-sm sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
      <p className="text-muted">
        {total.toLocaleString()} {unit}
        {note ? ` · ${note}` : ""}
        {pages > 1 ? ` · page ${page} of ${pages}` : ""}
      </p>
      {aside || pages > 1 ? (
        <div className="flex flex-nowrap items-center gap-2">
          {aside}
          {pages > 1 ? (
            <>
              {previous ?? (
                <span className="inline-flex h-11 items-center rounded-md px-3 text-faint">
                  <PageWord direction="back">Previous</PageWord>
                </span>
              )}
              {next ?? (
                <span className="inline-flex h-11 items-center rounded-md px-3 text-faint">
                  <PageWord direction="forward">Next</PageWord>
                </span>
              )}
            </>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export function BillNumber({ number, className, label = true, labelClassName = "text-sm" }: { number: string; className?: string; label?: boolean; labelClassName?: string }) {
  const match = /^([A-Za-z]+)\s*(.*)$/.exec(number.trim());
  const kind = match ? BILL_KINDS[match[1].toUpperCase()] : undefined;
  if (!kind) return <span className={className}>{number}</span>;
  return (
    <span className={["inline-flex items-baseline gap-3", className].filter(Boolean).join(" ")}>
      <span>
        <span aria-hidden="true">{number}</span>
        <span className="sr-only">
          {kind.spoken} {match?.[2]}
        </span>
      </span>
      {label ? (
        <span aria-hidden="true" className={`font-sans font-normal text-muted ${labelClassName}`}>
          {kind.label}
        </span>
      ) : null}
    </span>
  );
}

export function ChamberWord({ number, className = "shrink-0 text-sm text-muted" }: { number: string; className?: string }) {
  const match = /^([A-Za-z]+)/.exec(number.trim());
  const label = match ? BILL_KINDS[match[1].toUpperCase()]?.label : "";
  if (!label) return null;
  return <span aria-hidden="true" className={className}>{label}</span>;
}

const BILL_KINDS: Record<string, { spoken: string; label: string }> = {
  HB: { spoken: "House bill", label: "House" },
  SB: { spoken: "Senate bill", label: "Senate" },
  HR: { spoken: "House resolution", label: "Resolution" },
  HCR: { spoken: "House concurrent resolution", label: "Resolution" },
  CACR: { spoken: "Constitutional amendment", label: "Amendment" },
};

function Mark({ children, className = "h-4 w-4" }: { children: React.ReactNode; className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={`inline-block shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

export function SearchMark() {
  return (
    <Mark>
      <circle cx="7" cy="7" r="4.25" />
      <path d="M10.5 10.5 13.5 13.5" />
    </Mark>
  );
}

export function CalendarMark() {
  return (
    <Mark>
      <rect x="2.25" y="3.25" width="11.5" height="10.5" rx="1.25" />
      <path d="M2.25 6.75h11.5M5.25 2v2.5M10.75 2v2.5" />
    </Mark>
  );
}

export function SpeakMark() {
  return (
    <Mark className="h-5 w-5 text-muted">
      <path d="M2.75 3.25h7.5a1 1 0 0 1 1 1V8.5a1 1 0 0 1-1 1H6.25L4 12.25V9.5H2.75a1 1 0 0 1-1-1V4.25a1 1 0 0 1 1-1z" />
    </Mark>
  );
}

export function WeekMark() {
  return (
    <Mark className="h-5 w-5 text-muted">
      <rect x="2.5" y="3.5" width="11" height="10" rx="1.25" />
      <path d="M2.5 6.5h11M5.5 2.5v2M10.5 2.5v2" />
    </Mark>
  );
}

export function PersonMark() {
  return (
    <Mark className="h-5 w-5 text-muted">
      <circle cx="8" cy="5" r="2" />
      <path d="M3.75 13.25v-.4A3.25 3.25 0 0 1 7 9.6h2a3.25 3.25 0 0 1 3.25 3.25v.4" />
    </Mark>
  );
}

export function ExternalMark() {
  return (
    <Mark className="h-3.5 w-3.5">
      <path d="M6.5 3.5H3.75A1.25 1.25 0 0 0 2.5 4.75v7.5c0 .69.56 1.25 1.25 1.25h7.5c.69 0 1.25-.56 1.25-1.25V9.5" />
      <path d="M9 2.5h4.5V7" />
      <path d="M13.5 2.5 7.5 8.5" />
    </Mark>
  );
}

export function MailMark() {
  return (
    <Mark className="h-3.5 w-3.5">
      <rect x="2" y="3.5" width="12" height="9" rx="1.25" />
      <path d="m3 5 5 4 5-4" />
    </Mark>
  );
}

export function PhoneMark() {
  return (
    <Mark className="h-3.5 w-3.5">
      <path d="M4.25 2.75h1.6c.28 0 .5.18.58.44l.55 1.7a.6.6 0 0 1-.16.6l-.9.7a6.4 6.4 0 0 0 3.04 3.04l.7-.9a.6.6 0 0 1 .6-.16l1.7.55c.26.08.44.3.44.58v1.6a1.15 1.15 0 0 1-1.22 1.15A9.15 9.15 0 0 1 3.1 3.97a1.15 1.15 0 0 1 1.15-1.22z" />
    </Mark>
  );
}

export function StaffMark() {
  return (
    <Mark className="h-3.5 w-3.5">
      <circle cx="8" cy="5" r="2" />
      <path d="M3.75 13.25v-.4A3.25 3.25 0 0 1 7 9.6h2a3.25 3.25 0 0 1 3.25 3.25v.4" />
    </Mark>
  );
}

export function PageWord({ direction, children }: { direction: "back" | "forward"; children: React.ReactNode }) {
  const mark = (
    <Mark className="h-4 w-4">
      <path d={direction === "back" ? "M10 3.5 5.5 8 10 12.5" : "M6 3.5 10.5 8 6 12.5"} />
    </Mark>
  );
  return (
    <span className="inline-flex items-center gap-1">
      {direction === "back" ? mark : null}
      {children}
      {direction === "forward" ? mark : null}
    </span>
  );
}

export function Offsite({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  return (
    <a href={href} className={["inline-flex items-center gap-1 underline decoration-line underline-offset-4", className].filter(Boolean).join(" ")} target="_blank" rel="noreferrer">
      {children}
      <ExternalMark />
      <span className="sr-only"> (opens another site)</span>
    </a>
  );
}

export function MailLink({ email, className }: { email: string; className?: string }) {
  return (
    <a href={`mailto:${email}`} className={["inline-flex items-center gap-1.5 underline decoration-line underline-offset-4", className].filter(Boolean).join(" ")}>
      <MailMark />
      {email}
    </a>
  );
}

export function PhoneLink({ phone, className }: { phone: string; className?: string }) {
  return (
    <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className={["inline-flex items-center gap-1.5 underline decoration-line underline-offset-4", className].filter(Boolean).join(" ")}>
      <PhoneMark />
      {phone}
    </a>
  );
}

export function StaffLine({ name, className }: { name: string; className?: string }) {
  return (
    <p className={["inline-flex items-center gap-1.5 text-sm text-muted", className].filter(Boolean).join(" ")}>
      <StaffMark />
      <span>
        Staff<span className="sr-only"> member</span>: {name}
      </span>
    </p>
  );
}
