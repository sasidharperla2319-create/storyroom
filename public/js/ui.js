import { divisions, divisionMeta, people, talentDetails } from '../catalog.js?v=3';
import {
  state, E, money, initials, own, me, actorLabel, getNotifications, WORKSPACE_PAGES
} from './state.js?v=3';

export const btn = (text, action, val = '', cls = 'btn') =>
  `<button type="button" class="${cls}" data-act="${action}" data-val="${E(val)}">${text}</button>`;

export const options = (xs, current) =>
  xs.map(x => `<option value="${E(x)}" ${x === current ? 'selected' : ''}>${E(x)}</option>`).join('');

export const sectionHead = (eyebrow, title, desc = '', actionHtml = '') => `
  <div class="section-head reveal">
    <div>
      <div class="eyebrow">${E(eyebrow)}</div>
      <h2>${E(title)}</h2>
      ${desc ? `<p>${E(desc)}</p>` : ''}
    </div>
    ${actionHtml ? `<div>${actionHtml}</div>` : ''}
  </div>`;

export const pageHead = (eyebrow, title, desc = '', actionHtml = '') => `
  <div class="section-head">
    <div>
      <div class="eyebrow">${E(eyebrow)}</div>
      <h1 class="page-title">${E(title)}</h1>
      ${desc ? `<p class="page-lead">${E(desc)}</p>` : ''}
    </div>
    ${actionHtml ? `<div class="row">${actionHtml}</div>` : ''}
  </div>`;

export const emptyState = (title, desc = '') => `
  <div class="empty-state">
    <h3>${E(title)}</h3>
    ${desc ? `<p style="margin-top:6px">${E(desc)}</p>` : ''}
  </div>`;

export const field = (name, title, type = 'text', value = '', extra = '') =>
  `<label class="field">${E(title)}<input name="${E(name)}" type="${E(type)}" value="${E(value)}" ${extra} required></label>`;

export const selectField = (name, title, xs, current = '') =>
  `<label class="field">${E(title)}<select name="${E(name)}">${options(xs, current)}</select></label>`;

export const textareaField = (name, title, value = '', placeholder = '') =>
  `<label class="field full">${E(title)}<textarea name="${E(name)}" required maxlength="2000" placeholder="${E(placeholder)}">${E(value)}</textarea></label>`;

export function formCard(action, body, submitLabel, attrs = '') {
  return `
    <form class="card form-grid" data-form="${E(action)}" ${attrs}>
      ${body}
      <div class="full row spread">
        <span class="pill">Saved to local SQLite demo workspace</span>
        <button class="btn btn-primary" type="submit">${E(submitLabel)}</button>
      </div>
    </form>`;
}

export function personPhoto(name) {
  return talentDetails[name]?.photo || '';
}

export function divisionCard(d, index) {
  const [name, tagline, , crafts] = d;
  const meta = divisionMeta[name] || {};
  const spanClass = meta.layout === 'span-2' ? 'span-2' : '';
  const featured = (meta.featured || crafts.slice(0, 3)).slice(0, 3);
  return `
    <article class="division-card ${spanClass} reveal">
      <div class="division-media">
        <img src="${E(meta.image)}" alt="${E(name)} — ${E(meta.industry || tagline)}" loading="lazy">
        <div class="division-scrim"></div>
      </div>
      <div class="division-top">
        <span class="pill pill-accent">${E(meta.code || String(index + 1).padStart(2, '0'))} · ${E(meta.industry || tagline)}</span>
        <span class="pill">${crafts.length} crafts</span>
      </div>
      <div class="division-body">
        <div>
          <h3>${E(name)}</h3>
          <p class="division-desc">${E(meta.description || tagline)}</p>
        </div>
        <div class="division-crafts">
          ${featured.map(c => `<span class="pill">${E(c)}</span>`).join('')}
        </div>
        <div class="division-actions">
          <button type="button" class="btn btn-primary btn-sm" data-act="division" data-val="${E(name)}">
            Explore <span class="arrow">→</span>
          </button>
          <button type="button" class="btn btn-glass btn-sm" data-act="space" data-val="${E(name)}">
            Community ↗
          </button>
        </div>
      </div>
    </article>`;
}

