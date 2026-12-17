// Central MVP Feature Configuration (Phase 1 Baseline)
// Unfinished production modules remain disabled/marked until their respective phases are verified.
export const FEATURES = {
  // Core enabled showcase & MVP modules
  discover: { enabled: true, status: 'active' },
  communities: { enabled: true, status: 'active' },
  opportunities: { enabled: true, status: 'active' },
  createStory: { enabled: true, status: 'active' },
  buildCrew: { enabled: true, status: 'active' },
  calendar: { enabled: true, status: 'active' },
  resources: { enabled: true, status: 'demo-only', note: 'Request only · not confirmed bookings' },
  storyPay: { enabled: true, status: 'planning-only', note: 'Budget planning only · real payments disabled' },
  mentorship: { enabled: true, status: 'demo-only', note: 'Sample mentors · local requests only' },
  localConnect: { enabled: true, status: 'active' },
  advancedMaps: { enabled: false, status: 'planned-future', label: 'Google Maps JS API (Future)' },

  // Upcoming phased modules (hidden or marked unavailable until built & tested)
  quickHire: { enabled: false, status: 'planned-phase-4', label: 'Quick Hire (Phase 4)' },
  storyPlanner: { enabled: false, status: 'planned-phase-4', label: 'Story Planner (Phase 4)' },
  organizations: { enabled: false, status: 'planned-phase-5', label: 'Organizations (Phase 5)' },
  productionAuth: { enabled: false, status: 'planned-phase-2', label: 'Supabase Auth (Phase 2)' }
};

export const PILLARS = [
  {
    id: 'Discover',
    label: 'Discover',
    items: [
      { label: 'Six Creative Divisions', page: 'Explore' },
      { label: 'Professional Discovery', page: 'Explore' },
      { label: 'Face Connect', page: 'Face Connect' },
      { label: 'Media Connect', page: 'Media Connect' },
      { label: 'Resource Hub', page: 'Resources' }
    ]
  },
  {
    id: 'Connect',
    label: 'Connect',
    items: [
      { label: 'Creative Passport', page: 'Passport' },
      { label: 'Local Connect (India)', page: 'Local Connect' },
      { label: 'Communities', page: 'Community' },
      { label: 'Messages', page: 'Messages' },
      { label: 'Creator Dashboard', page: 'Dashboard' }
    ]
  },
  {
    id: 'Opportunities',
    label: 'Opportunities',
    items: [
      { label: 'Story Board', page: 'Story Board' }
    ]
  },
  {
    id: 'Create',
    label: 'Create',
    items: [
      { label: 'Create Your Story', page: 'Create' },
      { label: 'Projects & Build Your Crew', page: 'Projects' },
      { label: 'Creative Calendar', page: 'Calendar' },
      { label: 'Quick Hire (Phase 4)', page: 'Create', disabled: true },
      { label: 'Story Planner (Phase 4)', page: 'Create', disabled: true }
    ]
  },
  {
    id: 'Grow',
    label: 'Grow',
    items: [
      { label: 'Creative Credits & DNA', page: 'Dashboard' },
      { label: 'Mentorship', page: 'Mentorship' },
      { label: 'Story Pay (Planning)', page: 'Story Pay' },
      { label: 'Distribution', page: 'Distribution' }
    ]
  }
];
