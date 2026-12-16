import { allCrafts, people, resourceCatalog } from '../../catalog.js?v=3';
import { state, E, money, own, me, actorLabel, today } from '../state.js?v=3';
import { pageHead, emptyState, formCard, field, selectField, textareaField } from '../ui.js?v=3';

export function resourcesPage() {
  const bookings = (state.db.bookings || []).filter(own);
  return `
    <div class="stack">
      ${pageHead(
        'RESOURCE HUB',
        'Cameras, lighting, sound & studios',
        'Sample inventory listings. Submitting a request saves a local demonstration record (`Request only · not booked`).'
      )}
      <div class="grid-3">
        ${resourceCatalog.map(r => `
          <article class="talent-card">
            <div class="talent-media" style="aspect-ratio:16/10">
              <img src="${E(r.image)}" alt="${E(r.name)}" loading="lazy">
              <div class="talent-media-scrim"></div>
              <div class="talent-top-badges">
                <span class="pill pill-accent">${E(r.category)}</span>
                <span class="pill pill-gold">SAMPLE</span>
              </div>
              <div class="talent-bottom-meta">
                <h3>${E(r.name)}</h3>
                <p>${E(r.city)}</p>
              </div>
            </div>
            <div class="talent-body">
              <p style="font-size:13px">${E(r.specs)}</p>
              <div class="talent-rate-row">
                <span class="muted">${E(r.availability)}</span>
                <strong>${money(r.rate)} / day</strong>
              </div>
              <button type="button" class="btn btn-primary btn-sm" data-act="booking" data-val="${E(r.name)}">
                Request booking
              </button>
            </div>
          </article>`).join('')}
      </div>

      <div class="divider"></div>
      <div class="eyebrow">MY REQUESTS (${bookings.length})</div>
      ${bookings.length ? `
        <div class="stack">
          ${bookings.map(b => `
            <div class="card spread">
              <div>
                <strong>${E(b.resource)}</strong>
                <div class="muted" style="font-size:12.5px">Requested date: ${E(b.date)}</div>
              </div>
              <span class="pill pill-gold">${E(b.status)}</span>
            </div>`).join('')}
        </div>` : emptyState('No booking requests yet', 'Choose any camera kit, lighting rig, or studio above to submit a sample request.')}
    </div>`;
}

