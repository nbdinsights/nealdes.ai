export interface Project {
  name: string;
  description: string;
  stack: string[];
  github: string | null;
  demo: string | null;
  status: "live" | "wip" | "archived";
}

export interface Currently {
  reading: string;
  building: string;
  thinking: string;
  updated_at?: string;
}

export interface Insight {
  title: string;
  tag: string;
  date: string;
  body: string;
  slug: string;
}
