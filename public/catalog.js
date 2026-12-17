export const divisions = [
  [
    '24 Frames',
    'Filmmaking',
    '1485846234645-a62644f84728',
    [
      'Direction', 'Screenwriting', 'Cinematography', 'Acting', 'Production',
      'Film Editing', 'Music Composition', 'Sound Design', 'Art Direction',
      'Production Design', 'Costume Design', 'Makeup', 'Hair Styling',
      'Choreography', 'Stunts', 'Visual Effects', 'Animation', 'Lighting',
      'Camera Operation', 'Casting', 'Location Management', 'Continuity',
      'Color Grading', 'Post Production'
    ]
  ],
  [
    'Story Room Media',
    'Stories that matter',
    '1478737270239-2f02b77fc618',
    [
      'Journalism', 'Reporting', 'Anchoring', 'Podcasting',
      'Interviewing', 'Documentary', 'Content Creation', 'Public Relations'
    ]
  ],
  [
    'Story Room Studios',
    'Make it real',
    '1516035069371-29a1b244cc32',
    ['Photography', 'Videography', 'Studio Spaces', 'Equipment', 'Production Services']
  ],
  [
    'Story Room Events',
    'Create experiences',
    '1492684223066-81342ee5ff30',
    ['Event Planning', 'Wedding Planning', 'Concert Production', 'Choreography', 'Event Technology']
  ],
  [
    'Story Room Design',
    'Design the future',
    '1499951360447-b19be8fe80f5',
    ['Graphic Design', 'Architecture', 'Interior Design', 'Fashion Design', 'Product Design', 'Digital Design']
  ],
  [
    'Story Room Digital',
    'Make an impact',
    '1460925895917-afdab827c52f',
    ['Advertising', 'Digital Marketing', 'Branding', 'Social Media', 'Distribution']
  ]
];

export const people = [
  ['Arjun Rao', 'Cinematography', 'Hyderabad', 12000, '1500648767791-00dcc994a43e'],
  ['Meera Iyer', 'Direction', 'Chennai', 15000, '1534528741775-53994a69daeb'],
  ['Kabir Shah', 'Film Editing', 'Mumbai', 8000, '1506794778202-cad84cf45f1d'],
  ['Ananya Reddy', 'Acting', 'Hyderabad', 10000, '1524504388940-b1c1722653e1'],
  ['Dev Menon', 'Photography', 'Kochi', 6500, '1535713875002-d1d0cf377fde'],
  ['Tara Singh', 'Graphic Design', 'Bengaluru', 5000, '1529139574466-a303027c1d8b'],
  ['Riya Patel', 'Journalism', 'Mumbai', 6000, '1544005313-94ddf0286df2'],
  ['Aditya Das', 'Digital Marketing', 'Delhi', 7000, '1507003211169-0a1dd7228f2d'],
  ['Nisha Varma', 'Event Planning', 'Pune', 9000, '1531123897727-8f129e1688ce'],
  ['Vikram Sen', 'Acting', 'Mumbai', 11000, '1519085360753-af0119f7cbe7'],
  ['Zoya Khan', 'Acting', 'Bengaluru', 9500, '1517841905240-472988babdf9'],
  ['Rohan Kapoor', 'Acting', 'Delhi', 8500, '1504257432389-52343af06ae3']
];

export const channels = [
  'General Discussion',
  'Introductions',
  'Ask for Help',
  'Jobs and Opportunities',
  'Project Collaborations',
  'Portfolio Feedback',
  'Learning and Resources',
  'Industry Discussions'
];

export const cities = ['Hyderabad', 'Mumbai', 'Chennai', 'Bengaluru', 'Kochi', 'Delhi', 'Kolkata', 'Pune'];
export const languages = ['Telugu', 'Hindi', 'Tamil', 'Malayalam', 'Kannada', 'Bengali', 'Marathi', 'English'];
export const allCrafts = [...new Set(divisions.flatMap(d => d[3]))];

// Normalized many-to-many craft -> divisions mapping (e.g. Choreography spans 24 Frames & Story Room Events)
export const craftDivisions = Object.fromEntries(
  allCrafts.map(craft => [craft, divisions.filter(d => d[3].includes(craft)).map(d => d[0])])
);

