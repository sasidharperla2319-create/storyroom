// Reusable Map Service Abstraction for STORY ROOM Local Connect
// MVP uses official Google Maps Search URLs without requiring a paid API key.
// Future Google Maps JavaScript API integration can plug in behind FEATURES.advancedMaps.

import { FEATURES } from './features.js?v=3';

export function buildGoogleMapsQuery({ locality = '', city = '', state = '' }) {
  return [locality, city, state, 'India']
    .map(x => String(x || '').trim())
    .filter(Boolean)
    .join(', ');
}

export function googleMapsSearchUrl({ locality = '', city = '', state = '' }) {
  const query = buildGoogleMapsQuery({ locality, city, state });
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export const MapService = {
  isAdvancedEnabled() {
    return !!FEATURES.advancedMaps?.enabled;
  },
  getExternalUrl(location) {
    return googleMapsSearchUrl(location);
  },
  getPublicFacilitiesForCity(cityName, resourceCatalog = []) {
    return resourceCatalog.filter(r =>
      String(r.city || '').toLowerCase().includes(String(cityName || '').toLowerCase())
    );
  }
};
