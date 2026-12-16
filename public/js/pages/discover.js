import {
  divisions, divisionMeta, people, cities, allCrafts, talentDetails
} from '../../catalog.js?v=3';
import { state, E, money, own, toggleSavedBoard } from '../state.js?v=3';
import {
  pageHead, sectionHead, divisionCard, personCard, castingCard, postCard, options, emptyState
} from '../ui.js?v=3';

function filterPeople(baseList) {
  const f = state.filters;
  const q = f.search.trim().toLowerCase();
  return baseList.filter(p => {
    const [name, craft, city, rate] = p;
    const d = talentDetails[name] || {};
    if (f.division !== 'All') {
      const divObj = divisions.find(x => x[0] === f.division);
      if (!divObj || !divObj[3].includes(craft)) return false;
    }
    if (f.craft !== 'All' && craft !== f.craft) return false;
    if (f.city !== 'All' && city !== f.city) return false;
    if (f.availability === 'Available now' && !d.availableNow) return false;
    if (f.experience === '7+ years' && (d.experienceYears || 0) < 7) return false;
    if (f.maxBudget !== 'All' && rate > Number(f.maxBudget)) return false;
    if (q) {
      const hay = [name, craft, city, ...(d.skills || []), ...(d.languages || []), d.bio || ''].join(' ').toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function explorePage() {
  const f = state.filters;
  let base = people;
  let eyebrow = 'DISCOVER TALENT';
  let title = 'Find your creative people';
  let desc = 'Filter fictional sample profiles across every craft, city, experience level, availability, and daily rate.';

  if (state.page === 'Face Connect') {
    base = people.filter(p => p[1] === 'Acting');
    eyebrow = 'FACE CONNECT · CASTING MARKETPLACE';
    title = 'Screen talent, actors & models';
    desc = 'Explore fictional sample actor portraits, languages, showreels, and day rates. No biometric or facial recognition features are used.';
  } else if (state.page === 'Media Connect') {
    base = people.filter(p => ['Journalism', 'Podcasting', 'Documentary'].includes(p[1]));
    eyebrow = 'MEDIA CONNECT';
    title = 'Independent journalism & audio voices';
    desc = 'Editorial storytelling remains separate from paid brand promotion across STORY ROOM Media.';
  } else if (state.page === 'Distribution') {
    base = people.filter(p => ['Digital Marketing', 'Advertising', 'Branding', 'Distribution'].includes(p[1]));
    eyebrow = 'STORY ROOM DIGITAL · DISTRIBUTION';
    title = 'Release campaigns & audience reach';
    desc = 'Connect with sample release strategists, campaign directors, and brand distribution specialists.';
  }

  const list = filterPeople(base);
  const cardFn = state.page === 'Face Connect' ? castingCard : personCard;
  const activeDivMeta = f.division !== 'All' ? divisionMeta[f.division] : null;
  const activeDivObj = f.division !== 'All' ? divisions.find(x => x[0] === f.division) : null;

  return `
    <div class="container page-wrap">
      ${pageHead(
        eyebrow,
        title,
        desc,
        `<button type="button" class="btn btn-primary" data-act="go" data-val="Create">Create Your Story ↗</button>`
      )}

      ${activeDivMeta && activeDivObj ? `
        <div class="community-banner" style="margin-bottom:24px">
          <img src="${E(activeDivMeta.heroImage)}" alt="${E(f.division)}">
          <div class="community-banner-inner">
            <div>
              <span class="pill pill-accent">${E(activeDivMeta.industry)} · ${activeDivObj[3].length} crafts</span>
              <h2 style="margin-top:8px">${E(f.division)}</h2>
              <p style="max-width:600px;margin-top:6px;color:#d6d3e4">${E(activeDivMeta.description)}</p>
            </div>
            <div class="row">
              <button type="button" class="btn btn-primary" data-act="space" data-val="${E(f.division)}">Join ${E(f.division)} Community ↗</button>
              <button type="button" class="btn btn-glass" data-act="reset-filters">Show all divisions</button>
            </div>
          </div>
        </div>` : ''}

      <div class="filter-bar" role="search" aria-label="Filter talent">
        <input id="f-search" type="search" placeholder="Search name, craft, skill or language..." value="${E(f.search)}" aria-label="Search talent">
        <select id="f-division" aria-label="Creative division">${options(['All', ...divisions.map(d => d[0])], f.division)}</select>
        <select id="f-craft" aria-label="Craft">${options(['All', ...allCrafts], f.craft)}</select>
        <select id="f-city" aria-label="Location">${options(['All', ...cities], f.city)}</select>
        <select id="f-budget" aria-label="Max daily budget">
          <option value="All" ${f.maxBudget === 'All' ? 'selected' : ''}>Any rate</option>
          <option value="7500" ${f.maxBudget === '7500' ? 'selected' : ''}>Up to ₹7,500/day</option>
          <option value="10000" ${f.maxBudget === '10000' ? 'selected' : ''}>Up to ₹10,000/day</option>
          <option value="15000" ${f.maxBudget === '15000' ? 'selected' : ''}>Up to ₹15,000/day</option>
        </select>
        <button type="button" class="btn btn-ghost" data-act="reset-filters">Reset</button>
      </div>

      <div class="row spread" style="margin-bottom:18px">
        <div class="row">
          <button type="button" class="btn btn-sm ${f.availability === 'Available now' ? 'btn-active' : 'btn-ghost'}" data-act="toggle-avail">
            Available soon
          </button>
          <button type="button" class="btn btn-sm ${f.experience === '7+ years' ? 'btn-active' : 'btn-ghost'}" data-act="toggle-exp">
            7+ years experience
          </button>
        </div>
        <span class="muted" style="font-size:13px">${list.length} matching fictional sample profiles</span>
      </div>

      ${list.length
        ? `<div class="grid-4">${list.map(cardFn).join('')}</div>`
        : emptyState('No matching sample profiles', 'Try broadening your craft, city, or daily rate filter.')}

      ${state.page === 'Explore' ? `
        <div style="margin-top:64px">
          ${sectionHead('SIX CREATIVE WORLDS', 'Explore by division', 'Jump straight into any division talent filter or craft community.')}
          <div class="bento-divisions">${divisions.map((d, i) => divisionCard(d, i)).join('')}</div>
        </div>` : ''}
    </div>`;
}

export function passportPage() {
  const name = state.profilePerson;
  const p = people.find(x => x[0] === name) || people[0];
  const [personName, craft, city, rate] = p;
  const d = talentDetails[personName] || {};
  const connected = !!state.db.connections?.some(c => own(c) && c.person === personName);
  const saved = state.savedTalent.includes(personName);
  const dbCredits = (state.db.credits || []).filter(c => c.person.toLowerCase() === personName.toLowerCase());

  return `
    <div class="container page-wrap stack" style="gap:24px">
      <div class="row spread">
        <button type="button" class="btn btn-sm btn-ghost" data-act="go" data-val="Explore">← Back to Explore</button>
        <span class="pill pill-gold">FICTIONAL SAMPLE PROFILE · CLIENT DEMONSTRATION</span>
      </div>

      <article class="card" style="padding:0;overflow:hidden">
        <div style="position:relative;height:250px;background:var(--bg-2)">
          <img src="${E(d.cover || d.photo)}" alt="${E(personName)} cover" style="width:100%;height:100%;object-fit:cover;opacity:.65">
          <div style="position:absolute;inset:0;background:linear-gradient(180deg,transparent,rgba(11,11,18,0.96))"></div>
        </div>
        <div style="padding:0 28px 28px;margin-top:-64px;position:relative;z-index:2">
          <div class="spread" style="align-items:flex-end">
            <div class="row" style="gap:18px;align-items:flex-end">
              <img src="${E(d.photo)}" alt="${E(personName)}" style="width:128px;height:152px;object-fit:cover;border-radius:16px;border:3px solid var(--bg);box-shadow:var(--shadow-card)">
              <div>
                <div class="row" style="margin-bottom:6px">
                  <span class="pill pill-accent">${E(d.division || '24 Frames')}</span>
                  <span class="pill ${d.availableNow ? 'pill-success' : ''}">${E(d.availability || 'Sample schedule')}</span>
                </div>
                <h1 style="font-size:clamp(26px,3.2vw,40px)">${E(personName)}</h1>
                <p style="font-size:15px">${E(craft)} · ${E(city)} · ${E(d.experience || '5 yrs')} · <strong style="color:var(--text)">${money(rate)} / day</strong></p>
              </div>
            </div>
            <div class="row">
              <button type="button" class="btn ${connected ? 'btn-active' : 'btn-primary'}" data-act="connect" data-val="${E(personName)}">
                ${connected ? 'Connection Saved ✓' : 'Connect'}
              </button>
              <button type="button" class="btn" data-act="message" data-val="${E(personName)}">Message</button>
              <button type="button" class="btn btn-gold" data-act="invite" data-val="${E(personName)}">Invite to project ↗</button>
              <button type="button" class="btn btn-ghost" data-act="save-talent" data-val="${E(personName)}">${saved ? '★ Saved' : '☆ Save'}</button>
            </div>
          </div>
        </div>
      </article>

      <div class="grid-3">
        <div class="stack" style="grid-column:span 2">
          <div class="card stack">
            <div class="eyebrow">BIOGRAPHY &amp; CREATIVE DNA</div>
            <p style="color:var(--text);font-size:15px">${E(d.bio)}</p>
            <div class="row">
              ${(d.dna || []).map(trait => `<span class="pill pill-accent">${E(trait)}</span>`).join('')}
            </div>
            <div class="divider"></div>
            <div class="row">
              <strong style="font-size:13px">Skills:</strong>
              ${(d.skills || []).map(s => `<span class="pill">${E(s)}</span>`).join('')}
            </div>
            <div class="row">
              <strong style="font-size:13px">Languages:</strong>
              ${(d.languages || []).map(l => `<span class="pill">${E(l)}</span>`).join('')}
            </div>
          </div>

          <div class="card stack">
            <div class="spread">
              <div>
                <div class="eyebrow">PORTFOLIO &amp; SHOWREEL</div>
                <h3 style="margin-top:4px">${E(d.showreel || 'Illustrative Reel')}</h3>
              </div>
              <button type="button" class="btn btn-sm btn-primary" data-act="open-reel" data-val="${E(personName)}">▶ Preview reel card</button>
            </div>
            <div class="grid-2">
              ${(d.portfolio || []).map(item => `
                <article class="portfolio-card" style="min-height:220px">
                  <img src="${E(item.image)}" alt="${E(item.title)}">
                  <div class="portfolio-card-body">
                    <strong>${E(item.title)}</strong>
                    <div class="muted" style="font-size:12px">${E(item.meta)}</div>
                  </div>
                </article>`).join('')}
            </div>
          </div>
        </div>

        <div class="stack">
          <div class="card stack">
            <div class="eyebrow">CREATIVE CREDITS</div>
            ${dbCredits.map(c => `
              <div class="card" style="background:var(--bg-2);padding:12px">
                <strong>${E(c.project)}</strong>
                <div class="muted" style="font-size:12px">${E(c.craft)} · ${E(c.status)}</div>
              </div>`).join('')}
            ${(d.sampleCredits || []).map(c => `
              <div class="card" style="background:var(--bg-2);padding:12px">
                <div style="font-size:13px">${E(c)}</div>
                <span class="pill pill-gold" style="margin-top:6px">Illustrative sample credit</span>
              </div>`).join('')}
          </div>

          <div class="card stack">
            <div class="eyebrow">COMMUNITY SPACES</div>
            <p style="font-size:13px">Explore the craft rooms associated with ${E(personName)}'s discipline.</p>
            <button type="button" class="btn btn-sm" data-act="space" data-val="${E(craft)}"># ${E(craft)} Community →</button>
            <button type="button" class="btn btn-sm btn-ghost" data-act="space" data-val="${E(d.division || '24 Frames')}"># ${E(d.division || '24 Frames')} →</button>
          </div>
        </div>
      </div>
    </div>`;
}

export function storyBoardPage() {
  const f = state.filters;
  const q = f.search.trim().toLowerCase();
  const oppKinds = ['All', 'Collaboration', 'Job', 'Casting call', 'Portfolio', 'Resource'];
  const posts = (state.db.posts || []).filter(p => {
    const kindMatch = f.boardType === 'All'
      ? ['Collaboration', 'Job', 'Casting call', 'Portfolio'].includes(p.kind)
      : p.kind === f.boardType;
    if (!kindMatch) return false;
    if (q && ![p.text, p.space, p.author, p.kind].join(' ').toLowerCase().includes(q)) return false;
    return true;
  });
  const projects = (state.db.projects || []).filter(p =>
    !q || [p.title, p.description, p.location, p.type].join(' ').toLowerCase().includes(q)
  );

  return `
    <div class="container page-wrap">
      ${pageHead(
        'STORY BOARD · OPPORTUNITIES',
        'Projects, casting calls & collaborations',
        'Discover live SQLite workspace projects and community collaboration posts across India.',
        `<button type="button" class="btn btn-primary" data-act="space" data-val="Cinematography">Post in Community</button>
         <button type="button" class="btn btn-gold" data-act="go" data-val="Create">Create Your Story ↗</button>`
      )}

      <div class="filter-bar" style="grid-template-columns:2fr 1fr auto">
        <input id="f-search" type="search" placeholder="Search opportunities, crafts, cities..." value="${E(f.search)}" aria-label="Search Story Board">
        <select id="f-board-type" aria-label="Opportunity category">${options(oppKinds, f.boardType)}</select>
        <button type="button" class="btn btn-ghost" data-act="reset-filters">Reset</button>
      </div>

      ${projects.length ? `
        <div style="margin-bottom:32px">
          <div class="eyebrow" style="margin-bottom:12px">OPEN WORKSPACE PROJECTS (${projects.length})</div>
          <div class="grid-3">
            ${projects.map(p => {
              const saved = state.savedBoard.includes(p.id);
              const openRoles = (p.roles || []).filter(r => r.status === 'Open').length;
              return `
                <article class="card card-hover stack">
                  <div class="spread">
                    <span class="pill pill-accent">${E(p.type)}</span>
                    <span class="pill">${openRoles} open roles</span>
                  </div>
                  <div>
                    <h3>${E(p.title)}</h3>
                    <p style="font-size:13.5px;margin-top:6px">${E(p.description)}</p>
                  </div>
                  <div class="row">
                    <span class="pill">${E(p.location)}</span>
                    <span class="pill pill-gold">${money(p.budget)}</span>
                  </div>
                  <div class="spread" style="margin-top:auto">
                    <button type="button" class="btn btn-sm btn-primary" data-act="project" data-val="${E(p.id)}">View project →</button>
                    <button type="button" class="btn btn-sm btn-ghost" data-act="save-board" data-val="${E(p.id)}">
                      ${saved ? '★ Saved' : '☆ Save'}
                    </button>
                  </div>
                </article>`;
            }).join('')}
          </div>
        </div>` : ''}

      <div class="eyebrow" style="margin-bottom:12px">COMMUNITY OPPORTUNITIES &amp; SHOWCASES (${posts.length})</div>
      <div class="stack">
        ${posts.length ? posts.map(postCard).join('') : emptyState('No matching opportunities yet', 'Post a collaboration, job, or casting call inside any community space.')}
      </div>
    </div>`;
}

export function toggleBoardSave(id) {
  toggleSavedBoard(id);
}
