import type { CalendarEvent } from "@/lib/legislature/calendar";
import { icsEvent } from "@/lib/legislature/calendar";
import { CalendarMark } from "@/components/shell";

function filename(title: string): string {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40);
  return `${slug || "concord-record"}.ics`;
}

export function AddToCalendar({ event }: { event: CalendarEvent }) {
  return (
    <button
      type="button"
      className="inline-flex items-center gap-1.5 text-sm font-medium text-accent"
      aria-label={`Add ${event.title} to calendar`}
      onClick={() => {
        const blob = new Blob([icsEvent(event)], { type: "text/calendar;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = filename(event.title);
        link.click();
        URL.revokeObjectURL(url);
      }}
    >
      <CalendarMark />
      Add to calendar
    </button>
  );
}
