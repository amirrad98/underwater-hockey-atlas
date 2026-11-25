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

export const introductions: Record<CategoryId, string> = {
  learn:
    'Start with a first pool session, learn the language of the game and follow a reading path from basic equipment to team play.',
  'skills-coaching':
    'Explore puck handling, passing and team shape. Coaches can connect each teaching progression to a practice card or a tactical sequence.',
  'rules-refereeing':
    'Compare international rule editions, national regulations and referee education. Each entry identifies its jurisdiction and document version where available.',
  'safety-health':
    'Read the evidence on supervision, concussion, safeguarding and clean sport. Policy entries identify who issued the guidance and where it applies.',
  equipment:
    'Compare masks, fins, sticks, pucks and protective kit. Follow manufacturer specifications, club checklists and supplier records back to their evidence.',
  world:
    'Find national organisations, regional club directories and documented playing locations. Geographic precision and the date of verification matter when planning a visit.',
  competition:
    'Browse championships, event records and match broadcasts. Distinguish the competition, division and date before comparing results.',
  clubs:
    'See how clubs organise pool time, recruit players, run meetings and publish updates. The TimberWhales archive records local activities in Prince George.',
  'history-science':
    'Trace the early game through historical accounts and compare what research studies actually measured, including their methods and limitations.',
};
