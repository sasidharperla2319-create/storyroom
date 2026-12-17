import {
  divisions, divisionMeta, channels, cities, languages, people, portfolioShowcase
} from '../../catalog.js?v=3';
import { state, E, money, own, isJoined } from '../state.js?v=3';
import {
  pageHead, postCard, options, emptyState, formCard, selectField, textareaField, field
} from '../ui.js?v=3';

const COMMUNITY_TABS = [
  'Overview', 'Discussions', 'Live Chat', 'Opportunities', 'Showcase', 'Resources', 'Events', 'Members'
];

const projectTypes = ['Short film', 'Feature film', 'Advertisement', 'Event', 'Journalism', 'Content creation', 'Marketing campaign'];

function resolveDivisionForSpace(sp) {
  const byName = divisions.find(d => d[0] === sp);
  if (byName) return byName[0];
  const byCraft = divisions.find(d => d[3].includes(sp));
  return byCraft ? byCraft[0] : '24 Frames';
}

function leftPanelHtml() {
  const q = state.communitySearch.trim().toLowerCase();
  const mySpaces = (state.db.members || []).filter(own);
  const match = label => !q || label.toLowerCase().includes(q);

  return `
    <aside class="community-sidebar" aria-label="Community directory">
      <div>
        <div class="eyebrow" style="margin-bottom:8px">FIND A SPACE</div>
        <input id="community-search" type="search" placeholder="Filter crafts, cities, languages..." value="${E(state.communitySearch)}" aria-label="Search communities">
      </div>

      <div>
        <div class="eyebrow" style="margin-bottom:6px">MY COMMUNITIES (${mySpaces.length})</div>
        ${mySpaces.length ? mySpaces.map(m => `
          <button type="button" class="space-btn ${state.space === m.space ? 'active' : ''}" data-act="space" data-val="${E(m.space)}">
            <span># ${E(m.space)}</span>
            <span class="pill pill-accent" style="padding:1px 6px;font-size:10px">Joined</span>
          </button>`).join('') : '<p style="font-size:12.5px">Join any craft or city space below.</p>'}
      </div>

      <div class="divider" style="margin:4px 0"></div>

      <div>
        <div class="eyebrow" style="margin-bottom:6px">SIX CREATIVE DIVISIONS</div>
        ${divisions.map(d => {
          const matchingCrafts = d[3].filter(match);
          const open = q ? matchingCrafts.length > 0 : (d[0] === state.space || d[3].includes(state.space));
          if (q && !match(d[0]) && !matchingCrafts.length) return '';
          return `
            <details ${open ? 'open' : ''}>
              <summary>${E(d[0])} (${d[3].length})</summary>
              <button type="button" class="space-btn ${state.space === d[0] ? 'active' : ''}" data-act="space" data-val="${E(d[0])}">
                General · ${E(d[0])}
              </button>
              ${matchingCrafts.map(c => `
                <button type="button" class="space-btn ${state.space === c ? 'active' : ''}" data-act="space" data-val="${E(c)}">
                  # ${E(c)}
                </button>`).join('')}
            </details>`;
        }).join('')}
      </div>

      <details ${q && cities.some(match) ? 'open' : ''}>
        <summary>Regional communities</summary>
        ${cities.filter(match).map(c => `
          <button type="button" class="space-btn ${state.space === c ? 'active' : ''}" data-act="space" data-val="${E(c)}">
            ${E(c)}
          </button>`).join('')}
      </details>

      <details ${q && languages.some(match) ? 'open' : ''}>
        <summary>Language communities</summary>
        ${languages.filter(match).map(l => `
          <button type="button" class="space-btn ${state.space === l ? 'active' : ''}" data-act="space" data-val="${E(l)}">
            ${E(l)}
          </button>`).join('')}
      </details>

      <details ${q && projectTypes.some(match) ? 'open' : ''}>
        <summary>Cross-craft spaces</summary>
        ${projectTypes.filter(match).map(t => `
          <button type="button" class="space-btn ${state.space === t ? 'active' : ''}" data-act="space" data-val="${E(t)}">
            ${E(t)}
          </button>`).join('')}
      </details>
    </aside>`;
}

