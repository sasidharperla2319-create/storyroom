import {
  divisions, allCrafts, people, heroSlides, talentDetails
} from '../catalog.js?v=3';
import {
  state, E, money, own, me, actorLabel, mutate, loadState, navigate,
  registerRender, notify, showModal, closeModal, toggleSavedTalent, today, demoNames
} from './state.js?v=3';
import { shell, options, formCard, field, selectField, textareaField } from './ui.js?v=3';
import { homePage } from './pages/home.js?v=3';
import { explorePage, passportPage, storyBoardPage, toggleBoardSave } from './pages/discover.js?v=3';
import { communityPage } from './pages/community.js?v=3';
import { createPage, projectsPage } from './pages/projects.js?v=3';
import {
  resourcesPage, calendarPage, payPage, messagesPage, dashboardPage, mentorshipPage
} from './pages/tools.js?v=3';
import { localConnectPage } from './pages/local_connect.js?v=3';
import { INDIA_STATES_UTS, getCityById } from './india_locations.js?v=3';

const appEl = document.querySelector('#app');
const searchModal = document.querySelector('#search-modal');

const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
let heroTimer = null;
let revealObs = null;

function initReveals() {
  if (revealObs) revealObs.disconnect();
  const els = document.querySelectorAll('.reveal');
  if (reducedMotion || !('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('is-visible'));
    return;
  }
  revealObs = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.remove('is-hidden');
        entry.target.classList.add('is-visible');
        revealObs.unobserve(entry.target);
      }
    }
  }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

  els.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      el.classList.add('is-visible');
    } else {
      el.classList.add('is-hidden');
      revealObs.observe(el);
    }
  });
}

function updateHeaderScroll() {
  const hdr = document.querySelector('#site-header');
  if (!hdr) return;
  if (state.page === 'Home') {
    hdr.classList.toggle('scrolled', window.scrollY > 36);
  } else {
    hdr.classList.add('solid');
  }
}

function startHeroAutoplay() {
  clearInterval(heroTimer);
  if (state.page !== 'Home' || state.heroPaused || reducedMotion) return;
  heroTimer = setInterval(() => {
    state.heroIndex = (state.heroIndex + 1) % heroSlides.length;
    if (state.page === 'Home') render();
  }, 7000);
}

function render() {
  window.__srBooted = true;
  if (state.serverError) {
    appEl.innerHTML = `
      <main class="container page-wrap">
        <div class="card stack" style="max-width:600px;margin:60px auto">
          <div class="eyebrow">LOCAL SERVER REQUIRED</div>
          <h1>Start the STORY ROOM server</h1>
          <p>Run <code>python server.py</code> (or <code>START_WINDOWS.bat</code>) and open <code>http://127.0.0.1:8000</code>.</p>
          <button type="button" class="btn btn-primary" data-act="retry-load">Retry connection</button>
        </div>
      </main>`;
    return;
  }
  if (!state.db.members) {
    state.db = { members: [], posts: [], messages: [], projects: [], connections: [], bookings: [], events: [], profiles: {}, credits: [], mentors: [] };
  }

  const routes = {
    Home: homePage,
    Explore: explorePage,
    'Face Connect': explorePage,
    'Media Connect': explorePage,
    Distribution: explorePage,
    Passport: passportPage,
    'Story Board': storyBoardPage,
    Community: communityPage,
    'Local Connect': localConnectPage,
    Create: createPage,
    Projects: projectsPage,
    Resources: resourcesPage,
    Calendar: calendarPage,
    'Story Pay': payPage,
    Messages: messagesPage,
    Dashboard: dashboardPage,
    Mentorship: mentorshipPage
  };

  const viewFn = routes[state.page] || homePage;
  appEl.innerHTML = shell(viewFn());

  const chatlog = document.querySelector('#chatlog');
  if (chatlog) chatlog.scrollTop = chatlog.scrollHeight;

  updateHeaderScroll();
  initReveals();
  startHeroAutoplay();
  bindTouchSwipe();
}

registerRender(render);

