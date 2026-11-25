export const taxonomy = {
  learn: 'Learn the game',
  'skills-coaching': 'Skills & coaching',
  'rules-refereeing': 'Rules & refereeing',
  'safety-health': 'Safety, health & clean sport',
  equipment: 'Equipment & suppliers',
  world: 'World directory',
  competition: 'Competitions, results & video',
  clubs: 'Running a club',
  'history-science': 'History & science',
} as const;

export type CategoryId = keyof typeof taxonomy;