function rightPanelHtml(divName) {
  const members = (state.db.members || []).filter(m => m.space === state.space);
  const events = (state.db.events || []).filter(e => e.space === state.space).slice(0, 3);
  const pinned = (state.db.posts || []).filter(p => p.space === state.space).slice(0, 2);
  const divObj = divisions.find(d => d[0] === divName);
  const relPeople = people.filter(p => p[1] === state.space || divObj?.[3].includes(p[1])).slice(0, 3);
  const relProjects = (state.db.projects || []).slice(0, 2);

  return `
    <aside class="stack community-right">
      <div class="card stack" style="gap:10px">
        <div class="eyebrow">SPACE SNAPSHOT</div>
        <h3># ${E(state.space)}</h3>
        <p style="font-size:13px">Part of <strong>${E(divName)}</strong>. Dedicated peer exchange for creators, feedback, and collaboration.</p>
        <div class="spread" style="font-size:12.5px">
          <span class="muted">Demo members</span>
          <strong>${members.length}</strong>
        </div>
        <div class="spread" style="font-size:12.5px">
          <span class="muted">Posts in room</span>
          <strong>${(state.db.posts || []).filter(p => p.space === state.space).length}</strong>
        </div>
      </div>

      <div class="card stack" style="gap:10px">
        <div class="eyebrow">COMMUNITY GUIDELINES</div>
        <ul style="margin:0;padding-left:18px;color:var(--muted);font-size:12.5px;display:grid;gap:6px">
          <li>Credit original creators on every shared reel or study.</li>
          <li>Give specific, constructive craft feedback.</li>
          <li>Disclose paid vs collaborative project terms upfront.</li>
        </ul>
      </div>

      <div class="card stack" style="gap:10px">
        <div class="eyebrow">RELEVANT TALENT (SAMPLE)</div>
        ${relPeople.map(p => `
          <button type="button" class="search-row" data-act="view-passport" data-val="${E(p[0])}">
            <div>
              <strong style="font-size:13px">${E(p[0])}</strong>
              <div class="muted" style="font-size:11.5px">${E(p[1])} · ${E(p[2])}</div>
            </div>
            <span class="pill">${money(p[3])}</span>
          </button>`).join('')}
      </div>

      ${pinned.length ? `
        <div class="card stack" style="gap:8px">
          <div class="eyebrow">RECENT THREADS</div>
          ${pinned.map(p => `
            <div style="font-size:12.5px;padding:8px;border-radius:8px;background:var(--bg-2);border:1px solid var(--line)">
              <strong>${E(p.author)}</strong>
              <p style="font-size:12px;margin-top:3px">${E(p.text.slice(0, 75))}${p.text.length > 75 ? '…' : ''}</p>
            </div>`).join('')}
        </div>` : ''}

      ${events.length ? `
        <div class="card stack" style="gap:8px">
          <div class="eyebrow">UPCOMING EVENTS</div>
          ${events.map(e => `
            <div style="font-size:12.5px">
              <span class="pill pill-accent">${E(e.date)}</span>
              <div style="margin-top:4px">${E(e.title)}</div>
            </div>`).join('')}
        </div>` : ''}

      ${relProjects.length ? `
        <div class="card stack" style="gap:8px">
          <div class="eyebrow">ACTIVE PROJECTS</div>
          ${relProjects.map(pr => `
            <button type="button" class="search-row" data-act="project" data-val="${E(pr.id)}">
              <span style="font-size:12.5px">${E(pr.title)}</span>
              <span>→</span>
            </button>`).join('')}
        </div>` : ''}
    </aside>`;
}

