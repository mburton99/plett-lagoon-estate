// Reads src/data/timeline.json and checks it at build time.
// status is "done", "current" (the stage underway) or "upcoming". Only one stage may be "current".
import raw from '../data/timeline.json';

export type MilestoneStatus = 'done' | 'current' | 'upcoming';

export interface Milestone {
  title: string;
  /** Free text, for example "March 2026" or "[DATE]". */
  date: string;
  status: MilestoneStatus;
}

export function getTimeline(): { milestones: Milestone[]; progress: number } {
  const milestones = raw as Milestone[];
  const allowed = ['done', 'current', 'upcoming'];
  milestones.forEach((m) => {
    if (!allowed.includes(m.status)) {
      throw new Error(`timeline.json "${m.title}": status must be one of ${allowed.join(', ')}, got "${m.status}".`);
    }
  });
  if (milestones.filter((m) => m.status === 'current').length > 1) {
    throw new Error('timeline.json: only one milestone can be "current".');
  }
  // The bar fills up to the last finished or current milestone.
  const last = milestones.reduce((acc, m, i) => (m.status !== 'upcoming' ? i : acc), -1);
  const progress = milestones.length > 1 ? Math.max(0, last) / (milestones.length - 1) : 0;
  return { milestones, progress };
}
