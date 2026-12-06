import { readFileSync } from "node:fs";
import { discoverBody, originFromHost } from "./discover.mjs";

let cache = null;

function corpus() {
  if (cache) return cache;
  cache = {
    bills: JSON.parse(readFileSync(new URL("../src/data/legislature/bills.json", import.meta.url), "utf8")),
    members: JSON.parse(readFileSync(new URL("../src/data/legislature/members.json", import.meta.url), "utf8")),
  };
  return cache;
}

export function discoverPlugin() {
  return {
    name: "concord-discover",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const path = (req.url ?? "").split("?", 1)[0];
        const { bills, members } = corpus();
        const hit = discoverBody(path, originFromHost(req.headers["x-forwarded-host"] || req.headers.host, req.headers["x-forwarded-proto"] || "http"), bills, members);
        if (!hit) {
          next();
          return;
        }
        res.statusCode = 200;
        res.setHeader("content-type", hit.type);
        res.setHeader("cache-control", "public, max-age=3600");
        res.end(hit.body);
      });
    },
  };
}
