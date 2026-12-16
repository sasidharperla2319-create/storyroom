import { divisions, allCrafts, projectTypes, people } from '../../catalog.js?v=3';
import { state, E, money, own, me, demoNames } from '../state.js?v=3';
import { pageHead, emptyState, options, formCard, field, selectField } from '../ui.js?v=3';

const WIZARD_STEPS = [
  ['01', 'Industry & Type'],
  ['02', 'Story Brief'],
  ['03', 'Budget & Dates'],
  ['04', 'Required Crew'],
  ['05', 'Fees & Roles'],
  ['06', 'Review & Publish']
];

export function createPage() {
  const w = state.wizard;
  const allocated = w.roles.reduce((sum, r) => sum + Number(w.assignments[r]?.fee || 0), 0);

  let stepBody = '';
  if (w.step === 1) {
    stepBody = `
      <div class="stack">
        <div>
          <div class="eyebrow">STEP 1 OF 6</div>
          <h3 style="margin-top:4px">Choose creative industry &amp; project format</h3>
        </div>
        <div class="type-cards">
          ${projectTypes.map(pt => `
            <button type="button" class="type-card ${w.type === pt.name ? 'active' : ''}" data-act="wiz-type" data-val="${E(pt.name)}">
              <span class="pill pill-accent" style="width:fit-content">${E(pt.division)}</span>
              <strong style="font-size:16px">${E(pt.name)}</strong>
              <p style="font-size:12.5px">${E(pt.desc)}</p>
            </button>`).join('')}
        </div>
      </div>`;
  } else if (w.step === 2) {
    stepBody = `
      <div class="stack">
        <div>
          <div class="eyebrow">STEP 2 OF 6</div>
          <h3 style="margin-top:4px">Describe your story or creative brief</h3>
        </div>
        <div class="form-grid">
          <label class="field full">Project title
            <input id="wiz-title" maxlength="100" placeholder="e.g., The Last Frame" value="${E(w.title)}">
          </label>
          <label class="field full">Story logline &amp; creative vision
            <textarea id="wiz-desc" maxlength="2000" placeholder="Describe tone, visual references, shoot scale, and key deliverables...">${E(w.description || state.prefill)}</textarea>
          </label>
        </div>
      </div>`;
  } else if (w.step === 3) {
    stepBody = `
      <div class="stack">
        <div>
          <div class="eyebrow">STEP 3 OF 6</div>
          <h3 style="margin-top:4px">Set total budget, city &amp; production window</h3>
        </div>
        <div class="form-grid">
          <label class="field">Total budget (INR)
            <input id="wiz-budget" type="number" min="1" max="100000000" value="${E(w.budget)}">
          </label>
          <label class="field">Primary shoot location
            <input id="wiz-location" maxlength="100" value="${E(w.location)}" placeholder="Hyderabad, Mumbai, Chennai...">
          </label>
          <label class="field">Start date
            <input id="wiz-start" type="date" value="${E(w.start)}">
          </label>
          <label class="field">End date
            <input id="wiz-end" type="date" value="${E(w.end)}">
          </label>
        </div>
      </div>`;
  } else if (w.step === 4) {
    stepBody = `
      <div class="stack">
        <div class="spread">
          <div>
            <div class="eyebrow">STEP 4 OF 6</div>
            <h3 style="margin-top:4px">Select required crew crafts (${w.roles.length} selected)</h3>
          </div>
          <span class="pill pill-accent">60 max roles</span>
        </div>
        ${divisions.map(d => `
          <div class="stack" style="gap:8px">
            <div class="eyebrow">${E(d[0])}</div>
            <div class="checks-grid">
              ${d[3].map(c => `
                <label class="check-tile">
                  <input type="checkbox" data-wiz-role="${E(c)}" ${w.roles.includes(c) ? 'checked' : ''}>
                  <span>${E(c)}</span>
                </label>`).join('')}
            </div>
          </div>`).join('')}
      </div>`;
  } else if (w.step === 5) {
    stepBody = `
      <div class="stack">
        <div class="spread">
          <div>
            <div class="eyebrow">STEP 5 OF 6</div>
            <h3 style="margin-top:4px">Plan estimated fees &amp; responsibilities (optional)</h3>
            <p style="font-size:13px">Leave unassigned to keep roles Open, or pre-assign a sample creator / demo identity to send an offer on publish.</p>
          </div>
          <div style="text-align:right">
            <span class="muted" style="font-size:12px">Planned offers / Total</span>
            <div><strong>${money(allocated)}</strong> / ${money(w.budget)}</div>
          </div>
        </div>
        ${w.roles.length ? w.roles.map(r => {
          const a = w.assignments[r] || { person: '', fee: 0, responsibility: '' };
          return `
            <div class="card" style="background:var(--bg-2);padding:14px">
              <div class="spread" style="margin-bottom:10px">
                <strong>${E(r)}</strong>
                <span class="pill">${a.person ? 'Pre-offer on publish' : 'Open role'}</span>
              </div>
              <div class="grid-3">
                <label class="field">Candidate (optional)
                  <select data-wiz-assign-person="${E(r)}">
                    <option value="">Leave Open</option>
                    ${[...demoNames.filter(n => n !== me()), ...people.map(p => p[0])].map(name =>
                      `<option value="${E(name)}" ${a.person === name ? 'selected' : ''}>${E(name)}</option>`
                    ).join('')}
                  </select>
                </label>
                <label class="field">Proposed fee (INR)
                  <input type="number" min="0" data-wiz-assign-fee="${E(r)}" value="${E(a.fee || 0)}">
                </label>
                <label class="field">Responsibility
                  <input data-wiz-assign-resp="${E(r)}" value="${E(a.responsibility || '')}" placeholder="Deliver agreed craft work">
                </label>
              </div>
            </div>`;
        }).join('') : emptyState('No roles selected yet', 'Go back to Step 4 to pick at least one crew craft.')}
      </div>`;
  } else {
    stepBody = `
      <div class="stack">
        <div>
          <div class="eyebrow">STEP 6 OF 6 · REVIEW &amp; PUBLISH</div>
          <h3 style="margin-top:4px">Confirm your project specification</h3>
        </div>
        <div class="grid-3">
          <div class="card" style="background:var(--bg-2)">
            <span class="muted" style="font-size:12px">Format &amp; Location</span>
            <h3 style="margin-top:4px">${E(w.type)}</h3>
            <p style="font-size:13px">${E(w.location)} · ${E(w.start)} → ${E(w.end)}</p>
          </div>
          <div class="card" style="background:var(--bg-2)">
            <span class="muted" style="font-size:12px">Project Budget</span>
            <div class="stat-num" style="color:var(--accent);margin-top:4px">${money(w.budget)}</div>
          </div>
          <div class="card" style="background:var(--bg-2)">
            <span class="muted" style="font-size:12px">Crew Roster</span>
            <div class="stat-num" style="margin-top:4px">${w.roles.length} roles</div>
          </div>
        </div>
        <div class="card" style="background:var(--bg-2)">
          <strong>${E(w.title || 'Untitled Project')}</strong>
          <p style="margin-top:6px;color:var(--text)">${E(w.description || state.prefill || 'No creative brief entered yet.')}</p>
          <div class="row" style="margin-top:12px">
            ${w.roles.map(r => `<span class="pill pill-accent">${E(r)}</span>`).join('')}
          </div>
        </div>
      </div>`;
  }

  return `
    <div class="stack">
      ${pageHead(
        'CREATE YOUR STORY',
        'Bring a new production to life',
        'A guided 6-step workflow connected directly to the SQLite production workspace.',
        `<button type="button" class="btn btn-sm btn-ghost" data-act="wiz-save-draft">Save draft</button>
         <button type="button" class="btn btn-sm btn-ghost" data-act="go" data-val="Projects">View all projects</button>`
      )}

      <div class="wizard-steps" role="tablist" aria-label="Project creation steps">
        ${WIZARD_STEPS.map(([num, label], idx) => {
          const stepNum = idx + 1;
          const cls = w.step === stepNum ? 'active' : w.step > stepNum ? 'done' : '';
          return `
            <button type="button" class="wizard-step-btn ${cls}" data-act="wiz-step" data-val="${stepNum}">
              <small>Step ${num}</small>
              <strong>${E(label)}</strong>
            </button>`;
        }).join('')}
      </div>

      <div class="card stack" style="padding:26px">
        ${stepBody}
        <div class="divider"></div>
        <div class="spread">
          <div>
            ${w.step > 1 ? `<button type="button" class="btn btn-ghost" data-act="wiz-prev">← Back</button>` : ''}
          </div>
          <div class="row">
            ${w.step < 6
              ? `<button type="button" class="btn btn-primary" data-act="wiz-next">Continue to Step ${w.step + 1} →</button>`
              : `<button type="button" class="btn btn-primary btn-lg" data-act="wiz-publish">Create project ↗</button>`}
          </div>
        </div>
      </div>
    </div>`;
}

