// Centralized India-Only Location Catalog (28 States + 8 Union Territories)
// Validated Tier 1, Tier 2, Tier 3 cities, towns, and disambiguated identically-named locations.

export const INDIA_STATES_UTS = [
  // 28 States
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  // 8 Union Territories
  'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry'
];

export const INDIA_CITIES = [
  { id: 'in-tg-hyderabad', name: 'Hyderabad', state: 'Telangana', district: 'Hyderabad', tier: 'Tier 1', aliases: ['hyd', 'cyberabad', 'secunderabad'], localities: ['Banjara Hills', 'Jubilee Hills', 'Madhapur', 'Film Nagar', 'Gachibowli', 'Secunderabad'] },
  { id: 'in-tg-warangal', name: 'Warangal', state: 'Telangana', district: 'Warangal', tier: 'Tier 2', aliases: ['hanamkonda'], localities: ['Hanamkonda', 'Kazipet', 'Subedari'] },
  { id: 'in-ap-vijayawada', name: 'Vijayawada', state: 'Andhra Pradesh', district: 'NTR', tier: 'Tier 2', aliases: ['bezawada'], localities: ['Benz Circle', 'MG Road', 'Patamata', 'Poranki'] },
  { id: 'in-ap-tirupati', name: 'Tirupati', state: 'Andhra Pradesh', district: 'Tirupati', tier: 'Tier 2', aliases: ['tirumala'], localities: ['Tiruchanoor', 'Alipiri', 'RS Gardens'] },
  { id: 'in-ap-visakhapatnam', name: 'Visakhapatnam', state: 'Andhra Pradesh', district: 'Visakhapatnam', tier: 'Tier 2', aliases: ['vizag', 'waltair'], localities: ['MVP Colony', 'Beach Road', 'Madhurawada', 'Rushikonda'] },
  { id: 'in-ap-guntur', name: 'Guntur', state: 'Andhra Pradesh', district: 'Guntur', tier: 'Tier 2', aliases: [], localities: ['Brodipet', 'Arundelpet', 'Lakshmipuram'] },
  { id: 'in-ap-rajahmundry', name: 'Rajahmundry', state: 'Andhra Pradesh', district: 'East Godavari', tier: 'Tier 3', aliases: ['rajamahendravaram'], localities: ['Danavaipeta', 'Morampudi'] },
  { id: 'in-mh-mumbai', name: 'Mumbai', state: 'Maharashtra', district: 'Mumbai Suburban', tier: 'Tier 1', aliases: ['bombay'], localities: ['Andheri West', 'Bandra West', 'Juhu', 'Goregaon Film City', 'Lower Parel', 'Colaba'] },
  { id: 'in-mh-pune', name: 'Pune', state: 'Maharashtra', district: 'Pune', tier: 'Tier 1', aliases: ['poona'], localities: ['Koregaon Park', 'Kothrud', 'Baner', 'Shivajinagar', 'Viman Nagar'] },
  { id: 'in-mh-nagpur', name: 'Nagpur', state: 'Maharashtra', district: 'Nagpur', tier: 'Tier 2', aliases: [], localities: ['Dharampeth', 'Civil Lines', 'Sitabuldi'] },
  { id: 'in-mh-aurangabad', name: 'Aurangabad', state: 'Maharashtra', district: 'Chhatrapati Sambhajinagar', tier: 'Tier 2', aliases: ['chhatrapati sambhajinagar', 'sambhajinagar'], localities: ['CIDCO', 'Jalna Road', 'Osmanpura'] },
  { id: 'in-br-aurangabad', name: 'Aurangabad', state: 'Bihar', district: 'Aurangabad', tier: 'Tier 3', aliases: [], localities: ['Ramesh Chowk', 'Club Road'] },
  { id: 'in-ka-bengaluru', name: 'Bengaluru', state: 'Karnataka', district: 'Bengaluru Urban', tier: 'Tier 1', aliases: ['bangalore', 'blr'], localities: ['Indiranagar', 'Koramangala', 'Jayanagar', 'Malleshwaram', 'HSR Layout'] },
  { id: 'in-ka-mysuru', name: 'Mysuru', state: 'Karnataka', district: 'Mysuru', tier: 'Tier 2', aliases: ['mysore'], localities: ['Gokulam', 'Vijayanagar', 'Saraswathipuram'] },
  { id: 'in-ka-mangaluru', name: 'Mangaluru', state: 'Karnataka', district: 'Dakshina Kannada', tier: 'Tier 2', aliases: ['mangalore'], localities: ['Hampankatta', 'Kadri', 'Bejai'] },
  { id: 'in-tn-chennai', name: 'Chennai', state: 'Tamil Nadu', district: 'Chennai', tier: 'Tier 1', aliases: ['madras'], localities: ['Kodambakkam', 'T. Nagar', 'Adyar', 'Alwarpet', 'Anna Nagar', 'ECR'] },
  { id: 'in-tn-coimbatore', name: 'Coimbatore', state: 'Tamil Nadu', district: 'Coimbatore', tier: 'Tier 2', aliases: ['kovai'], localities: ['RS Puram', 'Race Course', 'Peelamedu'] },
  { id: 'in-tn-madurai', name: 'Madurai', state: 'Tamil Nadu', district: 'Madurai', tier: 'Tier 2', aliases: [], localities: ['KK Nagar', 'Anna Nagar', 'Tallakulam'] },
  { id: 'in-kl-kochi', name: 'Kochi', state: 'Kerala', district: 'Ernakulam', tier: 'Tier 2', aliases: ['cochin', 'ernakulam'], localities: ['Fort Kochi', 'Kakkanad', 'Edappally', 'Panampilly Nagar'] },
  { id: 'in-kl-trivandrum', name: 'Thiruvananthapuram', state: 'Kerala', district: 'Thiruvananthapuram', tier: 'Tier 2', aliases: ['trivandrum'], localities: ['Kowdiar', 'Vazhuthacaud', 'Technopark'] },
  { id: 'in-dl-delhi', name: 'Delhi', state: 'Delhi', district: 'New Delhi', tier: 'Tier 1', aliases: ['new delhi', 'ncr'], localities: ['Hauz Khas', 'Connaught Place', 'Saket', 'Shahpur Jat', 'Dwarka'] },
  { id: 'in-hr-gurugram', name: 'Gurugram', state: 'Haryana', district: 'Gurugram', tier: 'Tier 1', aliases: ['gurgaon'], localities: ['Cyber City', 'DLF Phase 4', 'Sohna Road'] },
  { id: 'in-up-noida', name: 'Noida', state: 'Uttar Pradesh', district: 'Gautam Buddha Nagar', tier: 'Tier 2', aliases: ['film city noida'], localities: ['Sector 16A Film City', 'Sector 18', 'Sector 62'] },
  { id: 'in-up-lucknow', name: 'Lucknow', state: 'Uttar Pradesh', district: 'Lucknow', tier: 'Tier 2', aliases: [], localities: ['Gomti Nagar', 'Hazratganj', 'Aliganj'] },
  { id: 'in-up-varanasi', name: 'Varanasi', state: 'Uttar Pradesh', district: 'Varanasi', tier: 'Tier 2', aliases: ['banaras', 'benares', 'kashi'], localities: ['Assi Ghat', 'Lanka', 'Sigra'] },
  { id: 'in-up-prayagraj', name: 'Prayagraj', state: 'Uttar Pradesh', district: 'Prayagraj', tier: 'Tier 2', aliases: ['allahabad'], localities: ['Civil Lines', 'Katra'] },
  { id: 'in-up-hamirpur', name: 'Hamirpur', state: 'Uttar Pradesh', district: 'Hamirpur', tier: 'Tier 3', aliases: [], localities: ['Rath Road'] },
  { id: 'in-hp-hamirpur', name: 'Hamirpur', state: 'Himachal Pradesh', district: 'Hamirpur', tier: 'Tier 3', aliases: [], localities: ['Gandhi Chowk'] },
  { id: 'in-hp-shimla', name: 'Shimla', state: 'Himachal Pradesh', district: 'Shimla', tier: 'Tier 3', aliases: ['simla'], localities: ['Mall Road', 'Sanjauli'] },
  { id: 'in-wb-kolkata', name: 'Kolkata', state: 'West Bengal', district: 'Kolkata', tier: 'Tier 1', aliases: ['calcutta'], localities: ['Tollygunge', 'Salt Lake', 'Park Street', 'Ballygunge'] },
  { id: 'in-rj-jaipur', name: 'Jaipur', state: 'Rajasthan', district: 'Jaipur', tier: 'Tier 2', aliases: ['pink city'], localities: ['C-Scheme', 'Malviya Nagar', 'Vaishali Nagar'] },
  { id: 'in-rj-udaipur', name: 'Udaipur', state: 'Rajasthan', district: 'Udaipur', tier: 'Tier 2', aliases: [], localities: ['Fateh Sagar', 'Hiran Magri'] },
  { id: 'in-rj-jodhpur', name: 'Jodhpur', state: 'Rajasthan', district: 'Jodhpur', tier: 'Tier 2', aliases: [], localities: ['Sardarpura', 'Ratanada'] },
  { id: 'in-gj-ahmedabad', name: 'Ahmedabad', state: 'Gujarat', district: 'Ahmedabad', tier: 'Tier 1', aliases: ['amdavad'], localities: ['SG Highway', 'Navrangpura', 'Prahlad Nagar'] },
  { id: 'in-gj-surat', name: 'Surat', state: 'Gujarat', district: 'Surat', tier: 'Tier 2', aliases: [], localities: ['Vesu', 'Adajan'] },
  { id: 'in-mp-indore', name: 'Indore', state: 'Madhya Pradesh', district: 'Indore', tier: 'Tier 2', aliases: [], localities: ['Vijay Nagar', 'Palasia'] },
  { id: 'in-mp-bhopal', name: 'Bhopal', state: 'Madhya Pradesh', district: 'Bhopal', tier: 'Tier 2', aliases: [], localities: ['Arera Colony', 'MP Nagar'] },
  { id: 'in-cg-raipur', name: 'Raipur', state: 'Chhattisgarh', district: 'Raipur', tier: 'Tier 2', aliases: [], localities: ['Civil Lines', 'Shankar Nagar'] },
  { id: 'in-cg-bilaspur', name: 'Bilaspur', state: 'Chhattisgarh', district: 'Bilaspur', tier: 'Tier 3', aliases: [], localities: ['Vyapar Vihar'] },
  { id: 'in-hp-bilaspur', name: 'Bilaspur', state: 'Himachal Pradesh', district: 'Bilaspur', tier: 'Tier 3', aliases: [], localities: ['Main Market'] },
  { id: 'in-ga-panaji', name: 'Panaji', state: 'Goa', district: 'North Goa', tier: 'Tier 3', aliases: ['panjim', 'goa'], localities: ['Fontainhas', 'Miramar', 'Dona Paula'] },
  { id: 'in-or-bhubaneswar', name: 'Bhubaneswar', state: 'Odisha', district: 'Khordha', tier: 'Tier 2', aliases: [], localities: ['Saheed Nagar', 'Patia'] },
  { id: 'in-jh-ranchi', name: 'Ranchi', state: 'Jharkhand', district: 'Ranchi', tier: 'Tier 2', aliases: [], localities: ['Lalpur', 'Doranda'] },
  { id: 'in-br-patna', name: 'Patna', state: 'Bihar', district: 'Patna', tier: 'Tier 2', aliases: [], localities: ['Boring Road', 'Kankarbagh'] },
  { id: 'in-as-guwahati', name: 'Guwahati', state: 'Assam', district: 'Kamrup Metropolitan', tier: 'Tier 2', aliases: [], localities: ['Zoo Road', 'GS Road', 'Dispur'] },
  { id: 'in-ml-shillong', name: 'Shillong', state: 'Meghalaya', district: 'East Khasi Hills', tier: 'Tier 3', aliases: [], localities: ['Police Bazar', 'Laitumkhrah'] },
  { id: 'in-sk-gangtok', name: 'Gangtok', state: 'Sikkim', district: 'Gangtok', tier: 'Tier 3', aliases: [], localities: ['MG Marg'] },
  { id: 'in-mn-imphal', name: 'Imphal', state: 'Manipur', district: 'Imphal West', tier: 'Tier 3', aliases: [], localities: ['Thangal Bazar'] },
  { id: 'in-mz-aizawl', name: 'Aizawl', state: 'Mizoram', district: 'Aizawl', tier: 'Tier 3', aliases: [], localities: ['Dawrpui'] },
  { id: 'in-nl-kohima', name: 'Kohima', state: 'Nagaland', district: 'Kohima', tier: 'Tier 3', aliases: [], localities: ['PR Hill'] },
  { id: 'in-tr-agartala', name: 'Agartala', state: 'Tripura', district: 'West Tripura', tier: 'Tier 3', aliases: [], localities: ['Ujjayanta'] },
  { id: 'in-ar-itanagar', name: 'Itanagar', state: 'Arunachal Pradesh', district: 'Papum Pare', tier: 'Tier 3', aliases: [], localities: ['Naharlagun'] },
  { id: 'in-uk-dehradun', name: 'Dehradun', state: 'Uttarakhand', district: 'Dehradun', tier: 'Tier 2', aliases: [], localities: ['Rajpur Road', 'Jakhan'] },
  { id: 'in-pb-amritsar', name: 'Amritsar', state: 'Punjab', district: 'Amritsar', tier: 'Tier 2', aliases: [], localities: ['Ranjit Avenue', 'Lawrence Road'] },
  { id: 'in-ch-chandigarh', name: 'Chandigarh', state: 'Chandigarh', district: 'Chandigarh', tier: 'Tier 2', aliases: ['tricity'], localities: ['Sector 17', 'Sector 35', 'Elante'] },
  { id: 'in-jk-srinagar', name: 'Srinagar', state: 'Jammu and Kashmir', district: 'Srinagar', tier: 'Tier 2', aliases: [], localities: ['Lal Chowk', 'Dal Lake'] },
  { id: 'in-la-leh', name: 'Leh', state: 'Ladakh', district: 'Leh', tier: 'Tier 3', aliases: [], localities: ['Main Bazaar'] },
  { id: 'in-py-puducherry', name: 'Puducherry', state: 'Puducherry', district: 'Puducherry', tier: 'Tier 3', aliases: ['pondicherry', 'pondy'], localities: ['White Town', 'Auroville'] },
  { id: 'in-an-portblair', name: 'Port Blair', state: 'Andaman and Nicobar Islands', district: 'South Andaman', tier: 'Tier 3', aliases: ['sri vijaya puram'], localities: ['Aberdeen Bazaar'] },
  { id: 'in-dd-daman', name: 'Daman', state: 'Dadra and Nagar Haveli and Daman and Diu', district: 'Daman', tier: 'Tier 3', aliases: [], localities: ['Nani Daman'] },
  { id: 'in-ld-kavaratti', name: 'Kavaratti', state: 'Lakshadweep', district: 'Lakshadweep', tier: 'Tier 3', aliases: [], localities: ['Kavaratti Island'] }
];

export function getCityById(id) {
  return INDIA_CITIES.find(c => c.id === id) || INDIA_CITIES[0];
}

export function getCityByName(name) {
  const q = String(name || '').trim().toLowerCase();
  return INDIA_CITIES.find(c => c.name.toLowerCase() === q || c.aliases.includes(q)) || null;
}

export function searchIndiaCities(query, stateFilter = 'All') {
  const q = String(query || '').trim().toLowerCase();
  return INDIA_CITIES.filter(c => {
    if (stateFilter !== 'All' && c.state !== stateFilter) return false;
    if (!q) return true;
    return c.name.toLowerCase().includes(q)
      || c.state.toLowerCase().includes(q)
      || c.district.toLowerCase().includes(q)
      || c.aliases.some(a => a.includes(q));
  });
}

export function communityNameForCity(cityName) {
  return `${cityName} Creators`;
}
