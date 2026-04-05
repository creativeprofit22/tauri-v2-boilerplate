/** A single reference entry in the vault (repo, URL, site). */
export interface VaultEntry {
  id: number;
  url: string;
  title: string;
  description: string | null;
  screenshot_path: string | null;
  github_stars: number | null;
  github_language: string | null;
  created_at: string;
  updated_at: string;
}

/** An aspect tag — a specific reason you saved this entry. */
export interface AspectTag {
  id: number;
  entry_id: number;
  label: string;
  note: string | null;
  created_at: string;
}