function bindTouchSwipe() {
  const hero = document.querySelector('#hero-carousel');
  if (!hero) return;
  let startX = 0;
  hero.addEventListener('touchstart', e => {
    startX = e.touches?.[0]?.clientX || 0;
  }, { passive: true });
  hero.addEventListener('touchend', e => {
    const endX = e.changedTouches?.[0]?.clientX || 0;
    const dx = endX - startX;
    if (Math.abs(dx) > 48) {
      state.heroPaused = true;
      state.heroIndex = dx < 0
        ? (state.heroIndex + 1) % heroSlides.length
        : (state.heroIndex - 1 + heroSlides.length) % heroSlides.length;
      render();
    }
  }, { passive: true });
}

function openSearchOverlay(initialQuery = '') {
  const renderSearchResults = q => {
    const query = q.trim().toLowerCase();
    const divHits = divisions.filter(d => !query || d[0].toLowerCase().includes(query) || d[1].toLowerCase().includes(query)).slice(0, 4);
    const craftHits = allCrafts.filter(c => query && c.toLowerCase().includes(query)).slice(0, 6);
    const personHits = people.filter(p => !query || p.join(' ').toLowerCase().includes(query)).slice(0, 5);
    const projHits = (state.db.projects || []).filter(p => !query || (p.title + ' ' + p.type).toLowerCase().includes(query)).slice(0, 4);

    return `
      <div class="search-head">
        <span>⌕</span>
        <input id="global-search-input" type="search" value="${E(q)}" placeholder="Search divisions, crafts, sample talent, or projects..." aria-label="Search STORY ROOM">
        <button type="button" class="btn btn-sm btn-ghost" data-act="close-search">Esc</button>
      </div>
      <div class="search-results">
        ${personHits.length ? `<div class="eyebrow">TALENT (FICTIONAL SAMPLE)</div>` + personHits.map(p => `
          <button type="button" class="search-row" data-act="view-passport" data-val="${E(p[0])}">
            <div><strong>${E(p[0])}</strong><div class="muted" style="font-size:12px">${E(p[1])} · ${E(p[2])}</div></div>
            <span class="pill">${money(p[3])}/day</span>
          </button>`).join('') : ''}
        ${craftHits.length ? `<div class="eyebrow" style="margin-top:8px">CRAFT COMMUNITIES</div>` + craftHits.map(c => `
          <button type="button" class="search-row" data-act="space" data-val="${E(c)}">
            <span># ${E(c)}</span><span class="pill">Community →</span>
          </button>`).join('') : ''}
        ${divHits.length ? `<div class="eyebrow" style="margin-top:8px">DIVISIONS</div>` + divHits.map(d => `
          <button type="button" class="search-row" data-act="division" data-val="${E(d[0])}">
            <div><strong>${E(d[0])}</strong><div class="muted" style="font-size:12px">${d[3].length} crafts</div></div>
            <span class="pill">Explore →</span>
          </button>`).join('') : ''}
        ${projHits.length ? `<div class="eyebrow" style="margin-top:8px">LIVE PROJECTS</div>` + projHits.map(pr => `
          <button type="button" class="search-row" data-act="project" data-val="${E(pr.id)}">
            <div><strong>${E(pr.title)}</strong><div class="muted" style="font-size:12px">${E(pr.type)} · ${E(pr.location)}</div></div>
            <span class="pill pill-accent">${money(pr.budget)}</span>
          </button>`).join('') : ''}
      </div>`;
  };

  searchModal.innerHTML = renderSearchResults(initialQuery);
  if (!searchModal.open) searchModal.showModal();
  const inp = searchModal.querySelector('#global-search-input');
  inp?.focus();
  inp?.addEventListener('input', e => {
    const val = e.target.value;
    const pos = e.target.selectionStart;
    searchModal.innerHTML = renderSearchResults(val);
    const next = searchModal.querySelector('#global-search-input');
    next?.focus();
    next?.setSelectionRange(pos, pos);
    next?.addEventListener('input', arguments.callee);
  });
}