export function personCard(p) {
  const [name, craft, city, rate] = p;
  const d = talentDetails[name] || {};
  const connected = !!state.db.connections?.some(c => own(c) && c.person === name);
  const saved = state.savedTalent.includes(name);
  const skills = (d.skills || [craft]).slice(0, 3);
  return `
    <article class="talent-card reveal">
      <div class="talent-media">
        <img src="${E(d.photo)}" alt="${E(name)} — Fictional sample ${E(craft)}" loading="lazy">
        <div class="talent-media-scrim"></div>
        <div class="talent-top-badges">
          <span class="pill pill-gold">FICTIONAL SAMPLE</span>
          <span class="pill ${d.availableNow ? 'pill-success' : ''}">${E(d.availability || 'Sample schedule')}</span>
        </div>
        <div class="talent-bottom-meta">
          <h3>${E(name)}</h3>
          <p>${E(craft)} · ${E(city)} · ${E(d.experience || '5+ yrs')}</p>
        </div>
      </div>
      <div class="talent-body">
        <div class="skill-row">
          ${skills.map(s => `<span class="pill">${E(s)}</span>`).join('')}
        </div>
        <div class="talent-rate-row">
          <span class="muted">Sample day rate</span>
          <strong>${money(rate)} / day</strong>
        </div>
        <div class="talent-actions">
          <button type="button" class="btn btn-primary btn-sm" data-act="view-passport" data-val="${E(name)}">
            View profile
          </button>
          <button type="button" class="btn btn-sm ${connected ? 'btn-active' : ''}" data-act="connect" data-val="${E(name)}">
            ${connected ? 'Requested ✓' : 'Connect'}
          </button>
          <button type="button" class="btn btn-sm btn-ghost span-full" data-act="save-talent" data-val="${E(name)}">
            ${saved ? '★ Saved to shortlist' : '☆ Save creative'}
          </button>
        </div>
      </div>
    </article>`;
}

export function castingCard(p) {
  const [name, craft, city, rate] = p;
  const d = talentDetails[name] || {};
  const saved = state.savedTalent.includes(name);
  return `
    <article class="talent-card casting-card reveal">
      <div class="talent-media">
        <img src="${E(d.photo)}" alt="${E(name)} — Fictional sample actor portrait" loading="lazy">
        <div class="talent-media-scrim"></div>
        <div class="talent-top-badges">
          <span class="pill pill-gold">FICTIONAL SAMPLE</span>
          <span class="pill pill-accent">${E(d.experience || '5 yrs')}</span>
        </div>
        <div class="talent-bottom-meta">
          <h3>${E(name)}</h3>
          <p>${E(city)} · ${(d.languages || ['Hindi', 'English']).slice(0, 3).join(' · ')}</p>
        </div>
      </div>
      <div class="talent-body">
        <div class="skill-row">
          ${(d.skills || [craft]).slice(0, 3).map(s => `<span class="pill">${E(s)}</span>`).join('')}
        </div>
        <div class="talent-rate-row">
          <span class="muted">${E(d.availability || 'Open for casting')}</span>
          <strong>${money(rate)} / day</strong>
        </div>
        <div class="talent-actions">
          <button type="button" class="btn btn-primary btn-sm" data-act="view-passport" data-val="${E(name)}">
            Headshots &amp; Reel
          </button>
          <button type="button" class="btn btn-sm" data-act="invite" data-val="${E(name)}">
            Invite
          </button>
          <button type="button" class="btn btn-sm btn-ghost span-full" data-act="save-talent" data-val="${E(name)}">
            ${saved ? '★ Shortlisted' : '☆ Shortlist face'}
          </button>
        </div>
      </div>
    </article>`;
}

