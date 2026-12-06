export type TownPerson = {
  name: string;
  district: string;
  memberId: string;
  roster: "matched" | "missing" | "ambiguous";
  phone?: string;
  email?: string;
  staff?: string;
  staffEmail?: string;
  place?: string;
};

export type TownRecord = {
  town: string;
  url: string;
  error: string;
  senator: TownPerson | null;
  representatives: TownPerson[];
};

export type TownsFile = {
  fetchedAt: string;
  source: string;
  towns: TownRecord[];
};

export type RollCallFile = {
  fetchedAt: string;
  source: string;
  calls: {
    id: string;
    at: string;
    chamber: string;
    number: string;
    numberKey: string;
    yea: number;
    nay: number;
    excused: number;
    other: number;
    namedYea: number;
    namedNay: number;
    motion: string;
    question: string;
  }[];
  ballots: [string, string, string][];
};

export type BillSearch = {
  q: string;
  topic: string;
  chamber: "" | "H" | "S";
  status: string;
  year: "2025" | "2026" | "all";
  committee: string;
  moving: "moving" | "all" | "law" | "waiting" | "ended" | "live";
  sort: "recent" | "number";
  page: number;
};

export type HearingSearch = {
  q: string;
  topic: string;
  kind: "" | "hearing" | "executive" | "work";
  page: number;
};