function openShowcaseModal() {
  const steps = [
    ['1. Discover a cinematographer', 'Explore', 'Explore', 'Arjun Rao'],
    ['2. Open their Creative Passport', 'Passport', 'view-passport', 'Arjun Rao'],
    ['3. Join Cinematography community', 'Community', 'space', 'Cinematography'],
    ['4. Publish a collaboration discussion', 'Community', 'space', 'Cinematography'],
    ['5. Send a live community message', 'Community (Live Chat)', 'space-chat', 'Cinematography'],
    ['6. Create a short-film project', 'Create Your Story', 'go', 'Create'],
    ['7. Select required crew & invite talent', 'Projects', 'go', 'Projects'],
    ['8. Switch demo identity & accept offer', 'Switch Identity', 'switch-actor', state.actor === 'creator' ? 'producer' : 'creator'],
    ['9. Review updated Story Pay budget', 'Story Pay', 'go', 'Story Pay'],
    ['10. Schedule a shooting date', 'Creative Calendar', 'go', 'Calendar'],
    ['11. Request production equipment', 'Resource Hub', 'go', 'Resources']
  ];
  showModal('Client Showcase Walkthrough', `
    <p>Active identity: <strong>${E(actorLabel())}</strong>. Every step below runs against the live Python + SQLite backend.</p>
    <div class="stack" style="gap:8px">
      ${steps.map(([label, btnText, act, val]) => `
        <div class="spread" style="padding:10px 12px;border-radius:10px;background:var(--bg-2);border:1px solid var(--line)">
          <span style="font-size:13.5px">${E(label)}</span>
          <button type="button" class="btn btn-sm btn-primary" data-act="${E(act)}" data-val="${E(val)}">${E(btnText)}</button>
        </div>`).join('')}
    </div>`);
}

function syncWizardInputs() {
  const titleEl = document.querySelector('#wiz-title');
  const descEl = document.querySelector('#wiz-desc');
  const budgetEl = document.querySelector('#wiz-budget');
  const locEl = document.querySelector('#wiz-location');
  const startEl = document.querySelector('#wiz-start');
  const endEl = document.querySelector('#wiz-end');
  if (titleEl) state.wizard.title = titleEl.value;
  if (descEl) state.wizard.description = descEl.value;
  if (budgetEl) state.wizard.budget = Number(budgetEl.value || 0);
  if (locEl) state.wizard.location = locEl.value;
  if (startEl) state.wizard.start = startEl.value;
  if (endEl) state.wizard.end = endEl.value;
}

async function publishWizardProject() {
  syncWizardInputs();
  const w = state.wizard;
  const title = (w.title || '').trim();
  const desc = (w.description || state.prefill || '').trim();
  if (!title) { state.wizard.step = 2; render(); return notify('Enter a project title in Step 2.'); }
  if (!desc) { state.wizard.step = 2; render(); return notify('Enter a story description in Step 2.'); }
  if (!w.budget || w.budget <= 0) { state.wizard.step = 3; render(); return notify('Enter a positive project budget in Step 3.'); }
  if (w.end < w.start) { state.wizard.step = 3; render(); return notify('End date must follow start date.'); }

  const ok = await mutate({
    action: 'project',
    title,
    description: desc,
    type: w.type,
    location: w.location || 'Hyderabad',
    budget: Number(w.budget),
    start: w.start,
    end: w.end,
    roles: w.roles
  }, '');

  if (!ok) return;
  const createdProject = state.db.projects?.[0];
  if (createdProject) {
    for (const r of createdProject.roles || []) {
      const assign = w.assignments[r.craft];
      if (assign?.person) {
        await mutate({
          action: 'offer',
          project: createdProject.id,
          id: r.id,
          person: assign.person,
          fee: Number(assign.fee || 0),
          responsibility: assign.responsibility || 'Deliver agreed creative work.'
        }, '');
      }
    }
    state.projectId = createdProject.id;
  }

  state.prefill = '';
  state.wizard = {
    step: 1, type: 'Short film', division: '24 Frames', title: '', description: '',
    location: 'Hyderabad', budget: 120000, start: today(), end: today(),
    roles: ['Direction', 'Cinematography'], assignments: {}
  };
  try { sessionStorage.removeItem('sr-wizard-draft'); } catch {}
  notify('Project created and saved to local SQLite workspace.');
  navigate('Projects', { projectId: state.projectId });
}

