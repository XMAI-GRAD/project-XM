// The v2 content model (SPEC Part 2). Pure types and constants, shared by the loader
// (index.ts), its checks (validate.ts) and components. All text is Vietnamese.

export interface Photo {
  src: string; // "/fields/…", "/spaces/…", "/projects/<slug>/…", "/media/…"
  temporary?: boolean; // a stand-in until the real photo arrives
  width: number;
  height: number;
  alt: string;
}

/** Accent colors a text mark can set on a word: `{gold:word}` (src/features/home/rich-text.tsx). */
export const tones = [
  "navy",
  "red",
  "gold",
  "lime",
  "frosted",
  "mauve",
  "cyan",
] as const;
export type Tone = (typeof tones)[number];

/** The five roofs of "Triết lý 5 Nếp Mái Hà Nội", 1049 → 2010. */
export const roofs = [
  "chua-mot-cot",
  "dinh-mong-phu",
  "khue-van-cac",
  "bao-tang-lich-su",
  "bao-tang-ha-noi",
] as const;
export type Roof = (typeof roofs)[number];

export interface Field {
  slug: string;
  code: string; // "01"…"05"
  name: string; // Home and filters
  longName: string; // the field's detail section
  roof: Roof;
  body: string[]; // paragraphs
  examples: string[]; // programmes and projects the brief names
  image?: Photo;
}

export interface Service {
  code: string;
  name: string;
  subtitle?: string; // the brief's own label, e.g. "Spatial Infrastructure"
  body: string;
}

export interface Space {
  slug: string;
  name: string;
  fields: string[]; // field slugs
  address: string;
  district?: string;
  mapPosition?: { x: number; y: number }; // on the map artwork
  sample?: boolean; // a placeholder until the roster arrives
  image?: Photo;
}

export const statuses = ["dang-dien-ra", "sap-toi", "da-thuc-hien"] as const;
export type Status = (typeof statuses)[number];

export const projectKinds = ["event", "project"] as const;
export type ProjectKind = (typeof projectKinds)[number];

export interface Project {
  slug: string;
  kind: ProjectKind;
  title: string;
  subtitle?: string;
  fields: string[]; // field slugs
  status: Status;
  date?: string; // YYYY-MM-DD
  endDate?: string; // YYYY-MM-DD
  venue?: string;
  partners?: string[];
  schedule?: { time: string; title: string }[]; // events
  summary?: string;
  body?: string[];
  featured?: number; // 1–3: its place among Home's featured projects
  proposed?: boolean; // the brief lists it as "dự kiến"
  images: Photo[];
}

export interface Talk {
  title: string;
  kind: string; // "Tọa đàm"
  speakers?: string;
  recording?: string; // "/media/…" or an https URL
  image?: Photo;
}

export interface Media {
  video: { title: string; duration: string; src?: string; poster?: Photo };
  talks: Talk[];
  pressPhotos: Photo[];
}

export const formFieldTypes = [
  "text",
  "email",
  "tel",
  "textarea",
  "select",
  "date",
] as const;
export interface FormField {
  name: string;
  label: string;
  type: (typeof formFieldTypes)[number];
  /** A select's choices; "fields" lists the five fields. */
  options?: string[] | "fields";
  required?: boolean; // default true
}

export interface Flow {
  code: string;
  slug: string;
  title: string;
  audience: string;
  steps: { title: string; fields: FormField[] }[];
}

/** The parsed data/ files, one key per file. */
export interface Content {
  site: {
    brand: string;
    designation: string;
    fullName: string;
    email: string;
    wordmark: string;
    headquarters: {
      title: string;
      address: string[];
      hours: string[];
      hotline: string;
    };
    contacts: { title: string; items: { name: string; email: string }[] };
    channels: { title: string; items: { name: string; url?: string }[] };
    legal: { title: string; items: string[] };
    credits: string;
    madeBy: string;
  };
  home: {
    hero: {
      label: string;
      designation: string;
      title: string;
      lead: string;
      ctas: { network: string; collaborate: string };
    };
    functions: {
      title: string;
      items: { name: string; subtitle: string; body: string }[];
    };
    fields: { title: string };
    projects: { title: string; featuredLabel: string };
    network: {
      title: string;
      manifesto: string;
      groups: string[];
      figures: { value: string; label: string }[];
    };
    teaser: { title: string };
    media: { title: string };
    collaborate: { title: string; lead: string };
  };
  about: {
    heading: string;
    intro: string[];
    founding: string;
    timeline: { title: string; items: { year: string; body: string }[] };
    roofs: {
      title: string;
      lead: string;
      items: { slug: Roof; name: string }[];
    };
    governance: { title: string; lead: string; bodies: string[] };
    downloads: { label: string; pages: number; file?: string }[];
    operators: { title: string; items: string[] };
  };
  fields: { title: string; subtitle: string; partA: string; items: Field[] };
  services: { title: string; location: string; cta: string; items: Service[] };
  spaces: { items: Space[] };
  projects: {
    title: string;
    subtitle: string;
    statuses: Record<Status, string>;
    groups: { events: string; archive: string; media: string };
    items: Project[];
  };
  media: Media;
  collaborate: {
    title: string;
    subtitle: string;
    lead: string;
    flows: Flow[];
    process: { title: string; steps: string[] };
  };
  network: { title: string; subtitle: string; sampleNote: string };
}

export const contentFiles = [
  "site",
  "home",
  "about",
  "fields",
  "services",
  "spaces",
  "projects",
  "media",
  "collaborate",
  "network",
] as const satisfies readonly (keyof Content)[];
