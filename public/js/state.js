import { channels, people } from '../catalog.js?v=3';

export const demoNames = ['You · Creator demo', 'You · Producer demo'];
export const today = () => new Date().toISOString().slice(0, 10);
export const esc = x => String(x ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));
export const E = esc;
export const money = x => '₹' + Number(x || 0).toLocaleString('en-IN');
export const initials = s => String(s || '?').trim().split(/\s+/).map(x => x[0]).slice(0, 2).join('').toUpperCase();

export const WORKSPACE_PAGES = new Set([
  'Community', 'Local Connect', 'Projects', 'Dashboard', 'Calendar', 'Story Pay', 'Messages', 'Resources', 'Mentorship', 'Create'
]);

const loadPref = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch { return fallback; }
};

export const state = {
  db: {},
  page: decodeURIComponent(location.hash.slice(1)) || 'Home',
  actor: sessionStorage.getItem('story-actor') || 'creator',
  space: 'Cinematography',
  tab: 'Discussions',
  channel: channels[0],
  projectId: '',
  profilePerson: people[0][0],
  prefill: '',
  recipient: '',
  communitySearch: '',
  calView: 'month',
  calDate: today(),
  heroIndex: 0,
  heroPaused: false,
  filters: {
    search: '',
    division: 'All',
    craft: 'All',
    city: 'All',
    availability: 'All',
    experience: 'All',
    maxBudget: 'All',
    boardType: 'All'
  },
  localConnect: {
    stateFilter: 'All',
    cityId: 'in-tg-hyderabad',
    citySearch: '',
    locality: 'All',
    view: 'list',
    division: 'All',
    craft: 'All',
    language: 'All',
    availability: 'All',
    experience: 'All',
    maxRate: 'All',
    skillQuery: ''
  },
  wizard: {
    step: 1,
    type: 'Short film',
    division: '24 Frames',
    title: '',
    description: '',
    location: 'Hyderabad',
    budget: 120000,
    start: today(),
    end: today(),
    roles: ['Direction', 'Cinematography'],
    assignments: {}
  },
  savedTalent: loadPref('sr-saved-talent', []),
  savedBoard: loadPref('sr-saved-board', []),
  megaOpen: false,
  notifOpen: false,
  profileOpen: false,
  mobileOpen: false,
  showcaseOpen: false,
  previewCrafts: ['Direction', 'Cinematography', 'Film Editing', 'Sound Design'],
  pendingRender: false,
  serverError: false
};

export const me = () => demoNames[state.actor === 'creator' ? 0 : 1];
export const actorLabel = () => state.actor === 'creator' ? 'Creator demo' : 'Producer demo';
export const own = x => x?.actor === state.actor;
export const isJoined = (sp = state.space) => !!state.db.members?.some(m => own(m) && m.space === sp);

export function toggleSavedTalent(name) {
  const idx = state.savedTalent.indexOf(name);
  if (idx >= 0) state.savedTalent.splice(idx, 1);
  else state.savedTalent.push(name);
  try { localStorage.setItem('sr-saved-talent', JSON.stringify(state.savedTalent)); } catch {}
}

export function toggleSavedBoard(id) {
  const idx = state.savedBoard.indexOf(id);
  if (idx >= 0) state.savedBoard.splice(idx, 1);
  else state.savedBoard.push(id);
  try { localStorage.setItem('sr-saved-board', JSON.stringify(state.savedBoard)); } catch {}
}