// Global Click Delegation
document.addEventListener('click', async e => {
  const trigger = e.target.closest('[data-act]');
  if (!trigger) {
    if (!e.target.closest('.mega-wrap') && !e.target.closest('.notif-wrap') && !e.target.closest('.profile-wrap')) {
      if (state.megaOpen || state.notifOpen || state.profileOpen) {
        state.megaOpen = state.notifOpen = state.profileOpen = false;
        render();
      }
    }
    return;
  }

  const act = trigger.dataset.act;
  const val = trigger.dataset.val ?? '';

  if (searchModal.open && act !== 'close-search') searchModal.close();
  if (act !== 'close-modal' && act !== 'toggle-showcase' && document.querySelector('#modal')?.open && !trigger.closest('#modal')) {
    closeModal();
  }

  switch (act) {
    case 'go':
      closeModal();
      if (val === 'Create') {
        state.prefill = '';
      }
      if (val === 'Projects') state.projectId = '';
      navigate(val);
      break;
    case 'division':
      navigate('Explore', { resetFilters: true, division: val });
      break;
    case 'space':
      closeModal();
      state.tab = 'Discussions';
      navigate('Community', { space: val, tab: 'Discussions' });
      break;
    case 'space-chat':
      closeModal();
      navigate('Community', { space: val, tab: 'Live Chat' });
      break;
    case 'tab':
      state.tab = val;
      render();
      break;
    case 'project':
      closeModal();
      navigate('Projects', { projectId: val });
      break;
    case 'view-passport':
      closeModal();
      navigate('Passport', { person: val });
      break;
    case 'find-craft':
      navigate('Explore', { resetFilters: true });
      state.filters.craft = val;
      render();
      break;
    case 'message':
      state.recipient = val;
      closeModal();
      navigate('Messages');
      break;
    case 'join':
      await mutate({ action: 'join', space: val }, state.db.members?.some(m => own(m) && m.space === val) ? 'Left community.' : 'Joined community.');
      break;
    case 'like':
    case 'save':
    case 'delete':
    case 'connect':
    case 'taskdone':
      await mutate({ action: act, id: val, person: val, project: state.projectId });
      break;
    case 'convert': {
      const p = (state.db.posts || []).find(x => x.id === val);
      state.prefill = p?.text || '';
      state.wizard.description = state.prefill;
      state.wizard.step = 2;
      navigate('Create');
      break;
    }
    case 'save-talent':
      toggleSavedTalent(val);
      render();
      notify(state.savedTalent.includes(val) ? `Saved ${val} to shortlist.` : `Removed ${val} from shortlist.`);
      break;
    case 'save-board':
      toggleBoardSave(val);
      render();
      break;
    case 'toggle-mega':
      state.megaOpen = !state.megaOpen;
      state.notifOpen = false;
      state.profileOpen = false;
      render();
      break;
    case 'toggle-notif':
      state.notifOpen = !state.notifOpen;
      state.megaOpen = false;
      state.profileOpen = false;
      render();
      break;
    case 'toggle-profile':
      state.profileOpen = !state.profileOpen;
      state.megaOpen = false;
      state.notifOpen = false;
      render();
      break;
    case 'toggle-mobile':
      state.mobileOpen = !state.mobileOpen;
      render();
      break;
    case 'open-search':
      openSearchOverlay();
      break;
    case 'close-search':
      searchModal.close();
      break;
    case 'close-modal':
      closeModal();
      break;
    case 'toggle-showcase':
      openShowcaseModal();
      break;
    case 'switch-actor':
      closeModal();
      state.actor = val;
      sessionStorage.setItem('story-actor', val);
      render();
      notify('Switched to ' + actorLabel());
      break;
    case 'hero-prev':
      state.heroPaused = true;
      state.heroIndex = (state.heroIndex - 1 + heroSlides.length) % heroSlides.length;
      render();
      break;
    case 'hero-next':
      state.heroPaused = true;
      state.heroIndex = (state.heroIndex + 1) % heroSlides.length;
      render();
      break;
    case 'hero-goto':
      state.heroPaused = true;
      state.heroIndex = Number(val) % heroSlides.length;
      render();
      break;
    case 'hero-toggle':
      state.heroPaused = !state.heroPaused;
      render();
      break;
    case 'toggle-preview-craft': {
      const idx = state.previewCrafts.indexOf(val);
      if (idx >= 0) state.previewCrafts.splice(idx, 1);
      else state.previewCrafts.push(val);
      render();
      break;
    }
    case 'prefill-create':
      state.wizard.roles = [...state.previewCrafts];
      state.wizard.step = 2;
      navigate('Create');
      break;
    case 'reset-filters':
      state.filters = {
        search: '', division: 'All', craft: 'All', city: 'All',
        availability: 'All', experience: 'All', maxBudget: 'All', boardType: 'All'
      };
      render();
      break;
    case 'toggle-avail':
      state.filters.availability = state.filters.availability === 'Available now' ? 'All' : 'Available now';
      render();
      break;
    case 'toggle-exp':
      state.filters.experience = state.filters.experience === '7+ years' ? 'All' : '7+ years';
      render();
      break;
    case 'open-reel': {
      const d = talentDetails[val] || {};
      showModal(`${val} · Showreel & Gallery`, `
        <span class="pill pill-gold">ILLUSTRATIVE SAMPLE ASSET</span>
        <p style="margin-top:8px">${E(d.showreel || 'Sample portfolio preview')}</p>
        <div class="grid-2">
          ${(d.portfolio || []).map(item => `
            <div class="card" style="padding:10px;background:var(--bg-2)">
              <img src="${E(item.image)}" alt="${E(item.title)}" style="border-radius:8px;aspect-ratio:16/10;object-fit:cover;width:100%">
              <strong style="display:block;margin-top:8px;font-size:13px">${E(item.title)}</strong>
              <span class="muted" style="font-size:11.5px">${E(item.meta)}</span>
            </div>`).join('')}
        </div>`);
      break;
    }
    case 'report':
      showModal('Report post', formCard('report', textareaField('reason', 'Reason for report'), 'Submit report', `data-id="${E(val)}"`));
      break;
    case 'booking':
      showModal('Request ' + val, formCard('booking', field('date', 'Requested shoot / studio date', 'date', today()), 'Save request', `data-resource="${E(val)}"`));
      break;
    case 'offer': {
      const p = (state.db.projects || []).find(x => x.id === state.projectId);
      const r = p?.roles?.find(x => x.id === val);
      if (!r) break;
      showModal('Offer · ' + r.craft, formCard(
        'offer',
        selectField('person', 'Professional / demo identity', [...demoNames.filter(n => n !== me()), ...people.map(x => x[0])], r.person || people[0][0]) +
        field('fee', 'Proposed fee (INR)', 'number', r.fee, 'min="0"') +
        textareaField('responsibility', 'Responsibilities', r.responsibility || 'Deliver agreed creative work.'),
        'Save demo offer',
        `data-id="${E(val)}"`
      ));
      break;
    }
    case 'invite': {
      const owned = (state.db.projects || []).filter(own);
      if (!owned.length) {
        closeModal();
        navigate('Create');
        notify('Create a project first, then invite sample talent.');
        break;
      }
      const pCraft = people.find(x => x[0] === val)?.[1] || allCrafts[0];
      showModal('Invite ' + val, formCard(
        'invite',
        `<label class="field">Project<select name="project">${owned.map(pr => `<option value="${E(pr.id)}">${E(pr.title)}</option>`).join('')}</select></label>` +
        selectField('craft', 'Role', allCrafts, pCraft) +
        field('fee', 'Proposed fee (INR)', 'number', '0', 'min="0"') +
        textareaField('responsibility', 'Responsibilities', 'Deliver agreed creative work.'),
        'Create demo invitation',
        `data-person="${E(val)}"`
      ));
      break;
    }
    case 'status': {
      const [id, status] = val.split('|');
      await mutate({ action: 'status', project: state.projectId, id, status }, `Role marked ${status}.`);
      break;
    }
    case 'wiz-type':
      state.wizard.type = val;
      render();
      break;
    case 'wiz-step':
      syncWizardInputs();
      state.wizard.step = Number(val);
      render();
      break;
    case 'wiz-prev':
      syncWizardInputs();
      state.wizard.step = Math.max(1, state.wizard.step - 1);
      render();
      break;
    case 'wiz-next':
      syncWizardInputs();
      state.wizard.step = Math.min(6, state.wizard.step + 1);
      render();
      break;
    case 'wiz-save-draft':
      syncWizardInputs();
      try { sessionStorage.setItem('sr-wizard-draft', JSON.stringify(state.wizard)); } catch {}
      notify('Draft saved for this browser session.');
      break;
    case 'wiz-publish':
      await publishWizardProject();
      break;
    case 'cal-view':
      state.calView = val;
      render();
      break;
    case 'cal-pick-date':
      state.calDate = val;
      state.calView = 'day';
      render();
      break;
    case 'lc-view':
      state.localConnect.view = val;
      render();
      break;
    case 'lc-select-city':
      state.localConnect.cityId = val;
      state.localConnect.locality = 'All';
      state.localConnect.citySearch = '';
      render();
      break;
    case 'lc-save-city': {
      const c = getCityById(val);
      await mutate({ action: 'save_location', cityId: c.id, label: `${c.name}, ${c.state}` }, 'Updated saved locations.');
      break;
    }
    case 'lc-open-request':
      showModal('Request New Indian City', formCard(
        'request_city',
        selectField('state', 'State or Union Territory', INDIA_STATES_UTS, state.localConnect.stateFilter === 'All' ? INDIA_STATES_UTS[0] : state.localConnect.stateFilter) +
        field('cityName', 'City or town name', 'text', state.localConnect.citySearch) +
        `<label class="field">District (optional)<input name="district" maxlength="100" placeholder="District"></label>` +
        `<label class="field">Locality (optional)<input name="locality" maxlength="100" placeholder="Locality"></label>`,
        'Submit for validation'
      ));
      break;
    case 'lc-toggle-avail':
      state.localConnect.availability = state.localConnect.availability === 'Available now' ? 'All' : 'Available now';
      render();
      break;
    case 'lc-toggle-exp':
      state.localConnect.experience = state.localConnect.experience === '7+ years' ? 'All' : '7+ years';
      render();
      break;
    case 'retry-load':
      loadState(true);
      break;
  }
});

