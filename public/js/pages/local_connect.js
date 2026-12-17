import {
  divisions, allCrafts, people, languages, talentDetails, resourceCatalog
} from '../../catalog.js?v=3';
import {
  INDIA_STATES_UTS, getCityById, searchIndiaCities, communityNameForCity
} from '../india_locations.js?v=3';
import { MapService, buildGoogleMapsQuery } from '../map_service.js?v=3';
import { state, E, own } from '../state.js?v=3';
import { pageHead, personCard, options, emptyState } from '../ui.js?v=3';

function filterLocalPeople(cityObj, lc) {
  const q = lc.skillQuery.trim().toLowerCase();
  return people.filter(p => {
    const [name, craft, pCity, rate] = p;
    const d = talentDetails[name] || {};
    if (pCity.toLowerCase() !== cityObj.name.toLowerCase()) return false;
    if (lc.division !== 'All') {
      const divObj = divisions.find(x => x[0] === lc.division);
      if (!divObj || !divObj[3].includes(craft)) return false;
    }
    if (lc.craft !== 'All' && craft !== lc.craft) return false;
    if (lc.language !== 'All' && !(d.languages || []).includes(lc.language)) return false;
    if (lc.availability === 'Available now' && !d.availableNow) return false;
    if (lc.experience === '7+ years' && (d.experienceYears || 0) < 7) return false;
    if (lc.maxRate !== 'All' && rate > Number(lc.maxRate)) return false;
    if (q) {
      const hay = [name, craft, ...(d.skills || []), ...(d.languages || []), d.bio || ''].join(' ').toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function localConnectPage() {
  const lc = state.localConnect;
  const cityObj = getCityById(lc.cityId);
  const suggestions = lc.citySearch.trim()
    ? searchIndiaCities(lc.citySearch, lc.stateFilter).slice(0, 8)
    : [];
  const saved = (state.db.savedLocations || []).filter(own);
  const isSaved = saved.some(s => s.cityId === cityObj.id);
  const requests = (state.db.locationRequests || []).filter(own);

  const localPeople = filterLocalPeople(cityObj, lc);
  const localCommunity = communityNameForCity(cityObj.name);
  const localPosts = (state.db.posts || []).filter(p =>
    p.space === cityObj.name || p.space === localCommunity
  );
  const localEvents = (state.db.events || []).filter(e =>
    e.space === cityObj.name || e.space === localCommunity
  );
  const publicFacilities = MapService.getPublicFacilitiesForCity(cityObj.name, resourceCatalog);

  const mapsUrl = MapService.getExternalUrl({
    locality: lc.locality === 'All' ? '' : lc.locality,
    city: cityObj.name,
    state: cityObj.state
  });
  const mapsQueryLabel = buildGoogleMapsQuery({
    locality: lc.locality === 'All' ? '' : lc.locality,
    city: cityObj.name,
    state: cityObj.state
  });

  return `
    <div class="stack">
      ${pageHead(
        'LOCAL CONNECT · INDIA',
        'Find your people. Wherever you create.',
        'Discover creative professionals, communities and opportunities across India.',
        `<div class="row">
          <button type="button" class="btn btn-sm ${lc.view === 'list' ? 'btn-primary' : 'btn-ghost'}" data-act="lc-view" data-val="list">List View</button>
          <button type="button" class="btn btn-sm ${lc.view === 'map' ? 'btn-primary' : 'btn-ghost'}" data-act="lc-view" data-val="map">Map View</button>
          <a class="btn btn-sm btn-gold" href="${E(mapsUrl)}" target="_blank" rel="noopener noreferrer">View on Google Maps ↗</a>
        </div>`
      )}

      <!-- Location Selector Card (India-only: State/UT -> City -> Optional Locality) -->
      <div class="card stack" style="gap:14px">
        <div class="spread">
          <div>
            <span class="pill pill-accent">${E(cityObj.tier)} · ${E(cityObj.state)}</span>
            <h2 style="margin-top:6px">${E(cityObj.name)}${lc.locality !== 'All' ? ` · ${E(lc.locality)}` : ''}</h2>
            <p style="font-size:13px">District: ${E(cityObj.district)} · India · Privacy-safe city-level discovery</p>
          </div>
          <div class="row">
            <button type="button" class="btn btn-sm ${isSaved ? 'btn-active' : 'btn-ghost'}" data-act="lc-save-city" data-val="${E(cityObj.id)}">
              ${isSaved ? '★ Saved location' : '☆ Save location'}
            </button>
            <button type="button" class="btn btn-sm btn-ghost" data-act="lc-open-request">Request New City</button>
            <button type="button" class="btn btn-sm btn-primary" data-act="space" data-val="${E(localCommunity)}">
              Open ${E(localCommunity)} ↗
            </button>
          </div>
        </div>

        <div class="grid-3">
          <label class="field">State or Union Territory (28 + 8)
            <select id="lc-state" aria-label="State or Union Territory">
              ${options(['All', ...INDIA_STATES_UTS], lc.stateFilter)}
            </select>
          </label>
          <label class="field">Search any Indian city or town
            <input id="lc-city-search" type="search" placeholder="Type city, district, or alias (e.g. Vizag, Aurangabad)..." value="${E(lc.citySearch)}" aria-label="Search Indian city">
          </label>
          <label class="field">Locality (optional)
            <select id="lc-locality" aria-label="Locality">
              ${options(['All', ...(cityObj.localities || [])], lc.locality)}
            </select>
          </label>
        </div>

        ${lc.citySearch.trim() ? `
          <div class="card" style="background:var(--bg-2);padding:12px">
            <div class="eyebrow" style="margin-bottom:8px">MATCHING CITIES IN INDIA (${suggestions.length})</div>
            ${suggestions.length ? `
              <div class="row">
                ${suggestions.map(c => `
                  <button type="button" class="btn btn-sm ${c.id === cityObj.id ? 'btn-primary' : 'btn-ghost'}" data-act="lc-select-city" data-val="${E(c.id)}">
                    ${E(c.name)} · ${E(c.district)}, ${E(c.state)}
                  </button>`).join('')}
              </div>` : `
              <div class="spread">
                <span class="muted" style="font-size:13px">No validated city matched "${E(lc.citySearch)}".</span>
                <button type="button" class="btn btn-sm btn-gold" data-act="lc-open-request">Request "${E(lc.citySearch)}" →</button>
              </div>`}
          </div>` : ''}

        ${saved.length ? `
          <div class="row">
            <span class="muted" style="font-size:12px">Saved locations:</span>
            ${saved.map(s => `
              <button type="button" class="btn btn-sm ${s.cityId === cityObj.id ? 'btn-active' : 'btn-ghost'}" data-act="lc-select-city" data-val="${E(s.cityId)}">
                ${E(s.label)}
              </button>`).join('')}
          </div>` : ''}
      </div>

      ${lc.view === 'map' ? `
        <div class="grid-2">
          <div class="card stack">
            <div class="eyebrow">GOOGLE MAPS · MVP INTEGRATION</div>
            <h3>${E(mapsQueryLabel)}</h3>
            <p style="font-size:13.5px">
              Opens the selected city/locality directly in official Google Maps without requiring GPS tracking or exposing personal addresses.
            </p>
            <div class="row">
              <a class="btn btn-primary" href="${E(mapsUrl)}" target="_blank" rel="noopener noreferrer">View on Google Maps ↗</a>
              <button type="button" class="btn btn-ghost" data-act="lc-view" data-val="list">Switch to List View</button>
            </div>
            <div class="pill" style="width:fit-content">Advanced Maps JS API: ${MapService.isAdvancedEnabled() ? 'Enabled' : 'Disabled (MVP Mode)'}</div>
          </div>

          <div class="card stack">
            <div class="eyebrow">PUBLIC FACILITIES &amp; STUDIOS (${publicFacilities.length})</div>
            ${publicFacilities.length ? publicFacilities.map(r => `
              <div class="spread card" style="background:var(--bg-2);padding:12px">
                <div>
                  <strong>${E(r.name)}</strong>
                  <div class="muted" style="font-size:12px">${E(r.category)} · ${E(r.city)}</div>
                </div>
                <button type="button" class="btn btn-sm btn-primary" data-act="booking" data-val="${E(r.name)}">Request</button>
              </div>`).join('') : '<p style="font-size:13px">No public studio listings indexed for this city yet. Creator discovery remains active in List View.</p>'}
          </div>
        </div>
      ` : `
        <!-- List View Filters -->
        <div class="filter-bar" style="grid-template-columns:2fr repeat(4,minmax(110px,1fr))">
          <input id="lc-skill-search" type="search" placeholder="Filter skills, craft or name in ${E(cityObj.name)}..." value="${E(lc.skillQuery)}" aria-label="Filter local professionals">
          <select id="lc-division" aria-label="Creative division">${options(['All', ...divisions.map(d => d[0])], lc.division)}</select>
          <select id="lc-craft" aria-label="Craft">${options(['All', ...allCrafts], lc.craft)}</select>
          <select id="lc-language" aria-label="Language">${options(['All', ...languages], lc.language)}</select>
          <select id="lc-rate" aria-label="Max daily rate">
            <option value="All" ${lc.maxRate === 'All' ? 'selected' : ''}>Any rate</option>
            <option value="7500" ${lc.maxRate === '7500' ? 'selected' : ''}>Up to ₹7,500/day</option>
            <option value="10000" ${lc.maxRate === '10000' ? 'selected' : ''}>Up to ₹10,000/day</option>
            <option value="15000" ${lc.maxRate === '15000' ? 'selected' : ''}>Up to ₹15,000/day</option>
          </select>
        </div>

        <div class="spread">
          <div class="row">
            <button type="button" class="btn btn-sm ${lc.availability === 'Available now' ? 'btn-active' : 'btn-ghost'}" data-act="lc-toggle-avail">Available soon</button>
            <button type="button" class="btn btn-sm ${lc.experience === '7+ years' ? 'btn-active' : 'btn-ghost'}" data-act="lc-toggle-exp">7+ years experience</button>
          </div>
          <span class="muted" style="font-size:13px">${localPeople.length} discoverable sample professionals in ${E(cityObj.name)}</span>
        </div>

        ${localPeople.length
          ? `<div class="grid-4">${localPeople.map(personCard).join('')}</div>`
          : emptyState(`No sample professionals listed in ${cityObj.name} yet`, 'Try another city or open the local community to post a collaboration call.')}
      `}

      <!-- Local Community, Opportunities & Events Snapshot -->
      <div class="grid-3">
        <div class="card stack">
          <div class="eyebrow">LOCAL COMMUNITY</div>
          <h3>${E(localCommunity)}</h3>
          <p style="font-size:13px">${localPosts.length} discussions · Join to post, chat, and collaborate locally.</p>
          <button type="button" class="btn btn-sm btn-primary" data-act="space" data-val="${E(localCommunity)}">Enter ${E(localCommunity)} →</button>
        </div>
        <div class="card stack">
          <div class="eyebrow">LOCAL EVENTS (${localEvents.length})</div>
          ${localEvents.length ? localEvents.slice(0, 2).map(ev => `<div><strong>${E(ev.title)}</strong><div class="muted" style="font-size:12px">${E(ev.date)}</div></div>`).join('') : '<p style="font-size:13px">No local events scheduled yet.</p>'}
          <button type="button" class="btn btn-sm btn-ghost" data-act="go" data-val="Calendar">Open Calendar →</button>
        </div>
        <div class="card stack">
          <div class="eyebrow">CITY REQUESTS (${requests.length})</div>
          ${requests.length ? requests.slice(-2).map(r => `<div><strong>${E(r.cityName)}</strong> <span class="pill pill-gold">${E(r.status)}</span><div class="muted" style="font-size:12px">${E(r.state)}</div></div>`).join('') : '<p style="font-size:13px">Missing a town or city? Submit it for admin validation.</p>'}
        </div>
      </div>
    </div>`;
}
