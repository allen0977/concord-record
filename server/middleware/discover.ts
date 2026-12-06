import bills from "../../src/data/legislature/bills.json";
import members from "../../src/data/legislature/members.json";
import { discoverBody, originFromHost } from "../../scripts/discover.mjs";

type Event = {
  url: URL;
  req: { method: string; headers: Headers };
};

export default function discoverMiddleware(event: Event, next: () => unknown): unknown {
  if ((event.req.method ?? "GET").toUpperCase() !== "GET") return next();
  const host = event.req.headers.get("x-forwarded-host") ?? event.req.headers.get("host") ?? event.url.host;
  const proto = event.req.headers.get("x-forwarded-proto") ?? "https";
  const hit = discoverBody(event.url.pathname, originFromHost(host, proto), bills as { id: string; lastAction?: string }[], members as { id: string }[]);
  if (!hit) return next();
  return new Response(hit.body, {
    headers: {
      "content-type": hit.type,
      "cache-control": "public, max-age=3600",
    },
  });
}