export function postCard(p) {
  const likes = p.likes || [];
  const saved = p.saved || [];
  const replies = p.replies || [];
  const liked = likes.includes(state.actor);
  const isSaved = saved.includes(state.actor);
  const avatarLabel = p.actor === 'sample' ? 'S' : p.actor === 'creator' ? 'C' : 'P';
  return `
    <article class="post-card">
      <div class="spread">
        <div class="row">
          <div class="avatar">${avatarLabel}</div>
          <div>
            <strong>${E(p.author)}</strong>
            <div class="muted" style="font-size:12px">#${E(p.space)} · ${E(p.kind)}</div>
          </div>
        </div>
        <span class="pill ${p.actor === 'sample' ? 'pill-gold' : 'pill-accent'}">
          ${p.actor === 'sample' ? 'SAMPLE POST' : 'DEMO POST'}
        </span>
      </div>
      <p class="post-text">${E(p.text)}</p>
      <div class="row">
        <button type="button" class="btn btn-sm ${liked ? 'btn-active' : 'btn-ghost'}" data-act="like" data-val="${E(p.id)}">
          ${liked ? '♥' : '♡'} ${likes.length}
        </button>
        <button type="button" class="btn btn-sm ${isSaved ? 'btn-active' : 'btn-ghost'}" data-act="save" data-val="${E(p.id)}">
          ${isSaved ? 'Bookmarked' : 'Bookmark'}
        </button>
        <button type="button" class="btn btn-sm btn-ghost" data-act="convert" data-val="${E(p.id)}">
          Create project ↗
        </button>
        <button type="button" class="btn btn-sm btn-ghost" data-act="report" data-val="${E(p.id)}">
          Report
        </button>
        ${own(p) ? `<button type="button" class="btn btn-sm btn-ghost" data-act="delete" data-val="${E(p.id)}">Delete</button>` : ''}
      </div>
      ${replies.map(r => `
        <div class="reply-box">
          <small class="muted">${E(r.author)}</small>
          <p style="color:var(--text);font-size:13.5px;margin-top:2px">${E(r.text)}</p>
        </div>`).join('')}
      ${state.page === 'Community' && state.db.members?.some(m => own(m) && m.space === p.space) ? `
        <form class="row" data-form="reply" data-id="${E(p.id)}">
          <input name="text" required maxlength="2000" placeholder="Reply to this discussion..." aria-label="Reply" style="flex:1">
          <button class="btn btn-sm btn-primary" type="submit">Reply</button>
        </form>` : ''}
    </article>`;
}

function megaMenuHtml() {
  return `
    <div class="mega-panel ${state.megaOpen ? 'open' : ''}" role="region" aria-label="Creative Divisions">
      <div class="spread">
        <div>
          <div class="eyebrow">SIX CREATIVE WORLDS</div>
          <h3 style="margin-top:4px">Every Industry. Every Craft.</h3>
        </div>
        <button type="button" class="btn btn-sm btn-ghost" data-act="go" data-val="Explore">All talent &amp; crafts →</button>
      </div>
      <div class="mega-grid">
        ${divisions.map(d => {
          const meta = divisionMeta[d[0]] || {};
          return `
            <button type="button" class="mega-item" data-act="division" data-val="${E(d[0])}">
              <img src="${E(meta.image)}" alt="${E(d[0])}">
              <div>
                <strong>${E(d[0])}</strong>
                <span>${d[3].length} crafts · ${E(d[1])}</span>
              </div>
            </button>`;
        }).join('')}
      </div>
    </div>`;
}

function notificationsPopoverHtml() {
  const notifs = getNotifications();
  return `
    <div class="popover-panel ${state.notifOpen ? 'open' : ''}" role="region" aria-label="Notifications">
      <div class="spread">
        <strong>Workspace activity</strong>
        <span class="pill">${notifs.length}</span>
      </div>
      <div class="divider"></div>
      <div class="stack" style="gap:8px;max-height:300px;overflow:auto">
        ${notifs.length ? notifs.map(n => `
          <button type="button" class="search-row" data-act="${E(n.action)}" data-val="${E(n.val)}">
            <div>
              <span class="pill pill-accent" style="margin-bottom:4px">${E(n.kind)}</span>
              <div style="font-size:12.5px;color:var(--text)">${E(n.text)}</div>
            </div>
          </button>`).join('') : '<p style="font-size:13px">No active invitations or new messages yet.</p>'}
      </div>
    </div>`;
}

function profilePopoverHtml() {
  const prof = state.db.profiles?.[state.actor] || {};
  const displayName = prof.name || actorLabel();
  return `
    <div class="popover-panel ${state.profileOpen ? 'open' : ''}" role="region" aria-label="Profile menu">
      <div class="row">
        <div class="identity-dot">${state.actor === 'creator' ? 'C' : 'P'}</div>
        <div>
          <strong>${E(displayName)}</strong>
          <div class="muted" style="font-size:12px">Client Showcase Demo Identity</div>
        </div>
      </div>
      <div class="divider"></div>
      <label class="field" style="margin-bottom:10px">
        Switch demo identity
        <select id="identity" aria-label="Demo identity">
          <option value="creator" ${state.actor === 'creator' ? 'selected' : ''}>Creator demo</option>
          <option value="producer" ${state.actor === 'producer' ? 'selected' : ''}>Producer demo</option>
        </select>
      </label>
      <div class="stack" style="gap:6px">
        <button type="button" class="rail-btn" data-act="go" data-val="Dashboard">Creator Dashboard <span>→</span></button>
        <button type="button" class="rail-btn" data-act="go" data-val="Projects">My Projects <span>→</span></button>
        <button type="button" class="rail-btn" data-act="go" data-val="Community">My Communities <span>→</span></button>
        <button type="button" class="rail-btn" data-act="go" data-val="Story Pay">Story Pay (Planning) <span>→</span></button>
        <button type="button" class="rail-btn" data-act="toggle-showcase">Client Showcase Tour <span>✦</span></button>
      </div>
    </div>`;
}