// Form Submissions
document.addEventListener('submit', async e => {
  const form = e.target;
  if (!form.dataset?.form) return;
  e.preventDefault();
  const fd = new FormData(form);
  const act = form.dataset.form;
  const payload = {
    ...Object.fromEntries(fd),
    action: act,
    space: form.dataset.space ?? state.space,
    channel: state.channel,
    project: form.dataset.project || state.projectId,
    id: form.dataset.id,
    resource: form.dataset.resource
  };
  for (const k of ['budget', 'fee', 'rate']) {
    if (k in payload) payload[k] = Number(payload[k]);
  }
  if (act === 'invite') {
    const targetProject = fd.get('project');
    const okRole = await mutate({ action: 'role', project: targetProject, craft: payload.craft }, '');
    if (!okRole) return;
    const role = state.db.projects?.find(x => x.id === targetProject)?.roles?.at(-1);
    if (role && await mutate({
      action: 'offer', project: targetProject, id: role.id,
      person: form.dataset.person, fee: payload.fee, responsibility: payload.responsibility
    }, 'Invitation sent to project workspace.')) {
      closeModal();
      navigate('Projects', { projectId: targetProject });
    }
    return;
  }

  const ok = await mutate(payload);
  if (ok) {
    closeModal();
    if (act === 'event' && state.page === 'Calendar') render();
  }
});

