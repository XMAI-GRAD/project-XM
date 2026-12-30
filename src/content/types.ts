// The v2 content model (SPEC Part 2). Pure types and constants, shared by the loader
// (index.ts), its checks (validate.ts) and components. All text is Vietnamese.

export interface Photo {
  src: string; // "/fields/…", "/spaces/…", "/projects/<slug>/…", "/media/…"
  temporary?: boolean; // a stand-in until the real photo arrives
  width: number;
  height: number;
  alt: string;
  source?: PhotoSource; // who to credit; shown with the picture on the detail page
}

export interface PhotoSource {
  title: string;
  author?: string;
  url?: string; // where it was published
  license?: { name: string; url: string };
}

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
  summary: string; // one line, for Home
  body: string;
}

export interface Space {
  slug: string;
  name: string;
  fields: string[]; // field slugs
  address: string;
  district?: string;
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
  titleLines?: string[]; // the title with its line breaks, for Home's cards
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
  sections?: { title: string; body: string }[]; // titled paragraphs, after the body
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

/** A space on Home's map: `at` is [latitude, longitude]. */
export interface MapPoint {
  name: string;
  at: [number, number];
}

/** The parsed data/ files, one key per file. */
export interface Content {
  map: {
    source: { name: string; url: string };
    picture: Photo;
    items: MapPoint[];
  };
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
      title: string[]; // three lines, placed by hand
      lead: string;
      ctas: { network: string; collaborate: string };
    };
    functions: {
      title: string[]; // read as one line
      video: { src: string; poster: Photo }; // the poster's alt names the video
      items: { name: string; subtitle: string; body: string }[]; // subtitle: not shown
    };
    fields: { title: string };
    projects: { title: string[]; featuredLabel: string };
    network: {
      title: string[]; // read as one line
      manifesto: { headline: string; body: string };
      groups: string[];
      figures: { value: string; label: string }[];
    };
    teaser: { title: string };
    media: { title: string };
    collaborate: { title: string; lead: string };
  };
  about: {
    heading: string[];
    intro: string[];
    founding: string;
    timeline: { title: string; items: { year: string; body: string }[] };
    roofs: {
      title: string;
      lead: string;
      items: { slug: Roof; name: string }[];
    };
    governance: { title: string[]; lead: string; bodies: string[] };
    downloads: {
      label: string;
      description: string;
      file?: string;
      driveUrl?: string;
    }[];
    operators: {
      title: string;
      items: {
        name: string;
        image: Photo;
        credit: string;
        source: string;
        license?: string;
      }[];
    };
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
}

export const contentFiles = [
  "site",
  "home",
  "about",
  "fields",
  "services",
  "spaces",
  "map",
  "projects",
  "media",
  "collaborate",
] as const satisfies readonly (keyof Content)[];