function workspaceRailHtml() {
  const navItems = [
    ['Dashboard', 'Overview & Passport'],
    ['Projects', 'Projects & Crew'],
    ['Create', 'Create Your Story'],
    ['Community', 'Communities'],
    ['Calendar', 'Creative Calendar'],
    ['Resources', 'Resource Hub'],
    ['Story Pay', 'Story Pay'],
    ['Messages', 'Messages'],
    ['Mentorship', 'Mentorship']
  ];
  return `
    <aside class="workspace-rail" aria-label="Workspace navigation">
      <div class="card" style="padding:14px;background:var(--panel)">
        <div class="eyebrow">ACTIVE IDENTITY</div>
        <strong style="display:block;margin-top:4px;font-size:14px">${E(actorLabel())}</strong>
        <div class="row" style="margin-top:10px">
          <button type="button" class="btn btn-sm ${state.actor === 'creator' ? 'btn-primary' : 'btn-ghost'}" data-act="switch-actor" data-val="creator">Creator</button>
          <button type="button" class="btn btn-sm ${state.actor === 'producer' ? 'btn-primary' : 'btn-ghost'}" data-act="switch-actor" data-val="producer">Producer</button>
        </div>
      </div>
      <div class="rail-group">
        <div class="rail-label">Production Workspace</div>
        ${navItems.map(([pg, label]) => `
          <button type="button" class="rail-btn ${state.page === pg ? 'active' : ''}" data-act="go" data-val="${E(pg)}">
            <span>${E(label)}</span>
          </button>`).join('')}
      </div>
      <div class="rail-group">
        <div class="rail-label">Public Discovery</div>
        <button type="button" class="rail-btn" data-act="go" data-val="Home">Homepage</button>
        <button type="button" class="rail-btn" data-act="go" data-val="Explore">Explore Talent</button>
        <button type="button" class="rail-btn" data-act="go" data-val="Face Connect">Face Connect</button>
        <button type="button" class="rail-btn" data-act="go" data-val="Story Board">Story Board</button>
      </div>
    </aside>`;
}