// Change & Input Handlers
document.addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'identity') {
    state.actor = t.value;
    sessionStorage.setItem('story-actor', state.actor);
    render();
    notify('Switched to ' + actorLabel());
  } else if (t.id === 'channel') {
    state.channel = t.value;
    render();
  } else if (t.id === 'f-division') {
    state.filters.division = t.value;
    render();
  } else if (t.id === 'f-craft') {
    state.filters.craft = t.value;
    render();
  } else if (t.id === 'f-city') {
    state.filters.city = t.value;
    render();
  } else if (t.id === 'f-budget') {
    state.filters.maxBudget = t.value;
    render();
  } else if (t.id === 'f-board-type') {
    state.filters.boardType = t.value;
    render();
  } else if (t.id === 'cal-anchor') {
    state.calDate = t.value;
    render();
  } else if (t.id === 'lc-state') {
    state.localConnect.stateFilter = t.value;
    render();
  } else if (t.id === 'lc-locality') {
    state.localConnect.locality = t.value;
    render();
  } else if (t.id === 'lc-division') {
    state.localConnect.division = t.value;
    render();
  } else if (t.id === 'lc-craft') {
    state.localConnect.craft = t.value;
    render();
  } else if (t.id === 'lc-language') {
    state.localConnect.language = t.value;
    render();
  } else if (t.id === 'lc-rate') {
    state.localConnect.maxRate = t.value;
    render();
  } else if (t.dataset.wizRole) {
    const role = t.dataset.wizRole;
    if (t.checked && !state.wizard.roles.includes(role)) state.wizard.roles.push(role);
    if (!t.checked) state.wizard.roles = state.wizard.roles.filter(x => x !== role);
  } else if (t.dataset.wizAssignPerson) {
    const r = t.dataset.wizAssignPerson;
    state.wizard.assignments[r] = { ...(state.wizard.assignments[r] || {}), person: t.value };
  } else if (t.dataset.wizAssignFee) {
    const r = t.dataset.wizAssignFee;
    state.wizard.assignments[r] = { ...(state.wizard.assignments[r] || {}), fee: Number(t.value || 0) };
  } else if (t.dataset.wizAssignResp) {
    const r = t.dataset.wizAssignResp;
    state.wizard.assignments[r] = { ...(state.wizard.assignments[r] || {}), responsibility: t.value };
  }
});