export const divisionMeta = {
  '24 Frames': {
    code: '01',
    industry: 'Cinema & Narrative Film',
    tagline: 'Filmmaking',
    description: 'From script rooms to final grade — unite directors, cinematographers, editors, sound designers, and on-set crew.',
    image: 'assets/divisions/div-24frames.webp',
    heroImage: 'assets/hero/hero-24frames.webp',
    featured: ['Direction', 'Cinematography', 'Film Editing', 'Screenwriting', 'Acting'],
    layout: 'span-2'
  },
  'Story Room Media': {
    code: '02',
    industry: 'Journalism, Podcasts & Audio',
    tagline: 'Stories that matter',
    description: 'Independent reporters, documentary filmmakers, podcasters, and hosts building credible editorial storytelling.',
    image: 'assets/divisions/div-media.webp',
    heroImage: 'assets/hero/hero-media.webp',
    featured: ['Journalism', 'Podcasting', 'Documentary', 'Anchoring'],
    layout: 'standard'
  },
  'Story Room Studios': {
    code: '03',
    industry: 'Soundstages, Gear & Stills',
    tagline: 'Make it real',
    description: 'Commercial photographers, cyclorama stages, cinema camera houses, and agile production service units.',
    image: 'assets/divisions/div-studios.webp',
    heroImage: 'assets/hero/hero-studios.webp',
    featured: ['Photography', 'Videography', 'Studio Spaces', 'Equipment'],
    layout: 'standard'
  },
  'Story Room Events': {
    code: '04',
    industry: 'Live Shows & Experiential',
    tagline: 'Create experiences',
    description: 'Concert producers, stage lighting architects, choreographers, and destination experiential directors.',
    image: 'assets/divisions/div-events.webp',
    heroImage: 'assets/hero/hero-events.webp',
    featured: ['Concert Production', 'Event Planning', 'Choreography', 'Event Technology'],
    layout: 'standard'
  },
  'Story Room Design': {
    code: '05',
    industry: 'Fashion, Spatial & Visual',
    tagline: 'Design the future',
    description: 'Art directors, fashion stylists, spatial architects, and visual identity designers crafting distinctive worlds.',
    image: 'assets/divisions/div-design.webp',
    heroImage: 'assets/hero/hero-design.webp',
    featured: ['Graphic Design', 'Fashion Design', 'Architecture', 'Product Design'],
    layout: 'standard'
  },
  'Story Room Digital': {
    code: '06',
    industry: 'Campaigns & Distribution',
    tagline: 'Make an impact',
    description: 'Brand strategists, campaign directors, social storytellers, and film distribution specialists.',
    image: 'assets/divisions/div-digital.webp',
    heroImage: 'assets/hero/hero-digital.webp',
    featured: ['Advertising', 'Branding', 'Digital Marketing', 'Distribution'],
    layout: 'span-2'
  }
};

