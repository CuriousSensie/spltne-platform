/** Open positions. Empty on purpose: the client has published none. Add items here when they exist. */
export interface Job {
  id: string;
  title: string;
  place: string;
  type: string;
  summary: string;
  requirements: readonly string[];
  benefits: readonly string[];
}

export const jobs: readonly Job[] = [];
