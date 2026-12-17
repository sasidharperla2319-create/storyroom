import {
  divisions, people, heroSlides, portfolioShowcase, resourceCatalog, allCrafts
} from '../../catalog.js?v=3';
import { state, E, money } from '../state.js?v=3';
import { sectionHead, divisionCard, personCard, castingCard, btn } from '../ui.js?v=3';

export function heroSection() {
  const active = heroSlides[state.heroIndex] || heroSlides[0];
  return `
    <section class="hero-carousel ${state.heroPaused ? 'paused' : ''}" id="hero-carousel" aria-roledescription="carousel" aria-label="STORY ROOM Creative Divisions">
      <div class="hero-slides">
        ${heroSlides.map((s, i) => `
          <div class="hero-slide ${i === state.heroIndex ? 'active' : ''}" aria-hidden="${i !== state.heroIndex}">
            <img src="${E(s.image)}" alt="${E(s.alt)}" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}>
          </div>`).join('')}
        <div class="hero-scrim"></div>
      </div>

      <div class="hero-content-wrap">
        <div class="container">
          <div class="hero-grid">
            <div class="hero-copy" aria-live="polite">
              <div class="eyebrow">${E(active.eyebrow)}</div>
              <h1>
                ${E(active.headline)}
                <span class="hero-accent serif-italic">${E(active.accentLine)}</span>
              </h1>
              <p class="hero-subtitle">${E(active.subtitle)}</p>

              <div class="hero-actions">
                <button type="button" class="btn btn-primary btn-lg" data-act="${E(active.ctaAction)}" data-val="${E(active.ctaVal)}">
                  ${E(active.ctaText)} <span class="arrow">→</span>
                </button>
                <button type="button" class="btn btn-gold btn-lg" data-act="go" data-val="Create">
                  Create Your Story ↗
                </button>
                <button type="button" class="btn btn-glass btn-lg" data-act="go" data-val="Explore">
                  Explore Talent
                </button>
              </div>

              <div class="hero-meta-strip">
                <span class="pill pill-accent">India's Creative Universe</span>
                <span class="pill">Every Industry · Every Craft · One Platform</span>
                <span class="pill">Imagine. Create. Inspire.</span>
              </div>
            </div>

            <div class="hero-controls-card">
              <div class="spread">
                <span class="eyebrow">0${state.heroIndex + 1} / 0${heroSlides.length} · ${E(active.division)}</span>
                <div class="row" style="gap:6px">
                  <button type="button" class="btn btn-icon btn-sm" data-act="hero-prev" aria-label="Previous slide">←</button>
                  <button type="button" class="btn btn-icon btn-sm" data-act="hero-toggle" aria-label="${state.heroPaused ? 'Play slideshow' : 'Pause slideshow'}">
                    ${state.heroPaused ? '▶' : '❚❚'}
                  </button>
                  <button type="button" class="btn btn-icon btn-sm" data-act="hero-next" aria-label="Next slide">→</button>
                </div>
              </div>
              <div class="hero-dots" role="tablist" aria-label="Choose division slide">
                ${heroSlides.map((s, i) => `
                  <button type="button" class="hero-dot ${i === state.heroIndex ? 'active' : ''}" data-act="hero-goto" data-val="${i}" role="tab" aria-selected="${i === state.heroIndex}" aria-label="${E(s.division)}"></button>`).join('')}
              </div>
              <div class="hero-slide-list">
                ${heroSlides.map((s, i) => `
                  <button type="button" class="hero-slide-chip ${i === state.heroIndex ? 'active' : ''}" data-act="hero-goto" data-val="${i}">
                    ${E(s.division)}
                  </button>`).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>`;
}