export function getNotifications() {
  const list = [];
  const db = state.db;
  if (!db.projects) return list;
  for (const p of db.projects) {
    if (!own(p)) {
      for (const r of p.roles || []) {
        if (r.person === me() && ['Invited', 'Negotiating'].includes(r.status)) {
          list.push({
            kind: 'Invitation',
            text: `Offer for ${r.craft} on "${p.title}" (${money(r.fee)})`,
            action: 'project',
            val: p.id
          });
        }
      }
    }
  }
  for (const m of (db.messages || []).slice().reverse()) {
    if (m.space === 'direct' && m.recipient === state.actor) {
      list.push({
        kind: 'Message',
        text: `${m.author}: ${m.text.slice(0, 64)}`,
        action: 'go',
        val: 'Messages'
      });
      if (list.length >= 6) break;
    }
  }
  for (const b of (db.bookings || []).filter(own).slice(-3)) {
    list.push({
      kind: 'Resource',
      text: `${b.resource} · ${b.date} (${b.status})`,
      action: 'go',
      val: 'Resources'
    });
  }
  return list.slice(0, 8);
}

let renderCallback = () => {};
export function registerRender(fn) { renderCallback = fn; }
export function triggerRender() { renderCallback(); }

export function notify(message) {
  const region = document.querySelector('#toast-region');
  if (!region) return;
  while (region.children.length >= 2) {
    region.firstElementChild?.remove();
  }
  const el = document.createElement('div');
  el.className = 'toast-item';
  el.textContent = message;
  region.appendChild(el);
  setTimeout(() => el.remove(), 2800);
}

export function showModal(title, bodyHtml) {
  const modal = document.querySelector('#modal');
  if (!modal) return;
  modal.innerHTML = `
    <div class="stack">
      <div class="spread">
        <h2>${E(title)}</h2>
        <button type="button" class="btn btn-sm btn-ghost" data-act="close-modal">Close ×</button>
      </div>
      ${bodyHtml}
    </div>`;
  if (!modal.open) modal.showModal();
}

export function closeModal() {
  const modal = document.querySelector('#modal');
  if (modal?.open) modal.close();
}

export async function mutate(payload, successMsg = 'Saved to local workspace.') {
  try {
    const res = await fetch('/api/action', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Demo-Actor': state.actor
      },
      body: JSON.stringify(payload)
    });
    const result = await res.json();
    if (!res.ok) throw new Error(result.error || 'Action failed.');
    state.db = result;
    triggerRender();
    if (successMsg) notify(successMsg);
    return true;
  } catch (err) {
    notify(err.message || 'Could not complete request.');
    return false;
  }
}

export async function loadState(force = false) {
  try {
    const res = await fetch('/api/state', { cache: 'no-store' });
    if (!res.ok) throw new Error('Server unavailable');
    const raw = await res.json();
    const fresh = {
      members: [], posts: [], messages: [], projects: [],
      connections: [], bookings: [], events: [], profiles: {},
      credits: [], mentors: [],
      ...(raw && typeof raw === 'object' ? raw : {})
    };
    state.serverError = false;
    if (force || JSON.stringify(fresh) !== JSON.stringify(state.db)) {
      state.db = fresh;
      state.pendingRender = true;
    }
    const modal = document.querySelector('#modal');
    const searchModal = document.querySelector('#search-modal');
    const activeTag = document.activeElement?.tagName;
    const editing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(activeTag);
    if (state.pendingRender && !modal?.open && !searchModal?.open && !editing) {
      state.pendingRender = false;
      triggerRender();
    }
  } catch {
    state.serverError = true;
    triggerRender();
  }
}

export function navigate(target, opts = {}) {
  state.megaOpen = false;
  state.notifOpen = false;
  state.profileOpen = false;
  state.mobileOpen = false;
  state.page = target;
  if (opts.resetFilters) {
    state.filters = {
      search: '', division: 'All', craft: 'All', city: 'All',
      availability: 'All', experience: 'All', maxBudget: 'All', boardType: 'All'
    };
  }
  if (opts.division) state.filters.division = opts.division;
  if (opts.space) state.space = opts.space;
  if (opts.tab) state.tab = opts.tab;
  if (opts.projectId !== undefined) state.projectId = opts.projectId;
  if (opts.person) state.profilePerson = opts.person;
  location.hash = encodeURIComponent(target);
  triggerRender();
  window.scrollTo({ top: 0, behavior: 'instant' });
}