function crewWorkspace(p) {
  const roles = p.roles || [];
  const tasks = p.tasks || [];
  const committed = roles.filter(r => r.status === 'Accepted').reduce((sum, r) => sum + Number(r.fee || 0), 0);
  const invitedTotal = roles.filter(r => ['Invited', 'Negotiating'].includes(r.status)).reduce((sum, r) => sum + Number(r.fee || 0), 0);
  const acceptedCount = roles.filter(r => r.status === 'Accepted').length;
  const pctCrew = roles.length ? Math.round(acceptedCount / roles.length * 100) : 0;
  const pctBudget = p.budget ? Math.min(100, Math.round(committed / p.budget * 100)) : 0;
  const doneTasks = tasks.filter(t => t.done).length;

  const statusTone = st => st === 'Accepted' ? 'pill-success' : st === 'Rejected' ? 'pill-danger' : st === 'Open' ? '' : 'pill-accent';

  return `
    <div class="stack">
      <div class="card stack" style="padding:26px;background:linear-gradient(135deg,#1d1830,#14141d)">
        <div class="spread">
          <div>
            <div class="row">
              <span class="pill pill-accent">${E(p.type)}</span>
              <span class="pill pill-gold">${own(p) ? 'OWNER WORKSPACE' : 'COLLABORATOR VIEW'}</span>
            </div>
            <h2 style="font-size:clamp(24px,3vw,36px);margin-top:10px">${E(p.title)}</h2>
            <p style="margin-top:6px;max-width:680px;color:#d6d3e4">${E(p.description)}</p>
            <div class="row" style="margin-top:10px">
              <span class="pill">Location: ${E(p.location)}</span>
              <span class="pill">Dates: ${E(p.start)} → ${E(p.end)}</span>
            </div>
          </div>
          <button type="button" class="btn btn-ghost" data-act="project" data-val="">← All projects</button>
        </div>

        <div class="divider"></div>

        <div class="grid-3">
          <div class="card" style="background:rgba(11,11,18,0.55)">
            <span class="muted" style="font-size:12px">Total budget</span>
            <div class="stat-num">${money(p.budget)}</div>
            <span class="muted" style="font-size:12px">Pending offers: ${money(invitedTotal)}</span>
          </div>
          <div class="card" style="background:rgba(11,11,18,0.55)">
            <span class="muted" style="font-size:12px">Committed demo fees</span>
            <div class="stat-num" style="color:var(--gold)">${money(committed)}</div>
            <span class="muted" style="font-size:12px">${pctBudget}% of budget committed</span>
          </div>
          <div class="card" style="background:rgba(11,11,18,0.55)">
            <span class="muted" style="font-size:12px">Remaining budget</span>
            <div class="stat-num" style="color:var(--accent)">${money(p.budget - committed)}</div>
            <span class="muted" style="font-size:12px">${acceptedCount} of ${roles.length} roles accepted</span>
          </div>
        </div>

        <div>
          <div class="spread" style="font-size:12.5px;margin-bottom:6px">
            <span>Crew completion progress</span>
            <strong>${pctCrew}% (${acceptedCount}/${roles.length})</strong>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${pctCrew}%"></div></div>
        </div>
      </div>

      <!-- Build Your Crew Role Cards -->
      <div class="card stack">
        <div class="spread">
          <div>
            <div class="eyebrow">BUILD YOUR CREW</div>
            <h3 style="margin-top:4px">Production role cards</h3>
          </div>
          <span class="pill">Invite talent or the other demo identity</span>
        </div>

        ${roles.length ? `
          <div class="crew-grid">
            ${roles.map(r => {
              const canRespond = ((own(p) && !demoNames.includes(r.person)) || (!own(p) && r.person === me()))
                && ['Invited', 'Negotiating'].includes(r.status);
              return `
                <article class="role-card">
                  <div class="spread">
                    <strong>${E(r.craft)}</strong>
                    <span class="pill ${statusTone(r.status)}">${E(r.status)}</span>
                  </div>
                  <div>
                    <div style="font-size:14px">${E(r.person || 'Open position — unassigned')}</div>
                    <div class="muted" style="font-size:12.5px;margin-top:3px">
                      Proposed fee: <strong style="color:var(--text)">${money(r.fee)}</strong>
                    </div>
                    ${r.responsibility ? `<p style="font-size:12.5px;margin-top:6px">${E(r.responsibility)}</p>` : ''}
                  </div>
                  <div class="row" style="margin-top:auto">
                    ${own(p) && r.status !== 'Accepted' ? `<button type="button" class="btn btn-sm btn-primary" data-act="offer" data-val="${E(r.id)}">Set offer</button>` : ''}
                    ${canRespond ? ['Accepted', 'Rejected', ...(r.status === 'Invited' ? ['Negotiating'] : [])].map(st =>
                      `<button type="button" class="btn btn-sm ${st === 'Accepted' ? 'btn-gold' : 'btn-ghost'}" data-act="status" data-val="${E(r.id)}|${E(st)}">${E(st)}</button>`
                    ).join('') : ''}
                    ${own(p) && ['Accepted', 'Rejected'].includes(r.status) ? `<button type="button" class="btn btn-sm btn-ghost" data-act="status" data-val="${E(r.id)}|Open">Reopen</button>` : ''}
                    <button type="button" class="btn btn-sm btn-ghost" data-act="find-craft" data-val="${E(r.craft)}">Find ${E(r.craft)}</button>
                  </div>
                </article>`;
            }).join('')}
          </div>` : emptyState('No crew roles added yet')}

        ${own(p) ? `
          <form class="row" data-form="role" style="margin-top:8px">
            <select name="craft" aria-label="Craft" style="max-width:280px">${options(allCrafts, allCrafts[0])}</select>
            <button type="submit" class="btn btn-primary btn-sm">+ Add role</button>
          </form>` : ''}
      </div>

      <!-- Milestones & Credits -->
      <div class="grid-2">
        <div class="card stack">
          <div class="spread">
            <div>
              <div class="eyebrow">MILESTONES &amp; TASKS</div>
              <h3 style="margin-top:4px">${doneTasks} of ${tasks.length} completed</h3>
            </div>
          </div>
          ${tasks.length ? tasks.map(t => `
            <div class="spread" style="padding:10px 12px;border-radius:10px;background:var(--bg-2);border:1px solid var(--line)">
              <span style="${t.done ? 'text-decoration:line-through;color:var(--muted)' : ''}">${t.done ? '✓' : '○'} ${E(t.title)}</span>
              ${own(p) ? `<button type="button" class="btn btn-sm btn-ghost" data-act="taskdone" data-val="${E(t.id)}">${t.done ? 'Reopen' : 'Complete'}</button>` : ''}
            </div>`).join('') : '<p style="font-size:13px">No milestones added yet.</p>'}
          ${own(p) ? `
            <form class="row" data-form="task">
              <input name="title" required maxlength="200" placeholder="Add shoot or post-production milestone..." aria-label="Milestone" style="flex:1">
              <button type="submit" class="btn btn-sm btn-primary">Add</button>
            </form>` : ''}
        </div>

        <div>
          ${own(p)
            ? formCard('credit', field('person', 'Contributor name') + selectField('craft', 'Craft', allCrafts, allCrafts[0]), 'Propose creative credit')
            : `<div class="card"><div class="eyebrow">CREATIVE CREDITS</div><p style="margin-top:8px">Only the project owner can propose credits on this project.</p></div>`}
        </div>
      </div>
    </div>`;
}

