export type Sponsor = {
  id: string;
  name: string;
  party: string;
  prime: boolean;
  seq: number;
};

export type Bill = {
  id: string;
  year: number;
  lsr: string;
  lsrNo: string;
  number: string;
  numberKey: string;
  title: string;
  origin: string;
  subject: string;
  subjectName: string;
  chapter: string;
  houseCommittee: string;
  senateCommittee: string;
  currentCommittee: string;
  houseStatus: string;
  senateStatus: string;
  generalStatus: string;
  generalCode: string;
  nextHearing: string;
  nextPlace: string;
  sponsors: Sponsor[];
  topics: string[];
  lastAction: string;
  titled: boolean;
  officialUrl: string;
};

export type DocketEntry = { at: string; body: string; text: string };

export type Hearing = {
  billId: string;
  at: string;
  kind: string;
  place: string;
  detail: string;
  source: string;
};

export type AgendaItem = {
  time: string;
  number: string;
  title: string;
  billId: string;
};

export type Meeting = {
  id: string;
  et: string;
  title: string;
  start: string;
  end: string;
  kind: string;
  cancelled: boolean;
  building: string;
  room: string;
  dateLabel: string;
  startLabel: string;
  endLabel: string;
  agenda: AgendaItem[];
  officialUrl: string;
  feeds: string[];
};

export type Member = {
  id: string;
  name: string;
  last: string;
  chamber: string;
  party: string;
  county: string;
  district: string;
  city: string;
  email: string;
  bills: { billId: string; prime: boolean; number: string }[];
  billCount: number;
};

export type Lookups = {
  subjects: { code: string; name: string }[];
  committees: { code: string; name: string }[];
  general: { code: string; name: string }[];
  topics: string[];
};

export type Meta = {
  generatedAt: string;
  billCount: number;
  titledBillCount: number;
  docketCount: number;
  hearingCount: number;
  meetingCount: number;
  memberCount: number;
  sources: string[];
  mergedPriorYears?: number[];
  dumpYears?: number[];
};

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
  year: string;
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