export function communityPage() {
  const sp = state.space;
  const divName = resolveDivisionForSpace(sp);
  const meta = divisionMeta[divName] || divisionMeta['24 Frames'];
  const joined = isJoined(sp);
  const spacePosts = (state.db.posts || []).filter(p => p.space === sp);
  const members = (state.db.members || []).filter(m => m.space === sp);
  const spaceEvents = (state.db.events || []).filter(e => e.space === sp);
  const msgs = (state.db.messages || []).filter(m => m.space === sp && m.channel === state.channel);

  const composer = joined
    ? formCard(
        'post',
        selectField(
          'kind',
          'Post type',
          ['Discussion', 'Question', 'Collaboration', 'Job', 'Casting call', 'Portfolio', 'Resource'],
          state.tab === 'Opportunities' ? 'Collaboration' : state.tab === 'Showcase' ? 'Portfolio' : state.tab === 'Resources' ? 'Resource' : 'Discussion'
        ) + textareaField('text', `Share with #${sp}`, '', 'Ask a technical question, pitch a short film, or share a portfolio frame...'),
        'Publish post'
      )
    : `<div class="card spread">
        <div>
          <strong>Join #${E(sp)} to post, reply, and chat</strong>
          <p style="font-size:13px">Server validation requires membership in this space before writing.</p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-act="join" data-val="${E(sp)}">Join community</button>
      </div>`;

  let bodyHtml = '';
  if (state.tab === 'Overview') {
    bodyHtml = `
      <div class="card stack">
        <div class="eyebrow">WELCOME TO #${E(sp)}</div>
        <h3>${E(divName)} · Craft Hub</h3>
        <p>Exchange craft techniques, share works-in-progress, post crew calls, and coordinate shoots with peers across India. Switch to <strong>Producer demo</strong> in the header to test multi-identity live chat.</p>
        <div class="row">
          <button type="button" class="btn btn-primary btn-sm" data-act="tab" data-val="Discussions">Open Discussions (${spacePosts.length})</button>
          <button type="button" class="btn btn-sm" data-act="tab" data-val="Live Chat">Open Live Chat (${msgs.length})</button>
          <button type="button" class="btn btn-sm btn-ghost" data-act="go" data-val="Create">Start a Project ↗</button>
        </div>
      </div>
      ${composer}
      ${spacePosts.slice(0, 3).map(postCard).join('') || emptyState('No posts in this space yet', 'Join the community and publish the first thread.')}`;
  } else if (state.tab === 'Live Chat') {
    bodyHtml = `
      <div class="card stack">
        <div class="spread">
          <div>
            <div class="eyebrow">2.5s POLLING LIVE CHAT</div>
            <h3># ${E(state.channel)}</h3>
          </div>
          <select id="channel" aria-label="Chat channel" style="width:auto;min-width:210px">${options(channels, state.channel)}</select>
        </div>
        <div class="chatlog" id="chatlog">
          ${msgs.length ? msgs.map(m => `
            <div class="chat-bubble ${own(m) ? 'mine' : ''}">
              <small class="muted">${E(m.author)}</small>
              <p style="color:var(--text);margin-top:2px">${E(m.text)}</p>
            </div>`).join('') : emptyState('No messages in this channel yet', 'Join this community and start the conversation.')}
        </div>
        ${joined ? `
          <form class="row" data-form="chat">
            <input name="text" required maxlength="2000" placeholder="Message #${E(state.channel)}..." aria-label="Message" style="flex:1">
            <button class="btn btn-primary" type="submit">Send</button>
          </form>` : `<p style="font-size:13px">Join #${E(sp)} above to send messages in this channel.</p>`}
      </div>`;
  } else if (state.tab === 'Members') {
    bodyHtml = `
      <div class="card stack">
        <div class="spread">
          <h3>Local workspace members</h3>
          <span class="pill">${members.length} joined</span>
        </div>
        ${members.length ? members.map(m => `
          <div class="spread card" style="background:var(--bg-2);padding:12px 16px">
            <div class="row">
              <div class="avatar">${m.actor === 'creator' ? 'C' : 'P'}</div>
              <div>
                <strong>${m.actor === 'creator' ? 'Creator demo' : 'Producer demo'}</strong>
                <div class="muted" style="font-size:12px">Joined #${E(m.space)}</div>
              </div>
            </div>
            <span class="pill pill-accent">Demo identity</span>
          </div>`).join('') : emptyState('No demo members in this space yet', 'Click Join community above to become the first member.')}
      </div>`;
  } else if (state.tab === 'Events') {
    bodyHtml = `
      ${joined
        ? formCard('event', field('title', 'Community workshop, screening or shoot call') + field('date', 'Date', 'date', new Date().toISOString().slice(0, 10)), 'Add community event', `data-space="${E(sp)}"`)
        : `<div class="card"><p>Join #${E(sp)} to schedule community events.</p></div>`}
      <div class="stack">
        ${spaceEvents.length ? spaceEvents.sort((a, b) => a.date.localeCompare(b.date)).map(ev => `
          <article class="card spread">
            <div>
              <span class="pill pill-accent">${E(ev.date)}</span>
              <h3 style="margin-top:6px">${E(ev.title)}</h3>
              <p style="font-size:12.5px">#${E(ev.space)}</p>
            </div>
            <span class="pill pill-gold">DEMO EVENT</span>
          </article>`).join('') : emptyState('No events scheduled for this space yet')}
      </div>`;
  } else if (state.tab === 'Showcase') {
    const filtered = spacePosts.filter(p => p.kind === 'Portfolio');
    bodyHtml = `
      ${composer}
      ${filtered.length ? filtered.map(postCard).join('') : ''}
      <div class="grid-2">
        ${portfolioShowcase.slice(0, 2).map(item => `
          <article class="portfolio-card" style="min-height:220px">
            <img src="${E(item.image)}" alt="${E(item.title)}">
            <div class="portfolio-card-body">
              <span class="pill pill-gold">SAMPLE SHOWCASE</span>
              <h3 style="margin-top:6px">${E(item.title)}</h3>
              <p style="font-size:12.5px;color:#d6d3e4">${E(item.creator)} · ${E(item.note)}</p>
            </div>
          </article>`).join('')}
      </div>`;
  } else {
    const kindFilter = state.tab === 'Opportunities'
      ? p => ['Collaboration', 'Job', 'Casting call'].includes(p.kind)
      : state.tab === 'Resources'
        ? p => p.kind === 'Resource'
        : () => true;
    const filtered = spacePosts.filter(kindFilter);
    bodyHtml = `
      ${composer}
      ${filtered.length ? filtered.map(postCard).join('') : emptyState(`No ${state.tab.toLowerCase()} posts in #${sp} yet`, 'Be the first to share one using the composer above.')}`;
  }

  return `
    <div>
      ${pageHead(
        'YOUR CRAFT · YOUR PEOPLE · YOUR UNIVERSE',
        'STORY ROOM Communities',
        'Dedicated craft rooms across all 6 creative divisions, Indian cities, and languages.',
        `<button type="button" class="btn btn-sm btn-primary" data-act="go" data-val="Local Connect">Local Connect (India) →</button>`
      )}

      <div class="community-layout">
        ${leftPanelHtml()}

        <div class="stack">
          <div class="community-banner">
            <img src="${E(meta.heroImage)}" alt="${E(divName)} banner">
            <div class="community-banner-inner">
              <div>
                <span class="pill pill-accent">${E(divName)} · PUBLIC DEMO SPACE</span>
                <h2 style="margin-top:8px;font-size:clamp(24px,3vw,34px)"># ${E(sp)}</h2>
                <p style="color:#d4d1e2;font-size:13.5px;margin-top:4px">${members.length} local demo members · ${spacePosts.length} discussions</p>
              </div>
              <button type="button" class="btn ${joined ? 'btn-ghost' : 'btn-primary'}" data-act="join" data-val="${E(sp)}">
                ${joined ? 'Leave community' : 'Join community'}
              </button>
            </div>
          </div>

          <div class="tabs-bar" role="tablist" aria-label="Community sections">
            ${COMMUNITY_TABS.map(t => `
              <button type="button" role="tab" aria-selected="${state.tab === t}" class="btn btn-sm ${state.tab === t ? 'btn-primary' : 'btn-ghost'}" data-act="tab" data-val="${E(t)}">
                ${E(t)}
              </button>`).join('')}
          </div>

          ${bodyHtml}
        </div>

        ${rightPanelHtml(divName)}
      </div>
    </div>`;
}