let searchDebounce = null;
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'f-search') {
    state.filters.search = t.value;
    clearTimeout(searchDebounce);
    searchDebounce = setTimeout(() => {
      const pos = t.selectionStart;
      render();
      const next = document.querySelector('#f-search');
      next?.focus();
      next?.setSelectionRange(pos, pos);
    }, 180);
  } else if (t.id === 'community-search') {
    state.communitySearch = t.value;
    clearTimeout(searchDebounce);
    searchDebounce = setTimeout(() => {
      const pos = t.selectionStart;
      render();
      const next = document.querySelector('#community-search');
      next?.focus();
      next?.setSelectionRange(pos, pos);
    }, 150);
  } else if (t.id === 'lc-city-search') {
    state.localConnect.citySearch = t.value;
    clearTimeout(searchDebounce);
    searchDebounce = setTimeout(() => {
      const pos = t.selectionStart;
      render();
      const next = document.querySelector('#lc-city-search');
      next?.focus();
      next?.setSelectionRange(pos, pos);
    }, 150);
  } else if (t.id === 'lc-skill-search') {
    state.localConnect.skillQuery = t.value;
    clearTimeout(searchDebounce);
    searchDebounce = setTimeout(() => {
      const pos = t.selectionStart;
      render();
      const next = document.querySelector('#lc-skill-search');
      next?.focus();
      next?.setSelectionRange(pos, pos);
    }, 180);
  }
});

document.addEventListener('keydown', e => {
  const inInput = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName);
  if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !inInput)) {
    e.preventDefault();
    openSearchOverlay();
  } else if (state.page === 'Home' && !inInput && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
    if (document.activeElement?.closest('#hero-carousel')) {
      e.preventDefault();
      state.heroPaused = true;
      state.heroIndex = e.key === 'ArrowRight'
        ? (state.heroIndex + 1) % heroSlides.length
        : (state.heroIndex - 1 + heroSlides.length) % heroSlides.length;
      render();
    }
  }
});

window.addEventListener('scroll', updateHeaderScroll, { passive: true });
window.addEventListener('hashchange', () => {
  const next = decodeURIComponent(location.hash.slice(1)) || 'Home';
  if (next !== state.page) {
    state.page = next;
    render();
  }
});

// Restore wizard draft if present in sessionStorage
try {
  const savedDraft = sessionStorage.getItem('sr-wizard-draft');
  if (savedDraft) state.wizard = { ...state.wizard, ...JSON.parse(savedDraft) };
} catch {}

loadState(true);
setInterval(() => {
  if (['Community', 'Messages'].includes(state.page)) loadState(false);
}, 2500);