export function shell(content) {
  const isHome = state.page === 'Home';
  const notifs = getNotifications();
  const isWorkspace = WORKSPACE_PAGES.has(state.page);
  const publicNav = [
    ['Explore', 'Explore'],
    ['Community', 'Communities'],
    ['Story Board', 'Opportunities'],
    ['Face Connect', 'Find Faces'],
    ['Resources', 'Resources']
  ];

  const mainArea = isWorkspace
    ? `<div class="workspace-shell">${workspaceRailHtml()}<main class="workspace-main">${content}</main></div>`
    : content;

  return `
    <div class="showcase-bar">
      <div><strong>CLIENT SHOWCASE MODE</strong> <span class="showcase-bar-hide">· Fictional sample talent · Local SQLite persistence · No real payments or bookings</span></div>
      <div class="showcase-bar-actions">
        <button type="button" class="btn btn-sm btn-ghost" data-act="toggle-showcase" style="padding:3px 10px;font-size:11px">
          Demo Tour ✦
        </button>
        <button type="button" class="btn btn-sm btn-gold" data-act="switch-actor" data-val="${state.actor === 'creator' ? 'producer' : 'creator'}" style="padding:3px 10px;font-size:11px">
          Switch to ${state.actor === 'creator' ? 'Producer' : 'Creator'}
        </button>
      </div>
    </div>

    <header class="site-header ${isHome ? 'over-hero' : 'solid'}" id="site-header">
      <div class="nav-inner">
        <button type="button" class="brand" data-act="go" data-val="Home" aria-label="STORY ROOM Home">
          <span class="brand-mark">◐</span>
          <span>STORY <b>ROOM</b></span>
        </button>

        <nav class="nav-links" aria-label="Primary navigation">
          <div class="mega-wrap">
            <button type="button" class="nav-link ${state.page === 'Explore' ? 'active' : ''}" data-act="toggle-mega" aria-expanded="${state.megaOpen}">
              Explore ▾
            </button>
            ${megaMenuHtml()}
          </div>
          ${publicNav.slice(1).map(([pg, label]) => `
            <button type="button" class="nav-link ${state.page === pg ? 'active' : ''}" data-act="go" data-val="${E(pg)}">
              ${E(label)}
            </button>`).join('')}
        </nav>

        <div class="nav-spacer"></div>

        <div class="nav-utilities">
          <button type="button" class="btn btn-sm btn-ghost hide-xs" data-act="open-search" title="Search (Ctrl+K or /)" aria-label="Search STORY ROOM">
            ⌕ Search
          </button>
          <div class="notif-wrap">
            <button type="button" class="btn btn-icon btn-ghost" data-act="toggle-notif" aria-label="Notifications">
              🔔
              ${notifs.length ? `<span class="notif-badge">${notifs.length}</span>` : ''}
            </button>
            ${notificationsPopoverHtml()}
          </div>
          <button type="button" class="btn btn-icon btn-ghost hide-xs" data-act="go" data-val="Messages" aria-label="Messages" title="Messages">
            ✉
          </button>
          <button type="button" class="btn btn-primary btn-sm hide-xs" data-act="go" data-val="Create">
            Create Your Story
          </button>
          <div class="profile-wrap">
            <button type="button" class="identity-chip" data-act="toggle-profile" aria-label="Profile menu">
              <span class="identity-dot">${state.actor === 'creator' ? 'C' : 'P'}</span>
              <span class="id-label">${E(actorLabel())}</span>
              <span>▾</span>
            </button>
            ${profilePopoverHtml()}
          </div>
          <button type="button" class="btn btn-icon btn-ghost mobile-toggle" data-act="toggle-mobile" aria-label="Open menu">
            ☰
          </button>
        </div>
      </div>
    </header>

    <div class="mobile-drawer ${state.mobileOpen ? 'open' : ''}" aria-label="Mobile navigation">
      <div class="spread">
        <strong style="font-family:var(--font-display);letter-spacing:0.08em">STORY ROOM</strong>
        <button type="button" class="btn btn-sm" data-act="toggle-mobile">Close ×</button>
      </div>
      <div class="mobile-drawer-links">
        ${[
          ['Home', 'Home'],
          ['Explore', 'Explore Talent & Divisions'],
          ['Community', 'Communities'],
          ['Story Board', 'Opportunities (Story Board)'],
          ['Face Connect', 'Find Faces (Face Connect)'],
          ['Resources', 'Resource Hub'],
          ['Create', 'Create Your Story'],
          ['Projects', 'Projects & Crew'],
          ['Calendar', 'Creative Calendar'],
          ['Story Pay', 'Story Pay'],
          ['Messages', 'Messages'],
          ['Dashboard', 'Creative Dashboard']
        ].map(([pg, label]) => `
          <button type="button" data-act="go" data-val="${E(pg)}">${E(label)}</button>`).join('')}
      </div>
    </div>

    ${mainArea}

    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="brand" style="margin-bottom:12px">
              <span class="brand-mark">◐</span>
              <span>STORY <b>ROOM</b></span>
            </div>
            <p style="max-width:340px;font-size:14px">
              India's Creative Universe. Every Industry. Every Craft. One Platform. Imagine. Create. Inspire.
            </p>
            <div class="row" style="margin-top:14px">
              <span class="pill pill-gold">Client Showcase</span>
              <span class="pill">Local SQLite API</span>
            </div>
          </div>
          <div class="footer-col">
            <h4>Divisions</h4>
            <div class="footer-links">
              ${divisions.map(d => `<button type="button" data-act="division" data-val="${E(d[0])}">${E(d[0])}</button>`).join('')}
            </div>
          </div>
          <div class="footer-col">
            <h4>Discover</h4>
            <div class="footer-links">
              <button type="button" data-act="go" data-val="Explore">Explore Talent</button>
              <button type="button" data-act="go" data-val="Face Connect">Face Connect</button>
              <button type="button" data-act="go" data-val="Media Connect">Media Connect</button>
              <button type="button" data-act="go" data-val="Distribution">Distribution</button>
              <button type="button" data-act="go" data-val="Story Board">Story Board</button>
            </div>
          </div>
          <div class="footer-col">
            <h4>Workspace</h4>
            <div class="footer-links">
              <button type="button" data-act="go" data-val="Create">Create Your Story</button>
              <button type="button" data-act="go" data-val="Community">Communities</button>
              <button type="button" data-act="go" data-val="Resources">Resource Hub</button>
              <button type="button" data-act="go" data-val="Calendar">Creative Calendar</button>
              <button type="button" data-act="go" data-val="Story Pay">Story Pay</button>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <span>STORY ROOM · Every story has a door. Your story starts here.</span>
          <span>Fictional demonstration profiles · Real payments &amp; external bookings disabled</span>
        </div>
      </div>
    </footer>`;
}