export const heroSlides = [
  {
    id: '24-frames',
    division: '24 Frames',
    eyebrow: '01 / 24 FRAMES · FILMMAKING & CINEMA',
    headline: 'Every story has a door.',
    accentLine: 'Your story starts here.',
    subtitle: 'Find your people. Build your crew. Bring your creative ideas to life — across every industry and every craft.',
    ctaText: 'Explore Filmmaking',
    ctaAction: 'division',
    ctaVal: '24 Frames',
    image: 'assets/hero/hero-24frames.webp',
    alt: 'Atmospheric cinema production set illuminated with violet and warm amber lighting'
  },
  {
    id: 'media',
    division: 'Story Room Media',
    eyebrow: '02 / STORY ROOM MEDIA · JOURNALISM & PODCASTING',
    headline: 'Every voice deserves',
    accentLine: 'to be heard.',
    subtitle: 'Connect with investigative journalists, documentary storytellers, podcast producers, and independent broadcast voices.',
    ctaText: 'Explore Media',
    ctaAction: 'division',
    ctaVal: 'Story Room Media',
    image: 'assets/hero/hero-media.webp',
    alt: 'Studio condenser microphone inside a moody broadcast and podcast booth'
  },
  {
    id: 'studios',
    division: 'Story Room Studios',
    eyebrow: '03 / STORY ROOM STUDIOS · PRODUCTION & STILLS',
    headline: 'Where imagination',
    accentLine: 'becomes reality.',
    subtitle: 'Access production stages, photography units, cinema equipment packages, and lighting specialists ready for call time.',
    ctaText: 'Discover Studios',
    ctaAction: 'division',
    ctaVal: 'Story Room Studios',
    image: 'assets/hero/hero-studios.webp',
    alt: 'Professional film and photography studio production setup'
  },
  {
    id: 'events',
    division: 'Story Room Events',
    eyebrow: '04 / STORY ROOM EVENTS · LIVE & EXPERIENTIAL',
    headline: 'Create moments',
    accentLine: 'the world remembers.',
    subtitle: 'Collaborate with concert directors, experiential architects, stage choreographers, and live showrunners across India.',
    ctaText: 'Explore Events',
    ctaAction: 'division',
    ctaVal: 'Story Room Events',
    image: 'assets/hero/hero-events.webp',
    alt: 'Illuminated concert stage and festival crowd under dramatic warm stage lighting'
  },
  {
    id: 'design',
    division: 'Story Room Design',
    eyebrow: '05 / STORY ROOM DESIGN · FASHION, SPACE & BRAND',
    headline: 'Imagine beyond',
    accentLine: 'the ordinary.',
    subtitle: 'Discover art directors, fashion designers, interior visionaries, and visual identity makers shaping contemporary culture.',
    ctaText: 'Discover Designers',
    ctaAction: 'division',
    ctaVal: 'Story Room Design',
    image: 'assets/hero/hero-design.webp',
    alt: 'Bold editorial fashion and visual direction portrait'
  },
  {
    id: 'digital',
    division: 'Story Room Digital',
    eyebrow: '06 / STORY ROOM DIGITAL · CAMPAIGNS & DISTRIBUTION',
    headline: 'Make your creativity',
    accentLine: 'impossible to ignore.',
    subtitle: 'Launch digital campaigns, release strategies, and cultural brand narratives with full-stack creative teams.',
    ctaText: 'Explore Digital',
    ctaAction: 'division',
    ctaVal: 'Story Room Digital',
    image: 'assets/hero/hero-digital.webp',
    alt: 'Digital product design and creative campaign screen setup'
  }
];