function crewPreviewSection() {
  const sampleRates = {
    Direction: 15000, Cinematography: 12000, 'Film Editing': 8000,
    'Sound Design': 6500, Acting: 10000, 'Production Design': 9000,
    Screenwriting: 7500, Photography: 6500
  };
  const choices = Object.keys(sampleRates);
  const selected = state.previewCrafts;
  const estDaily = selected.reduce((sum, c) => sum + (sampleRates[c] || 7000), 0);

  return `
    <section class="section">
      <div class="container">
        <div class="editorial-split">
          <div class="stack reveal">
            <div class="eyebrow">04 / BUILD YOUR CREW</div>
            <h2 style="font-size:clamp(28px,3.6vw,46px);line-height:1.06">
              From script to call sheet in one connected workspace.
            </h2>
            <p style="font-size:16px">
              Select the crafts your story needs, send demo offers to talent or the other demo identity, negotiate fees, and watch committed production budget update live.
            </p>
            <div class="row">
              <button type="button" class="btn btn-primary btn-lg" data-act="go" data-val="Create">
                Launch 6-Step Story Builder ↗
              </button>
              <button type="button" class="btn btn-ghost btn-lg" data-act="go" data-val="Projects">
                Open Production Workspace
              </button>
            </div>
          </div>

          <div class="crew-preview-box reveal">
            <div class="spread">
              <div>
                <div class="eyebrow">INTERACTIVE CREW PLANNER</div>
                <h3 style="margin-top:4px">Toggle crafts to preview shoot-day allocation</h3>
              </div>
              <span class="pill pill-gold">Interactive Preview</span>
            </div>
            <div class="crew-chip-list">
              ${choices.map(c => `
                <button type="button" class="crew-chip ${selected.includes(c) ? 'active' : ''}" data-act="toggle-preview-craft" data-val="${E(c)}">
                  ${selected.includes(c) ? '✓ ' : '+ '}${E(c)}
                </button>`).join('')}
            </div>
            <div class="divider"></div>
            <div class="spread">
              <div>
                <span class="muted" style="font-size:12px">Selected roles</span>
                <div class="stat-num">${selected.length} roles</div>
              </div>
              <div style="text-align:right">
                <span class="muted" style="font-size:12px">Illustrative shoot-day estimate</span>
                <div class="stat-num" style="color:var(--accent)">${money(estDaily)}</div>
              </div>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${Math.min(100, Math.round(selected.length / choices.length * 100))}%"></div>
            </div>
            <div class="row" style="justify-content:space-between">
              <span class="muted" style="font-size:12.5px">All project budgets and invitations persist in SQLite.</span>
              <button type="button" class="btn btn-sm btn-primary" data-act="prefill-create">Use these roles →</button>
            </div>
          </div>
        </div>
      </div>
    </section>`;
}