function monthMatrix(anchorIso) {
  const d = new Date(anchorIso + 'T00:00:00');
  const y = d.getFullYear(), m = d.getMonth();
  const first = new Date(y, m, 1);
  const startOffset = first.getDay();
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < startOffset; i++) cells.push(null);
  for (let day = 1; day <= daysInMonth; day++) {
    const iso = `${y}-${String(m + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    cells.push({ day, iso });
  }
  return { label: first.toLocaleString('en-IN', { month: 'long', year: 'numeric' }), cells };
}

function weekDays(anchorIso) {
  const base = new Date(anchorIso + 'T00:00:00');
  const start = new Date(base);
  start.setDate(base.getDate() - base.getDay());
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return {
      day: d.toLocaleString('en-IN', { weekday: 'short', day: 'numeric' }),
      iso: d.toISOString().slice(0, 10)
    };
  });
}

export function calendarPage() {
  const events = (state.db.events || [])
    .filter(e => own(e) || e.space)
    .slice()
    .sort((a, b) => a.date.localeCompare(b.date));
  const anchor = state.calDate || today();
  const { label: monthLabel, cells } = monthMatrix(anchor);
  const byDate = iso => events.filter(e => e.date === iso);

  let viewHtml = '';
  if (state.calView === 'month') {
    viewHtml = `
      <div class="card stack">
        <div class="spread">
          <h3>${E(monthLabel)}</h3>
          <span class="pill">${events.length} scheduled items</span>
        </div>
        <div class="calendar-grid">
          ${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(w => `<div class="muted" style="font-size:11px;text-align:center;font-weight:700">${w}</div>`).join('')}
          ${cells.map(c => c ? `
            <div class="cal-cell ${c.iso === today() ? 'today' : ''}">
              <div class="spread">
                <strong style="font-size:12px">${c.day}</strong>
                <button type="button" class="btn btn-ghost" style="padding:1px 6px;font-size:10px;border:0" data-act="cal-pick-date" data-val="${E(c.iso)}">+</button>
              </div>
              ${byDate(c.iso).map(ev => `<div class="cal-event-dot" title="${E(ev.title)}">${E(ev.title)}</div>`).join('')}
            </div>` : `<div class="cal-cell" style="opacity:0.25"></div>`).join('')}
        </div>
      </div>`;
  } else if (state.calView === 'week') {
    const wk = weekDays(anchor);
    viewHtml = `
      <div class="card stack">
        <h3>Week of ${E(wk[0].iso)}</h3>
        <div class="calendar-grid">
          ${wk.map(d => `
            <div class="cal-cell ${d.iso === today() ? 'today' : ''}" style="min-height:140px">
              <strong style="font-size:12px">${E(d.day)}</strong>
              ${byDate(d.iso).map(ev => `<div class="cal-event-dot">${E(ev.title)}</div>`).join('') || '<span class="muted" style="font-size:11px">Open</span>'}
            </div>`).join('')}
        </div>
      </div>`;
  } else {
    const dayEvents = byDate(anchor);
    viewHtml = `
      <div class="card stack">
        <div class="spread">
          <h3>Daily Call Sheet · ${E(anchor)}</h3>
          <span class="pill pill-accent">${dayEvents.length} events</span>
        </div>
        ${dayEvents.length ? dayEvents.map(ev => `
          <div class="card spread" style="background:var(--bg-2)">
            <div>
              <strong>${E(ev.title)}</strong>
              <div class="muted" style="font-size:12.5px">${E(ev.space || 'Personal event')}</div>
            </div>
            <span class="pill pill-gold">DEMO SCHEDULE</span>
          </div>`).join('') : emptyState('No items scheduled for this date', 'Use the form below to schedule a shoot day, audition, or deadline.')}
      </div>`;
  }

  return `
    <div class="stack">
      ${pageHead(
        'CREATIVE CALENDAR',
        'Schedule shoots, auditions & milestones',
        'Switch between Monthly, Weekly, and Daily schedule views. Events save directly to SQLite.',
        `<div class="row">
          ${['month', 'week', 'day'].map(v => `
            <button type="button" class="btn btn-sm ${state.calView === v ? 'btn-primary' : 'btn-ghost'}" data-act="cal-view" data-val="${v}">
              ${v[0].toUpperCase() + v.slice(1)}
            </button>`).join('')}
          <input id="cal-anchor" type="date" value="${E(anchor)}" aria-label="Focus date" style="width:auto;padding:6px 10px">
        </div>`
      )}

      ${viewHtml}

      ${formCard('event', field('title', 'Event, shoot day or deadline') + field('date', 'Date', 'date', anchor), 'Add to calendar')}

      <div class="eyebrow">ALL UPCOMING EVENTS (${events.length})</div>
      ${events.length ? `
        <div class="grid-2">
          ${events.map(e => `
            <article class="card spread">
              <div>
                <span class="pill pill-accent">${E(e.date)}</span>
                <h3 style="margin-top:6px">${E(e.title)}</h3>
                <p style="font-size:12.5px">${E(e.space || 'Personal event')}</p>
              </div>
              <span class="pill pill-gold">DEMO SCHEDULE</span>
            </article>`).join('')}
        </div>` : emptyState('No scheduled events yet')}
    </div>`;
}

export function payPage() {
  const owned = (state.db.projects || []).filter(own);
  return `
    <div class="stack">
      ${pageHead(
        'STORY PAY · BUDGET PLANNING',
        'Production budgets & milestone allocations',
        'Visual budget breakdown across your active projects. Real payment rails, payouts, and escrow remain disabled until a payment provider is configured.'
      )}

      <div class="card spread" style="border-color:rgba(232,199,123,0.35);background:rgba(232,199,123,0.06)">
        <div>
          <strong style="color:var(--gold)">Planning-Only Mode</strong>
          <p style="font-size:13px">All figures below reflect committed demo crew offers in SQLite. No real money, invoices, or bank transfers are processed.</p>
        </div>
        <span class="pill pill-gold">PAYMENTS DISABLED</span>
      </div>

      ${owned.length ? `
        <div class="grid-2">
          ${owned.map(p => {
            const roles = p.roles || [];
            const committed = roles.filter(r => r.status === 'Accepted').reduce((n, r) => n + Number(r.fee || 0), 0);
            const pending = roles.filter(r => ['Invited', 'Negotiating'].includes(r.status)).reduce((n, r) => n + Number(r.fee || 0), 0);
            const pct = p.budget ? Math.min(100, Math.round(committed / p.budget * 100)) : 0;
            return `
              <article class="card stack">
                <div class="spread">
                  <div>
                    <span class="pill pill-accent">${E(p.type)}</span>
                    <h3 style="margin-top:6px">${E(p.title)}</h3>
                  </div>
                  <button type="button" class="btn btn-sm" data-act="project" data-val="${E(p.id)}">Manage offers →</button>
                </div>
                <div class="grid-3">
                  <div><span class="muted" style="font-size:11.5px">Budget</span><div class="stat-num" style="font-size:22px">${money(p.budget)}</div></div>
                  <div><span class="muted" style="font-size:11.5px">Committed</span><div class="stat-num" style="font-size:22px;color:var(--gold)">${money(committed)}</div></div>
                  <div><span class="muted" style="font-size:11.5px">Remaining</span><div class="stat-num" style="font-size:22px;color:var(--accent)">${money(p.budget - committed)}</div></div>
                </div>
                <div>
                  <div class="spread" style="font-size:12px;margin-bottom:4px">
                    <span>Committed (${pct}%) · Pending offers: ${money(pending)}</span>
                    <span>${(p.tasks || []).filter(t => t.done).length}/${(p.tasks || []).length} milestones done</span>
                  </div>
                  <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
                </div>
                ${roles.filter(r => r.fee > 0).length ? `
                  <div class="stack" style="gap:6px">
                    ${roles.filter(r => r.fee > 0).map(r => `
                      <div class="spread" style="font-size:12.5px;padding:6px 10px;border-radius:8px;background:var(--bg-2)">
                        <span>${E(r.craft)} · ${E(r.person || 'Open')}</span>
                        <span><strong>${money(r.fee)}</strong> <span class="pill" style="margin-left:4px">${E(r.status)}</span></span>
                      </div>`).join('')}
                  </div>` : '<p style="font-size:12.5px">No crew fees assigned yet.</p>'}
              </article>`;
          }).join('')}
        </div>` : emptyState('Create a project to plan production budgets', 'Launch Create Your Story to set a budget and invite crew roles.')}
    </div>`;
}

export function messagesPage() {
  const direct = (state.db.messages || []).filter(m => m.space === 'direct' && (own(m) || m.recipient === state.actor));
  const defaultTarget = state.recipient || (state.actor === 'creator' ? 'producer' : 'creator');

  return `
    <div class="stack">
      ${pageHead(
        'MESSAGES',
        'Direct workspace conversations',
        'Messages between Creator demo and Producer demo sync via 2.5s polling. Sample talent rows save local demonstration notes without contacting real people.'
      )}

      <div class="grid-2">
        <div>
          ${formCard(
            'direct',
            selectField('recipient', 'Recipient', ['creator', 'producer', ...people.map(p => p[0])], defaultTarget)
              + textareaField('text', 'Message', '', 'Discuss shoot dates, script notes, or crew availability...'),
            'Send demo message'
          )}
        </div>

        <div class="card stack">
          <div class="spread">
            <h3>Conversation thread</h3>
            <span class="pill pill-accent">${direct.length} messages</span>
          </div>
          <div class="stack" style="max-height:460px;overflow-y:auto">
            ${direct.length ? direct.slice().reverse().map(m => `
              <div class="card" style="background:var(--bg-2);padding:14px">
                <div class="spread">
                  <strong style="font-size:13px">${E(m.author)} → ${E(m.recipient)}</strong>
                  <span class="pill">${own(m) ? 'Sent' : 'Received'}</span>
                </div>
                <p style="color:var(--text);margin-top:6px">${E(m.text)}</p>
              </div>`).join('') : emptyState('No direct messages yet', 'Send a message to the other demo identity to test two-way persistence.')}
          </div>
        </div>
      </div>
    </div>`;
}

export function dashboardPage() {
  const prof = state.db.profiles?.[state.actor] || {};
  const myProjects = (state.db.projects || []).filter(own);
  const myMemberships = (state.db.members || []).filter(own);
  const myConnections = (state.db.connections || []).filter(own);
  const myCredits = (state.db.credits || []).filter(own);
  const invites = (state.db.projects || []).filter(x =>
    !own(x) && (x.roles || []).some(r => r.person === me() && ['Invited', 'Negotiating'].includes(r.status))
  );

  const profileFields = ['name', 'craft', 'location', 'skills', 'bio'];
  const filledCount = profileFields.filter(k => String(prof[k] || '').trim().length > 0).length + (Number(prof.rate) > 0 ? 1 : 0);
  const completionPct = Math.round((filledCount / 6) * 100);

  return `
    <div class="stack">
      ${pageHead(
        'CREATOR & PRODUCER DASHBOARD',
        `Welcome back, ${prof.name || actorLabel()}`,
        'Manage your Creative Passport, incoming crew invitations, active productions, and communities.',
        `<button type="button" class="btn btn-gold" data-act="toggle-showcase">Client Showcase Checklist ✦</button>`
      )}

      <div class="grid-4">
        <div class="card"><span class="muted" style="font-size:12px">Owned projects</span><div class="stat-num" style="color:var(--accent)">${myProjects.length}</div></div>
        <div class="card"><span class="muted" style="font-size:12px">Joined communities</span><div class="stat-num">${myMemberships.length}</div></div>
        <div class="card"><span class="muted" style="font-size:12px">Saved connections</span><div class="stat-num" style="color:var(--gold)">${myConnections.length}</div></div>
        <div class="card">
          <span class="muted" style="font-size:12px">Passport completion</span>
          <div class="stat-num">${completionPct}%</div>
          <div class="progress-track" style="margin-top:8px"><div class="progress-fill" style="width:${completionPct}%"></div></div>
        </div>
      </div>

      <div class="card stack">
        <div class="spread">
          <div>
            <div class="eyebrow">INCOMING PROJECT INVITATIONS (${invites.length})</div>
            <h3 style="margin-top:4px">Crew offers waiting for your response</h3>
          </div>
          <span class="pill">Switch identity to test Producer ↔ Creator offers</span>
        </div>
        ${invites.length ? invites.map(x => `
          <div class="card spread" style="background:var(--bg-2)">
            <div>
              <strong>${E(x.title)}</strong>
              <div class="muted" style="font-size:12.5px">${E(x.type)} · ${E(x.location)} · Budget ${money(x.budget)}</div>
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-act="project" data-val="${E(x.id)}">Respond to offer →</button>
          </div>`).join('') : emptyState('No incoming invitations for ' + actorLabel(), 'Create a project as the other identity and invite ' + me() + ' to see it appear here.')}
      </div>

      <div class="stack">
        <div class="eyebrow">CREATIVE DNA &amp; PASSPORT EDITOR</div>
        ${formCard(
          'profile',
          field('name', 'Display name', 'text', prof.name || actorLabel()) +
          selectField('craft', 'Primary craft', allCrafts, prof.craft || allCrafts[0]) +
          field('location', 'Location', 'text', prof.location || 'Hyderabad') +
          field('rate', 'Rate per day (INR)', 'number', prof.rate || 0, 'min="0"') +
          field('skills', 'Skills & Creative DNA traits', 'text', prof.skills || 'Storytelling, collaboration') +
          textareaField('bio', 'Biography', prof.bio || ''),
          'Save profile'
        )}
      </div>

      <div class="grid-2">
        <div class="card stack">
          <div class="eyebrow">PROPOSED CREATIVE CREDITS (${myCredits.length})</div>
          ${myCredits.length ? myCredits.map(c => `
            <div class="card" style="background:var(--bg-2);padding:12px">
              <strong>${E(c.project)}</strong>
              <div class="muted" style="font-size:12.5px">${E(c.person)} · ${E(c.craft)} · ${E(c.status)}</div>
            </div>`).join('') : '<p style="font-size:13px">Propose credits from any owned project workspace.</p>'}
        </div>

        <div class="card stack">
          <div class="eyebrow">CONNECTED MODULES</div>
          <div class="grid-2" style="gap:8px">
            ${['Media Connect', 'Distribution', 'Mentorship', 'Story Pay', 'Calendar', 'Resources'].map(n => `
              <button type="button" class="btn btn-ghost" style="justify-content:space-between" data-act="go" data-val="${E(n)}">
                <span>${E(n)}</span> <span>↗</span>
              </button>`).join('')}
          </div>
        </div>
      </div>
    </div>`;
}

export function mentorshipPage() {
  const requests = (state.db.mentors || []).filter(own);
  return `
    <div class="stack">
      ${pageHead(
        'COMMUNITY MENTORSHIP',
        'Learn directly from experienced craftspeople',
        'Sample mentors only. Mentorship requests are stored locally in SQLite for demonstration.'
      )}
      ${formCard(
        'mentor',
        selectField('person', 'Select sample mentor', people.map(p => p[0]), people[0][0]) +
        textareaField('topic', 'What craft challenge or project goal would you like guidance on?', '', 'e.g., Lighting a nocturnal short film on a tight indie budget...'),
        'Request mentorship'
      )}
      <div class="eyebrow">MY MENTORSHIP REQUESTS (${requests.length})</div>
      ${requests.length ? `
        <div class="stack">
          ${requests.map(m => `
            <div class="card spread">
              <div>
                <strong>${E(m.person)}</strong>
                <p style="font-size:13px;margin-top:4px">${E(m.topic)}</p>
              </div>
              <span class="pill pill-gold">${E(m.status)}</span>
            </div>`).join('')}
        </div>` : emptyState('No mentorship requests submitted yet')}
    </div>`;
}