export const talentDetails = {
  'Arjun Rao': {
    photo: 'assets/people/arjun-rao.webp',
    cover: 'assets/projects/proj-cinema.webp',
    division: '24 Frames',
    experience: '8 yrs',
    experienceYears: 8,
    availability: 'Available this month',
    availableNow: true,
    languages: ['Telugu', 'Hindi', 'English'],
    skills: ['Anamorphic Framing', 'Natural Light', 'Handheld Narrative', 'DaVinci Color Pipeline'],
    bio: 'Fictional sample cinematographer focused on intimate regional cinema, nocturnal practical lighting, and agile independent shoots across South India.',
    dna: ['Naturalistic Chiaroscuro', 'Handheld Intimacy', 'Practical Tungsten'],
    portfolio: [
      { title: 'Monsoon Echoes (Sample)', meta: 'Short Film · 35mm Anamorphic', image: 'assets/projects/proj-cinema.webp' },
      { title: 'Night Shift at Charminar (Sample)', meta: 'Documentary · Low-Light Study', image: 'assets/projects/proj-documentary.webp' }
    ],
    showreel: 'Sample Cinematography Reel · 02:14 (Illustrative)',
    sampleCredits: ['Director of Photography — Dusk Over Deccan (Sample)', '2nd Unit DOP — Coastal Lines (Sample)']
  },
  'Meera Iyer': {
    photo: 'assets/people/meera-iyer.webp',
    cover: 'assets/projects/proj-documentary.webp',
    division: '24 Frames',
    experience: '10 yrs',
    experienceYears: 10,
    availability: 'Available next week',
    availableNow: true,
    languages: ['Tamil', 'English', 'Hindi'],
    skills: ['Character Blocking', 'Ensemble Rehearsal', 'Script Development', 'Festival Strategy'],
    bio: 'Fictional sample narrative director crafting character-led Tamil and bilingual independent features with restrained visual pacing.',
    dna: ['Long-Take Blocking', 'Ensemble Realism', 'Rhythmic Soundscapes'],
    portfolio: [
      { title: 'The Glass Harbour (Sample)', meta: 'Feature Concept · Direction', image: 'assets/projects/proj-documentary.webp' },
      { title: 'Letters to Marina (Sample)', meta: 'Short Film · Festival Selection', image: 'assets/projects/proj-cinema.webp' }
    ],
    showreel: 'Sample Director Montage · 03:05 (Illustrative)',
    sampleCredits: ['Director — Letters to Marina (Sample)', 'Co-Writer — Salt & Silk (Sample)']
  },
  'Kabir Shah': {
    photo: 'assets/people/kabir-shah.webp',
    cover: 'assets/resources/res-editing.webp',
    division: '24 Frames',
    experience: '6 yrs',
    experienceYears: 6,
    availability: 'Available this month',
    availableNow: true,
    languages: ['Hindi', 'English', 'Marathi'],
    skills: ['Narrative Assembly', 'Trailer Pacing', 'Sound-First Cutting', 'Resolve Workflows'],
    bio: 'Fictional sample offline and trailer editor specializing in tight rhythmic storytelling for short films, commercials, and docu-series.',
    dna: ['Rhythmic Montage', 'J-Cut Continuity', 'Minimalist Pacing'],
    portfolio: [
      { title: 'Pulse of Ballard Estate (Sample)', meta: 'Commercial Cut · 60s', image: 'assets/resources/res-editing.webp' },
      { title: 'Midnight Express (Sample)', meta: 'Short Film · Narrative Edit', image: 'assets/projects/proj-cinema.webp' }
    ],
    showreel: 'Sample Editorial Cut Reel · 01:48 (Illustrative)',
    sampleCredits: ['Lead Editor — Midnight Express (Sample)', 'Trailer Editor — Monsoon Echoes (Sample)']
  },
  'Ananya Reddy': {
    photo: 'assets/people/ananya-reddy.webp',
    cover: 'assets/hero/hero-24frames.webp',
    division: '24 Frames',
    experience: '5 yrs',
    experienceYears: 5,
    availability: 'Open for casting',
    availableNow: true,
    languages: ['Telugu', 'Hindi', 'Tamil', 'English'],
    skills: ['Dramatic Lead', 'Improvisation', 'Dialect Coaching', 'Classical Dance'],
    bio: 'Fictional sample screen actor trained in theatre and contemporary cinema, comfortable across Telugu, Tamil, and Hindi dialogue sets.',
    dna: ['Subtle Micro-Expression', 'Bilingual Fluency', 'Physical Presence'],
    portfolio: [
      { title: 'Lead Monologue Study (Sample)', meta: 'Audition Frame · Drama', image: 'assets/people/ananya-reddy.webp' },
      { title: 'Monsoon Echoes Still (Sample)', meta: 'Feature Short · Lead Role', image: 'assets/projects/proj-cinema.webp' }
    ],
    showreel: 'Sample Audition & Screen Reel · 02:02 (Illustrative)',
    sampleCredits: ['Lead Actor — Monsoon Echoes (Sample)', 'Principal Cast — Urban Courtyard (Sample)']
  },
  'Dev Menon': {
    photo: 'assets/people/dev-menon.webp',
    cover: 'assets/divisions/div-studios.webp',
    division: 'Story Room Studios',
    experience: '7 yrs',
    experienceYears: 7,
    availability: 'Available this month',
    availableNow: true,
    languages: ['Malayalam', 'English', 'Hindi'],
    skills: ['Editorial Portraits', 'Architectural Stills', 'Studio Strobes', 'Set Stills'],
    bio: 'Fictional sample still photographer and visual archivist working across film unit stills, fashion lookbooks, and architectural monographs.',
    dna: ['Sculpted Hard Light', 'Medium Format Texture', 'Candid On-Set Eye'],
    portfolio: [
      { title: 'Malabar Monograph (Sample)', meta: 'Editorial Stills · Series', image: 'assets/divisions/div-studios.webp' },
      { title: 'Studio Monochrome (Sample)', meta: 'Portrait Session', image: 'assets/projects/proj-editorial.webp' }
    ],
    showreel: 'Sample Visual Contact Sheet · 18 Frames (Illustrative)',
    sampleCredits: ['Unit Still Photographer — Backwater Blues (Sample)']
  },
  'Tara Singh': {
    photo: 'assets/people/tara-singh.webp',
    cover: 'assets/projects/proj-editorial.webp',
    division: 'Story Room Design',
    experience: '6 yrs',
    experienceYears: 6,
    availability: 'Booking next week',
    availableNow: true,
    languages: ['English', 'Hindi', 'Kannada'],
    skills: ['Film Poster Systems', 'Title Design', 'Brand Identity', 'Print Editorial'],
    bio: 'Fictional sample graphic and title designer creating expressive key art, festival poster systems, and contemporary brand worlds.',
    dna: ['Kinetic Typography', 'Editorial Grid Craft', 'Tactile Print Finish'],
    portfolio: [
      { title: 'Indus Film Festival Identity (Sample)', meta: 'Visual Identity · Key Art', image: 'assets/projects/proj-editorial.webp' },
      { title: '24 Frames Key Art Study (Sample)', meta: 'Poster System', image: 'assets/divisions/div-design.webp' }
    ],
    showreel: 'Sample Design Casebook · 01:30 (Illustrative)',
    sampleCredits: ['Title & Poster Designer — Letters to Marina (Sample)']
  },
  'Riya Patel': {
    photo: 'assets/people/riya-patel.webp',
    cover: 'assets/divisions/div-media.webp',
    division: 'Story Room Media',
    experience: '7 yrs',
    experienceYears: 7,
    availability: 'Available for assignments',
    availableNow: true,
    languages: ['Hindi', 'English'],
    skills: ['Longform Reporting', 'Audio Storytelling', 'Interview Production', 'Fact Verification'],
    bio: 'Fictional sample culture journalist and narrative podcast producer covering independent Indian cinema, music scenes, and creative ecosystems.',
    dna: ['Independent Editorial', 'Intimate Audio Fieldwork', 'Source Integrity'],
    portfolio: [
      { title: 'Voices Off-Script (Sample)', meta: 'Narrative Podcast · 8 Episodes', image: 'assets/divisions/div-media.webp' },
      { title: 'Studio Dispatch (Sample)', meta: 'Longform Feature', image: 'assets/hero/hero-media.webp' }
    ],
    showreel: 'Sample Audio & Editorial Excerpts (Illustrative)',
    sampleCredits: ['Host & Producer — Voices Off-Script (Sample)']
  },
  'Aditya Das': {
    photo: 'assets/people/aditya-das.webp',
    cover: 'assets/divisions/div-digital.webp',
    division: 'Story Room Digital',
    experience: '6 yrs',
    experienceYears: 6,
    availability: 'Available this month',
    availableNow: true,
    languages: ['Hindi', 'Bengali', 'English'],
    skills: ['Release Campaigns', 'Audience Strategy', 'Social Reels', 'Festival Distribution'],
    bio: 'Fictional sample creative marketer helping indie films, music releases, and cultural brands build organic momentum and theatrical/OTT reach.',
    dna: ['Audience-First Launch', 'Creator Collaborations', 'Measurable Storytelling'],
    portfolio: [
      { title: 'Indie Theatrical Campaign (Sample)', meta: 'Distribution & Digital Launch', image: 'assets/divisions/div-digital.webp' },
      { title: 'Creator Ecosystem Rollout (Sample)', meta: 'Brand Campaign', image: 'assets/hero/hero-digital.webp' }
    ],
    showreel: 'Sample Campaign Deck · 01:55 (Illustrative)',
    sampleCredits: ['Release Strategist — Dusk Over Deccan (Sample)']
  },
  'Nisha Varma': {
    photo: 'assets/people/nisha-varma.webp',
    cover: 'assets/projects/proj-stage.webp',
    division: 'Story Room Events',
    experience: '9 yrs',
    experienceYears: 9,
    availability: 'Booking for Q1',
    availableNow: false,
    languages: ['Marathi', 'Hindi', 'English'],
    skills: ['Stage Production', 'Show Calling', 'Artist Logistics', 'Lighting Cues'],
    bio: 'Fictional sample live event director orchestrating multi-stage music showcases, film premieres, and experiential brand installations.',
    dna: ['Precision Show Calling', 'Spatial Atmosphere', 'Artist-First Production'],
    portfolio: [
      { title: 'Deccan Soundscape Live (Sample)', meta: 'Concert Production · 3,000 Cap', image: 'assets/projects/proj-stage.webp' },
      { title: 'Premiere Carpet & Screening (Sample)', meta: 'Festival Event', image: 'assets/divisions/div-events.webp' }
    ],
    showreel: 'Sample Live Production Highlights (Illustrative)',
    sampleCredits: ['Show Producer — Deccan Soundscape (Sample)']
  },
  'Vikram Sen': {
    photo: 'assets/people/vikram-sen.webp',
    cover: 'assets/hero/hero-24frames.webp',
    division: '24 Frames',
    experience: '7 yrs',
    experienceYears: 7,
    availability: 'Open for casting',
    availableNow: true,
    languages: ['Hindi', 'Bengali', 'English'],
    skills: ['Character Acting', 'Action Choreography', 'Voiceover', 'Theatre'],
    bio: 'Fictional sample actor with a background in contemporary Mumbai theatre, thriller ensembles, and grounded character studies.',
    dna: ['Controlled Intensity', 'Theatre Discipline', 'Voice Range'],
    portfolio: [
      { title: 'The Interrogator Scene (Sample)', meta: 'Audition Tape · Thriller', image: 'assets/people/vikram-sen.webp' }
    ],
    showreel: 'Sample Acting Showreel · 01:52 (Illustrative)',
    sampleCredits: ['Supporting Lead — Ballard Nocturne (Sample)']
  },
  'Zoya Khan': {
    photo: 'assets/people/zoya-khan.webp',
    cover: 'assets/hero/hero-design.webp',
    division: '24 Frames',
    experience: '4 yrs',
    experienceYears: 4,
    availability: 'Open for casting',
    availableNow: true,
    languages: ['Hindi', 'English', 'Kannada'],
    skills: ['Commercial Modelling', 'Editorial Runway', 'Screen Acting', 'Movement'],
    bio: 'Fictional sample actor and editorial model working across commercial campaigns, music videos, and contemporary indie shorts.',
    dna: ['Editorial Poise', 'Expressive Movement', 'Camera Instinct'],
    portfolio: [
      { title: 'Atelier Lookbook Film (Sample)', meta: 'Editorial Commercial', image: 'assets/people/zoya-khan.webp' }
    ],
    showreel: 'Sample Casting & Runway Reel · 01:40 (Illustrative)',
    sampleCredits: ['Featured Cast — Neon Courtyard (Sample)']
  },
  'Rohan Kapoor': {
    photo: 'assets/people/rohan-kapoor.webp',
    cover: 'assets/divisions/div-24frames.webp',
    division: '24 Frames',
    experience: '5 yrs',
    experienceYears: 5,
    availability: 'Available next week',
    availableNow: true,
    languages: ['Hindi', 'English'],
    skills: ['Comedy Timing', 'Ensemble Drama', 'Host & Anchor', 'Improv'],
    bio: 'Fictional sample screen actor and presenter known for natural conversational delivery in digital series and narrative shorts.',
    dna: ['Effortless Timing', 'Conversational Realism', 'Ensemble Chemistry'],
    portfolio: [
      { title: 'Two-Hander Cafe Scene (Sample)', meta: 'Audition Study · Dramedy', image: 'assets/people/rohan-kapoor.webp' }
    ],
    showreel: 'Sample Audition Reel · 01:36 (Illustrative)',
    sampleCredits: ['Cast — Late Night Espresso (Sample)']
  }
};