export function homePage() {
  const actors = people.filter(p => p[1] === 'Acting').slice(0, 4);
  const liveOpps = (state.db.posts || []).filter(p => ['Collaboration', 'Job', 'Casting call'].includes(p.kind)).slice(0, 3);
  const liveProjects = (state.db.projects || []).slice(0, 3);
  const upcomingEvents = (state.db.events || []).slice().sort((a, b) => a.date.localeCompare(b.date)).slice(0, 3);

  return `
    ${heroSection()}

    <!-- Four Primary User Journeys -->
    <section class="section" style="padding-bottom:12px">
      <div class="container">
        <div class="grid-4">
          <button type="button" class="card card-hover stack" style="text-align:left;cursor:pointer" data-act="go" data-val="Story Board">
            <span class="pill pill-accent">01 · OPPORTUNITIES</span>
            <h3>Find Work</h3>
            <p style="font-size:13px">Browse open projects, casting calls, and collaborations.</p>
          </button>
          <button type="button" class="card card-hover stack" style="text-align:left;cursor:pointer" data-act="go" data-val="Explore">
            <span class="pill pill-accent">02 · DISCOVER</span>
            <h3>Hire Talent</h3>
            <p style="font-size:13px">Search craftspeople by division, city, and day rate.</p>
          </button>
          <button type="button" class="card card-hover stack" style="text-align:left;cursor:pointer" data-act="go" data-val="Create">
            <span class="pill pill-gold">03 · CREATE</span>
            <h3>Start a Project</h3>
            <p style="font-size:13px">Launch a production and build your crew in 6 steps.</p>
          </button>
          <button type="button" class="card card-hover stack" style="text-align:left;cursor:pointer" data-act="space" data-val="Cinematography">
            <span class="pill pill-accent">04 · CONNECT</span>
            <h3>Find Your Community</h3>
            <p style="font-size:13px">Join dedicated craft rooms and live discussions.</p>
          </button>
        </div>
      </div>
    </section>

    <!-- 2. Six Creative Worlds -->
    <section class="section">
      <div class="container">
        ${sectionHead(
          '01 / SIX CREATIVE WORLDS',
          'One universe of craft.',
          'Every division connects dedicated communities, sample creative portfolios, and production workflows.',
          btn('Browse all talent <span class="arrow">→</span>', 'go', 'Explore', 'btn btn-ghost')
        )}
        <div class="bento-divisions">
          ${divisions.map((d, i) => divisionCard(d, i)).join('')}
        </div>
      </div>
    </section>

    <!-- 3. Featured Creative Professionals -->
    <section class="section section-alt">
      <div class="container">
        ${sectionHead(
          '02 / CREATIVE PASSPORT',
          'Discover creative minds.',
          'Fictional sample portfolios illustrating Creative DNA, availability, day rates, and direct project invitations.',
          btn('All sample talent <span class="arrow">→</span>', 'go', 'Explore', 'btn btn-ghost')
        )}
        <div class="grid-4">
          ${people.slice(0, 4).map(personCard).join('')}
        </div>
      </div>
    </section>

    <!-- 4. Open Projects & Collaboration Opportunities -->
    <section class="section">
      <div class="container">
        ${sectionHead(
          '03 / STORY BOARD & LIVE PRODUCTIONS',
          'Open projects & collaborations.',
          'Real records from the local workspace alongside sample collaboration threads.',
          btn('Open Story Board <span class="arrow">→</span>', 'go', 'Story Board', 'btn btn-ghost')
        )}
        <div class="grid-3">
          ${liveProjects.map(p => `
            <article class="card card-hover stack reveal">
              <div class="spread">
                <span class="pill pill-accent">${E(p.type)}</span>
                <span class="pill pill-gold">LIVE PROJECT</span>
              </div>
              <div>
                <h3>${E(p.title)}</h3>
                <p style="margin-top:6px;font-size:13.5px">${E(p.description.slice(0, 120))}${p.description.length > 120 ? '…' : ''}</p>
              </div>
              <div class="spread" style="margin-top:auto">
                <div>
                  <div class="muted" style="font-size:11.5px">${E(p.location)}</div>
                  <strong>${money(p.budget)}</strong>
                </div>
                <button type="button" class="btn btn-sm btn-primary" data-act="project" data-val="${E(p.id)}">Open workspace →</button>
              </div>
            </article>`).join('')}
          ${liveOpps.map(post => `
            <article class="card card-hover stack reveal">
              <div class="spread">
                <span class="pill">${E(post.kind)}</span>
                <span class="pill">#${E(post.space)}</span>
              </div>
              <div>
                <h3>${E(post.author)}</h3>
                <p style="margin-top:6px;font-size:13.5px">${E(post.text.slice(0, 130))}${post.text.length > 130 ? '…' : ''}</p>
              </div>
              <div class="row" style="margin-top:auto">
                <button type="button" class="btn btn-sm btn-primary" data-act="space" data-val="${E(post.space)}">View in community</button>
                <button type="button" class="btn btn-sm btn-ghost" data-act="convert" data-val="${E(post.id)}">Turn into project ↗</button>
              </div>
            </article>`).join('')}
        </div>
      </div>
    </section>

    <!-- 5. Interactive Build Your Crew Preview -->
    ${crewPreviewSection()}

    <!-- 6. STORY ROOM Communities -->
    <section class="section section-alt">
      <div class="container">
        <div class="editorial-split">
          <div class="stack reveal">
            <div class="eyebrow">05 / STORY ROOM COMMUNITIES</div>
            <h2 style="font-size:clamp(28px,3.6vw,46px);line-height:1.06">
              Your Craft. Your People. <span class="serif-italic" style="color:var(--accent)">Your Universe.</span>
            </h2>
            <p style="font-size:16px">
              Every single craft — from Cinematography and Screenwriting to Fashion Design and Concert Production — has its own dedicated community channels, discussions, and live polling chat.
            </p>
            <div class="row">
              <button type="button" class="btn btn-primary btn-lg" data-act="space" data-val="Cinematography">
                Enter Communities ↗
              </button>
              <button type="button" class="btn btn-ghost btn-lg" data-act="space" data-val="Direction">
                # Direction
              </button>
              <button type="button" class="btn btn-ghost btn-lg" data-act="space" data-val="Screenwriting">
                # Screenwriting
              </button>
            </div>
          </div>

          <div class="card stack reveal" style="background:var(--panel)">
            <div class="spread">
              <strong>Live Craft Channels</strong>
              <span class="pill pill-accent">${allCrafts.length} craft spaces</span>
            </div>
            ${['Cinematography', 'Direction', 'Screenwriting', 'Podcasting'].map(sp => `
              <button type="button" class="search-row" data-act="space" data-val="${E(sp)}">
                <div>
                  <strong># ${E(sp)}</strong>
                  <div class="muted" style="font-size:12px">Discussions · Live Chat · Opportunities · Showcase</div>
                </div>
                <span class="arrow">→</span>
              </button>`).join('')}
          </div>
        </div>
      </div>
    </section>

    <!-- 7. Face Connect Discovery -->
    <section class="section">
      <div class="container">
        ${sectionHead(
          '06 / FACE CONNECT',
          'Casting & screen talent discovery.',
          'Browse fictional sample actor and model portfolios by language, location, experience, and day rate — without any biometric matching.',
          btn('Open Face Connect <span class="arrow">→</span>', 'go', 'Face Connect', 'btn btn-ghost')
        )}
        <div class="grid-4">
          ${actors.map(castingCard).join('')}
        </div>
      </div>
    </section>

    <!-- 8. Creative Portfolio Showcase -->
    <section class="section section-alt">
      <div class="container">
        ${sectionHead(
          '07 / PORTFOLIO SHOWCASE',
          'Crafted across India.',
          'Illustrative sample frames and campaign studies from across the six STORY ROOM divisions.',
          btn('Explore portfolios <span class="arrow">→</span>', 'go', 'Explore', 'btn btn-ghost')
        )}
        <div class="portfolio-grid">
          ${portfolioShowcase.map(item => `
            <article class="portfolio-card reveal">
              <img src="${E(item.image)}" alt="${E(item.title)}" loading="lazy">
              <div class="portfolio-card-body">
                <span class="pill pill-gold" style="margin-bottom:8px">SAMPLE STUDY</span>
                <h3>${E(item.title)}</h3>
                <p style="font-size:12.5px;color:#d8d5e4">${E(item.craft)}</p>
                <div class="row" style="margin-top:10px">
                  <button type="button" class="btn btn-sm btn-glass" data-act="view-passport" data-val="${E(item.creator)}">
                    ${E(item.creator)} · ${E(item.city)} →
                  </button>
                </div>
              </div>
            </article>`).join('')}
        </div>
      </div>
    </section>

    <!-- 9. Resource Hub -->
    <section class="section">
      <div class="container">
        ${sectionHead(
          '08 / RESOURCE HUB',
          'Cameras, stages & finishing suites.',
          'Browse sample production equipment and studios. Submit local demonstration booking requests connected to SQLite.',
          btn('All resources <span class="arrow">→</span>', 'go', 'Resources', 'btn btn-ghost')
        )}
        <div class="grid-3">
          ${resourceCatalog.slice(0, 3).map(r => `
            <article class="talent-card reveal">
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
                  <span class="muted">Sample daily rate</span>
                  <strong>${money(r.rate)} / day</strong>
                </div>
                <button type="button" class="btn btn-primary btn-sm" data-act="booking" data-val="${E(r.name)}">
                  Request booking
                </button>
              </div>
            </article>`).join('')}
        </div>
      </div>
    </section>

    <!-- 10. How STORY ROOM Works -->
    <section class="section section-alt">
      <div class="container">
        ${sectionHead('09 / HOW IT WORKS', 'From spark to final cut.', 'Three connected workflows designed for creative teams.')}
        <div class="steps-row">
          <article class="step-card reveal">
            <div class="step-num">01</div>
            <h3>Imagine &amp; Connect</h3>
            <p>Join craft-specific communities, exchange visual references, and shortlist talent across 6 divisions.</p>
          </article>
          <article class="step-card reveal">
            <div class="step-num">02</div>
            <h3>Assemble Your Crew</h3>
            <p>Launch a project in 6 guided steps, invite collaborators, negotiate fees, and balance your budget live.</p>
          </article>
          <article class="step-card reveal">
            <div class="step-num">03</div>
            <h3>Schedule &amp; Produce</h3>
            <p>Lock shoot dates on the Creative Calendar, request studio gear, track milestones, and propose credits.</p>
          </article>
        </div>
      </div>
    </section>

    <!-- 11. Creative Calendar Preview -->
    <section class="section">
      <div class="container">
        <div class="card stack reveal" style="padding:28px;background:linear-gradient(125deg,#1b172b,#14141e)">
          <div class="spread">
            <div>
              <div class="eyebrow">10 / CREATIVE CALENDAR</div>
              <h2 style="margin-top:8px">Keep every shoot, audition &amp; deadline on beat.</h2>
            </div>
            <button type="button" class="btn btn-primary" data-act="go" data-val="Calendar">Open full calendar →</button>
          </div>
          <div class="grid-3">
            ${upcomingEvents.length ? upcomingEvents.map(ev => `
              <div class="card" style="background:var(--bg-2)">
                <span class="pill pill-accent">${E(ev.date)}</span>
                <h3 style="margin-top:8px">${E(ev.title)}</h3>
                <p style="font-size:13px">${E(ev.space || 'Personal schedule')}</p>
              </div>`).join('') : `
              <div class="card" style="background:var(--bg-2)">
                <span class="pill pill-gold">READY TO SCHEDULE</span>
                <h3 style="margin-top:8px">No scheduled events yet</h3>
                <p style="font-size:13px">Add shoot days, table reads, or community workshops directly to SQLite.</p>
              </div>`}
          </div>
        </div>
      </div>
    </section>

    <!-- 12. Final Cinematic Call-To-Action -->
    <section class="section section-alt">
      <div class="container" style="text-align:center;max-width:780px">
        <div class="eyebrow">IMAGINE. CREATE. INSPIRE.</div>
        <h2 style="font-size:clamp(32px,4.5vw,58px);line-height:1.05;margin-top:12px">
          Every story deserves the right room.
        </h2>
        <p style="margin:14px auto 0;max-width:560px;font-size:16px">
          Start a short film, open a craft discussion, or explore sample creative minds across India's creative universe.
        </p>
        <div class="row" style="justify-content:center;margin-top:26px">
          <button type="button" class="btn btn-primary btn-lg" data-act="go" data-val="Create">Create Your Story ↗</button>
          <button type="button" class="btn btn-ghost btn-lg" data-act="go" data-val="Explore">Explore Talent</button>
        </div>
      </div>
    </section>`;
}
