/** A project in the notebook. */
export interface Project {
  id: number;
  name: string;
  path: string | null;
  created_at: string;
  updated_at: string;
}

/** A note belonging to a project. */
export interface Note {
  id: number;
  project_id: number;
  content: string;
  note_type: "continuation" | "scratch" | "reference";
  created_at: string;
  updated_at: string;
}