export const resourceCatalog = [
  {
    name: 'Cinema camera kit',
    category: 'Camera & Optics',
    city: 'Hyderabad · Mumbai',
    rate: 8500,
    image: 'assets/resources/res-camera.webp',
    specs: '4K RAW cinema body · Prime lens trio · Matte box & V-mount kit',
    availability: 'Sample listing · Request only'
  },
  {
    name: 'Lighting package',
    category: 'Grip & Lighting',
    city: 'Mumbai · Chennai',
    rate: 5200,
    image: 'assets/resources/res-lighting.webp',
    specs: 'Bi-color COB fixtures · Softboxes · C-stands & diffusion frames',
    availability: 'Sample listing · Request only'
  },
  {
    name: 'Sound recording kit',
    category: 'Location Audio',
    city: 'Bengaluru · Kochi',
    rate: 3400,
    image: 'assets/resources/res-sound.webp',
    specs: 'Multi-track field recorder · Shotgun boom · Dual wireless lavaliers',
    availability: 'Sample listing · Request only'
  },
  {
    name: 'Production studio',
    category: 'Stages & Studios',
    city: 'Hyderabad · Mumbai',
    rate: 16000,
    image: 'assets/resources/res-studio.webp',
    specs: 'Acoustic shooting floor · Pre-lit grid · Makeup & green room',
    availability: 'Sample listing · Request only'
  },
  {
    name: 'Costumes and props',
    category: 'Art & Wardrobe',
    city: 'Mumbai · Delhi',
    rate: 4500,
    image: 'assets/resources/res-costume.webp',
    specs: 'Curated period & contemporary wardrobe racks · Set dressing props',
    availability: 'Sample listing · Request only'
  },
  {
    name: 'Editing suite',
    category: 'Post Production',
    city: 'Chennai · Mumbai',
    rate: 6000,
    image: 'assets/resources/res-editing.webp',
    specs: 'Calibrated HDR grading monitor · NLE workstation · Acoustic mix room',
    availability: 'Sample listing · Request only'
  }
];

