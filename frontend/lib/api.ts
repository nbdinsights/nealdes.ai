import type { Currently } from "./types";

const API_BASE =
  typeof window !== "undefined"
    ? "" // same origin in production
    : process.env.NEXT_PUBLIC_API_URL ?? "";

export async function fetchCurrently(): Promise<Currently | null> {
  try {
    const res = await fetch(`${API_BASE}/api/content/currently`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}