export function projectsPage() {
  const projects = state.db.projects || [];
  const active = projects.find(x => x.id === state.projectId);
  if (active) {
    return `
      <div>
        ${pageHead('PRODUCTION WORKSPACE', active.title, 'Manage crew offers, budget allocation, milestones, and proposed credits.')}
        ${crewWorkspace(active)}
      </div>`;
  }

  return `
    <div>
      ${pageHead(
        'PRODUCTION WORKSPACE',
        'Your projects',
        'Manage active productions, Build Your Crew invitations, budgets, and milestones.',
        `<button type="button" class="btn btn-primary" data-act="go" data-val="Create">+ Create Your Story</button>`
      )}
      ${projects.length ? `
        <div class="grid-3">
          ${projects.map(p => {
            const committed = (p.roles || []).filter(r => r.status === 'Accepted').reduce((n, r) => n + Number(r.fee || 0), 0);
            const accepted = (p.roles || []).filter(r => r.status === 'Accepted').length;
            const total = (p.roles || []).length;
            const pct = total ? Math.round(accepted / total * 100) : 0;
            return `
              <article class="card card-hover stack">
                <div class="spread">
                  <span class="pill pill-accent">${E(p.type)}</span>
                  <span class="pill ${own(p) ? 'pill-gold' : ''}">${own(p) ? 'Owner' : 'Other demo identity'}</span>
                </div>
                <div>
                  <h3>${E(p.title)}</h3>
                  <p style="font-size:13px;margin-top:4px">${E(p.location)} · ${E(p.start)} → ${E(p.end)}</p>
                  <p style="font-size:13.5px;margin-top:8px">${E(p.description.slice(0, 110))}${p.description.length > 110 ? '…' : ''}</p>
                </div>
                <div>
                  <div class="spread" style="font-size:12.5px;margin-bottom:6px">
                    <span>Budget: <strong>${money(p.budget)}</strong></span>
                    <span class="muted">Committed: ${money(committed)}</span>
                  </div>
                  <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
                  <div class="muted" style="font-size:11.5px;margin-top:4px">${accepted} of ${total} crew roles accepted</div>
                </div>
                <button type="button" class="btn btn-primary" data-act="project" data-val="${E(p.id)}">Open workspace ↗</button>
              </article>`;
          }).join('')}
        </div>` : emptyState('No projects yet', 'Launch Create Your Story to assemble your first production.')}
    </div>`;
}