export const portfolioShowcase = [
  {
    title: 'Monsoon Echoes',
    craft: 'Cinematography · 24 Frames',
    creator: 'Arjun Rao',
    city: 'Hyderabad',
    image: 'assets/projects/proj-cinema.webp',
    note: 'Sample nocturnal lighting & anamorphic framing study'
  },
  {
    title: 'Voices Off-Script',
    craft: 'Documentary · Story Room Media',
    creator: 'Riya Patel',
    city: 'Mumbai',
    image: 'assets/projects/proj-documentary.webp',
    note: 'Sample independent cultural documentary & audio series'
  },
  {
    title: 'Indus Design Issue',
    craft: 'Graphic & Editorial · Story Room Design',
    creator: 'Tara Singh',
    city: 'Bengaluru',
    image: 'assets/projects/proj-editorial.webp',
    note: 'Sample festival identity, typography & key art system'
  },
  {
    title: 'Deccan Soundscape',
    craft: 'Concert Production · Story Room Events',
    creator: 'Nisha Varma',
    city: 'Pune',
    image: 'assets/projects/proj-stage.webp',
    note: 'Sample live stage design and multi-act show direction'
  }
];

export const projectTypes = [
  { name: 'Short film', division: '24 Frames', desc: 'Independent narrative short, festival film, or proof-of-concept.' },
  { name: 'Feature film', division: '24 Frames', desc: 'Full-length theatrical or streaming cinema production.' },
  { name: 'Advertisement', division: 'Story Room Digital', desc: 'Commercial brand film, digital ad, or product campaign.' },
  { name: 'Event', division: 'Story Room Events', desc: 'Concert showcase, live stage experience, or cultural festival.' },
  { name: 'Journalism', division: 'Story Room Media', desc: 'Documentary report, podcast series, or investigative story.' },
  { name: 'Content creation', division: 'Story Room Studios', desc: 'Editorial shoot, studio lookbook, or creator video series.' },
  { name: 'Marketing campaign', division: 'Story Room Digital', desc: 'Release distribution, PR push, and multi-channel storytelling.' }
];
