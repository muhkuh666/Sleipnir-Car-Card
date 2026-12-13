/*! Sleipnir Car Card | MIT © muhkuh666 | https://github.com/muhkuh666/sleipnir-car-card */
const PG_VERSION = '1.5.0';

/* Farbschemata der Kartenfamilie: auto = HA-Theme, sonst fest nur für diese Karte */
const PG_FAMILY = {
  gold: ["radial-gradient(120% 70% at 50% 0%,#3a2410 0%,#1d140c 45%,#120d09 100%)", "#1d140c", "#fff4dc", "rgba(255,236,200,.62)", "rgba(255,200,120,.14)", "#2a1d12", "rgba(255,185,56,.18)", true, "--primary-color:#ffb938;--accent-color:#ff7a2f;"],
  aurora: ["radial-gradient(120% 70% at 50% 0%,#0d3433 0%,#0a1a22 50%,#070d14 100%)", "#0a1a22", "#e6fff8", "rgba(200,255,240,.6)", "rgba(120,255,220,.13)", "#10262b", "rgba(62,230,176,.2)", true, "--primary-color:#3ee6b0;--accent-color:#3a8dff;"],
  ember: ["radial-gradient(120% 70% at 50% 0%,#40120b 0%,#1e0b08 48%,#100706 100%)", "#1e0b08", "#ffece4", "rgba(255,220,205,.6)", "rgba(255,120,90,.14)", "#2c120d", "rgba(255,90,54,.2)", true, "--primary-color:#ff5a36;--accent-color:#c2183a;"],
  inferno: ["radial-gradient(120% 70% at 50% 0%,#3d0a18 0%,#1a040b 48%,#100206 100%)", "#1a040b", "#ffe8ee", "rgba(255,210,222,.6)", "rgba(255,90,120,.14)", "#2a0812", "rgba(255,45,85,.2)", true, "--primary-color:#ff2d55;--accent-color:#ff9f0a;"],
  muspel: ["radial-gradient(120% 70% at 50% 0%,#33220a 0%,#170f05 48%,#0b0702 100%)", "#170f05", "#fff4dc", "rgba(255,236,200,.6)", "rgba(255,180,60,.14)", "#261a0b", "rgba(255,122,0,.2)", true, "--primary-color:#ff7a00;--accent-color:#ffd60a;"],
  frost: ["linear-gradient(180deg,#ffffff 0%,#eef5fb 55%,#e3edf6 100%)", "#f4f8fc", "#1b2a38", "rgba(27,42,56,.62)", "rgba(30,80,140,.12)", "#e6eef6", "rgba(47,155,255,.2)", false, "--primary-color:#2f9bff;--accent-color:#6a5cff;"],
  glacier: ["radial-gradient(120% 70% at 50% 0%,#0c2d47 0%,#06192a 48%,#020a12 100%)", "#06192a", "#e6f6ff", "rgba(200,235,255,.6)", "rgba(80,190,255,.14)", "#0c2438", "rgba(79,195,247,.2)", true, "--primary-color:#4fc3f7;--accent-color:#b3e5fc;"],
  midnight: ["#15171c", "#15171c", "#e8eaf0", "rgba(232,234,240,.55)", "rgba(255,255,255,.08)", "#1f2229", "rgba(255,255,255,.06)", true, "--primary-color:#f5c542;--accent-color:#e0a92a;"],
  dark: ["#1c2026", "#1c2026", "#e6e8eb", "#9aa3ad", "rgba(255,255,255,.12)", "#262b33", "rgba(255,255,255,.06)", true, ""],
  light: ["#ffffff", "#ffffff", "#1d2229", "#6b7480", "rgba(0,0,0,.1)", "#eef0f3", "rgba(0,0,0,.08)", false, ""],
};
const PG_THEME_OPTS = [
  ["auto", "Automatisch (HA-Theme)", "Automatic (HA theme)"],
  ["light", "Hell", "Light"],
  ["dark", "Dunkel", "Dark"],
  ["gold", "Gold", "Gold"],
  ["aurora", "Nordlicht", "Aurora"],
  ["ember", "Glut", "Ember"],
  ["inferno", "Inferno", "Inferno"],
  ["muspel", "Muspelheim", "Muspelheim"],
  ["frost", "Frost (hell)", "Frost (light)"],
  ["glacier", "Frost (blau)", "Frost (blue)"],
  ["midnight", "Midnight (schlicht)", "Midnight (minimal)"]
];
function pgThemeOpts(de) {
  return PG_THEME_OPTS.map(([value, d, e]) => ({ value, label: de ? d : e }));
}
function pgThemeCss(t) {
  const p = PG_FAMILY[t];
  if (!p) return "";
  const [bg, card, fg, mut, line, sec, border, dark, acc] = p;
  return `:host{--primary-text-color:${fg};--secondary-text-color:${mut};--card-background-color:${card};--ha-card-background:${card};--divider-color:${line};--secondary-background-color:${sec};${acc}color-scheme:${dark ? "dark" : "light"}}
      ha-card{background:${bg} !important;color:${fg};border:1px solid ${border}}`;
}


/* ------------------------------------------------------------------ i18n */
const PG_T = {
  de: {
    overview: 'Übersicht', doors: 'Türen & Fenster', service: 'Service', trips: 'Fahrten', details: 'Alle Werte',
    locked: 'Verriegelt', unlocked: 'Entriegelt', moving: 'Fährt', parked: 'Geparkt', all_closed: 'Alles zu', n_open: '{n} offen',
    fuel: 'Tank', range: 'Reichweite', adblue: 'AdBlue', oil: 'Ölstand', outside: 'Außen', mileage: 'Kilometerstand',
    position: 'Position', park_time: 'Geparkt seit', last_update: 'Letztes Update', last_seen: 'Zuletzt verbunden',
    flash: 'Lichthupe', refresh: 'Aktualisieren', lock: 'Verriegeln', unlock: 'Entriegeln', locate: 'Standort',
    inspection: 'Inspektion', oil_change: 'Ölwechsel', left_km: 'noch {v} km', left_days: 'noch {v} Tage', due: 'Fällig',
    today: 'Heute', month: 'Monat', year: 'Jahr', per_day: 'Ø pro Tag (Jahr)', parking_brake: 'Feststellbremse', parking_lights: 'Standlicht',
    door_fl: 'Tür vorne links', door_fr: 'Tür vorne rechts', door_rl: 'Tür hinten links', door_rr: 'Tür hinten rechts',
    window_fl: 'Fenster vorne links', window_fr: 'Fenster vorne rechts', window_rl: 'Fenster hinten links', window_rr: 'Fenster hinten rechts',
    lock_fl: 'Schloss vorne links', lock_fr: 'Schloss vorne rechts', lock_rl: 'Schloss hinten links', lock_rr: 'Schloss hinten rechts',
    hood: 'Motorhaube', trunk: 'Heckklappe', hood_lock: 'Motorhaubenschloss', trunk_lock: 'Heckklappenschloss',
    open: 'Offen', closed: 'Geschlossen', ok: 'OK', check: 'Prüfen', on: 'Ein', off: 'Aus',
    a_open: '{x} offen', a_unlocked: 'Fahrzeug ist entriegelt', a_fuel: 'Tank fast leer ({v})', a_adblue: 'AdBlue bald nachfüllen ({v})',
    a_oil: 'Ölstand prüfen', a_insp: 'Inspektion bald fällig', a_oilc: 'Ölwechsel bald fällig', a_brake: 'Feststellbremse gelöst',
    no_device: 'Bitte im Karten-Editor dein Fahrzeug (Gerät) auswählen.', confirm: '{a} wirklich ausführen?',
    view3d: '3D', viewphoto: 'Foto', drag: 'Ziehen zum Drehen', home: 'Zuhause', away: 'Unterwegs', service_state: 'Service-Status',
    map_key: 'Kostenlosen CARTO-API-Key im Karten-Editor eintragen (carto.com/basemaps/apikey)', consumption: 'Verbrauch', location: 'Standort', cons_avg: 'Ø Verbrauch', cost_30: 'Kosten 30 Tage', cost_100: 'Kosten / 100 km', cheapest: 'Günstigster {f}',
    refuels: 'Tankstopps', refuel_none: 'Keine Tankstopps im Zeitraum erkannt', liters: 'Liter', km_per_day: 'Kilometer pro Tag', avg: 'Ø', total: 'Summe',
    no_hist: 'Noch keine Verlaufsdaten – der Recorder braucht ein paar Tage.', loading: 'Lade Verlaufsdaten …', distance_home: 'Entfernung nach Hause', since: 'Seit',
    open_map: 'In Karte öffnen', bat_trend: '12-V-Batterie – Verlauf', per_week: 'pro Woche', a_frost: 'Frost ({v}) – Scheiben kratzen, ein paar Minuten früher los',
    a_rain: 'Regen erwartet ({v}) – Fenster sind offen!', a_night: 'Nachts seit {v} Min. entriegelt', a_bat_trend: 'Batterie baut ab ({v} pro Woche)', period: '{d} Tage', est: 'geschätzt', price_now: 'zum aktuellen Preis', closed_st: 'geschlossen',
    levels: 'Füllstände', fuel_l: 'Kraftstoff', battery: 'Batterie 12 V', coolant: 'Kühlmittel', washer: 'Wischwasser', brake_fluid: 'Bremsflüssigkeit', tyres: 'Reifendruck', a_bat: 'Batterie schwach ({v})',
    freshness: 'Daten', windows: 'Fenster', doors_h: 'Türen', locks: 'Schlösser', other: 'Weitere', temp: 'Außentemperatur',
  },
  en: {
    overview: 'Overview', doors: 'Doors & windows', service: 'Service', trips: 'Trips', details: 'All values',
    locked: 'Locked', unlocked: 'Unlocked', moving: 'Driving', parked: 'Parked', all_closed: 'All closed', n_open: '{n} open',
    fuel: 'Fuel', range: 'Range', adblue: 'AdBlue', oil: 'Oil level', outside: 'Outside', mileage: 'Mileage',
    position: 'Position', park_time: 'Parked since', last_update: 'Last update', last_seen: 'Last seen',
    flash: 'Flash lights', refresh: 'Refresh', lock: 'Lock', unlock: 'Unlock', locate: 'Location',
    inspection: 'Inspection', oil_change: 'Oil change', left_km: '{v} km left', left_days: '{v} days left', due: 'Due',
    today: 'Today', month: 'Month', year: 'Year', per_day: 'Ø per day (year)', parking_brake: 'Parking brake', parking_lights: 'Parking lights',
    door_fl: 'Front left door', door_fr: 'Front right door', door_rl: 'Rear left door', door_rr: 'Rear right door',
    window_fl: 'Front left window', window_fr: 'Front right window', window_rl: 'Rear left window', window_rr: 'Rear right window',
    lock_fl: 'Front left lock', lock_fr: 'Front right lock', lock_rl: 'Rear left lock', lock_rr: 'Rear right lock',
    hood: 'Hood', trunk: 'Trunk', hood_lock: 'Hood lock', trunk_lock: 'Trunk lock',
    open: 'Open', closed: 'Closed', ok: 'OK', check: 'Check', on: 'On', off: 'Off',
    a_open: '{x} open', a_unlocked: 'Vehicle is unlocked', a_fuel: 'Fuel low ({v})', a_adblue: 'Refill AdBlue soon ({v})',
    a_oil: 'Check oil level', a_insp: 'Inspection due soon', a_oilc: 'Oil change due soon', a_brake: 'Parking brake released',
    no_device: 'Please select your vehicle (device) in the card editor.', confirm: 'Really {a}?',
    view3d: '3D', viewphoto: 'Photo', drag: 'Drag to rotate', home: 'Home', away: 'Away', service_state: 'Service status',
    map_key: 'Enter a free CARTO API key in the card editor (carto.com/basemaps/apikey)', consumption: 'Consumption', location: 'Location', cons_avg: 'Ø consumption', cost_30: 'Cost 30 days', cost_100: 'Cost / 100 km', cheapest: 'Cheapest {f}',
    refuels: 'Refuels', refuel_none: 'No refuels detected in this period', liters: 'litres', km_per_day: 'Kilometres per day', avg: 'Ø', total: 'Total',
    no_hist: 'No history yet – the recorder needs a few days.', loading: 'Loading history …', distance_home: 'Distance to home', since: 'Since',
    open_map: 'Open map', bat_trend: '12 V battery – trend', per_week: 'per week', a_frost: 'Frost ({v}) – scrape windows, leave a few minutes early',
    a_rain: 'Rain expected ({v}) – windows are open!', a_night: 'Unlocked at night for {v} min', a_bat_trend: 'Battery declining ({v} per week)', period: '{d} days', est: 'estimated', price_now: 'at current price', closed_st: 'closed',
    levels: 'Fluid levels', fuel_l: 'Fuel', battery: '12 V battery', coolant: 'Coolant', washer: 'Washer fluid', brake_fluid: 'Brake fluid', tyres: 'Tyre pressure', a_bat: 'Battery low ({v})',
    freshness: 'Data', windows: 'Windows', doors_h: 'Doors', locks: 'Locks', other: 'More', temp: 'Outside temperature',
  },
};

/* ------------------------------------------------------------------ helpers */
const pgNorm = (s) => String(s || '').toLowerCase()
  .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
  .replace(/[^a-z0-9%]+/g, ' ').trim();
const pgEsc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pgColor = (c, fb) => {
  if (Array.isArray(c) && c.length >= 3) return `rgb(${c[0]},${c[1]},${c[2]})`;
  if (typeof c === 'string' && c.trim()) return c.trim();
  return fb;
};
const POS = {
  fl: /(vorne links|links vorne|left front|front left|\bvl\b)/,
  fr: /(vorne rechts|rechts vorne|right front|front right|\bvr\b)/,
  rl: /(hinten links|links hinten|left rear|rear left|\bhl\b)/,
  rr: /(hinten rechts|rechts hinten|right rear|rear right|\bhr\b)/,
};
const ANYPOS = /(vorne|hinten|left|right|front|rear|\bv[lr]\b|\bh[lr]\b)/;
const BS = ['binary_sensor', 'sensor'];
const r = (key, domains, inc, exc, multi) => ({ key, domains, test: (t) => inc.test(t) && !(exc && exc.test(t)), multi });
const PG_RULES = [
  r('fuel', ['sensor'], /(tank ?fue?llstand|tank level|fuel level|kraftstoff)/, /(genauigkeit|accuracy)/),
  r('fuel', ['sensor'], /(primary engine percent|fuel percent)/),
  r('range', ['sensor'], /(reichweite kombiniert|combined range|hybrid range|total range|gesamtreichweite)/),
  r('range', ['sensor'], /(^| )(range|reichweite)( |$)/, /(adblue|scr|primae?r|primary|electric|elektr|secondary|sekund)/),
  r('range_primary', ['sensor'], /(reichweite primae?r|primary engine range|primary range|fuel range)/),
  r('adblue', ['sensor'], /(adblue|scr reichweite|scr range|harnstoff)/),
  r('mileage', ['sensor'], /(kilometerstand|mileage|odometer)/, /(monat|month|jahr|year|tag|day|daily|monthly|yearly)/),
  r('km_day', ['sensor'], /(kilometerza?e?hler tag|km tag|daily (mileage|distance)|mileage day)/),
  r('km_month', ['sensor'], /(kilometerza?e?hler monat|monthly mileage|km monat|mileage month)/),
  r('km_year', ['sensor'], /(kilometerza?e?hler jahr|yearly mileage|km jahr|mileage year)/),
  r('oil_level', ['sensor'], /(oe?lstand|oil level)/, /(max|zusatz|binary|messstab|dipstick)/),
  r('oil_ok', BS, /(oil level binary|oe?lstand ok|oil level ok|oil warning|oe?lwarnung)/),
  r('insp_km', ['sensor'], /(service inspection distance|inspektion strecke|inspection distance|service distance)/),
  r('insp_days', ['sensor'], /(service inspection time|inspektionsintervall|inspection time|service time|inspection days)/),
  r('insp_next', ['sensor'], /(nae?chste inspektion|next inspection|next service)/),
  r('oil_km', ['sensor'], /(oil change distance|oe?lwechsel strecke)/),
  r('oil_days', ['sensor'], /(oil change time|oe?lwechsel intervall)/),
  r('oil_next', ['sensor'], /(nae?chster oe?lwechsel|next oil change)/),
  r('outside_temp', ['sensor'], /(aussentemperatur|outside temp|ambient temp|exterior temp)/),
  r('parking_brake', BS, /(feststellbremse|parking brake|handbrake|handbremse)/),
  r('moving', BS, /(is moving|bewegt sich|in motion|(^| )moving)/),
  r('park_time', ['sensor'], /(park time|parkzeit|parked since|geparkt seit)/),
  r('last_update', ['sensor'], /(last update|zuletzt aktualisiert|last updated)/, /position/),
  r('last_seen', ['sensor'], /(zuletzt verbunden|last seen|last connected|last successful poll)/),
  r('freshness', ['sensor'], /(data freshness|datenaktualitaet)/),
  r('service_state', ['sensor'], /(service overview|servicestatus|service status)/),
  r('position', ['device_tracker'], /.*/),
  r('lock_main', ['lock'], /.*/, /(hood|motorhaube|trunk|heck|tank|vorne|hinten|left|right)/),
  r('lock_main', BS, /(doors lock|central lock|zentralverriegelung|verriegelungsstatus|lock status)/),
  r('doors_all', BS, /(^| )(doors|tueren|turen)( |$)/, /(lock|schloss|trunk|state|status|vorne|hinten|left|right|front|rear)/),
  r('windows_all', BS, /(^| )(windows|fenster)( |$)/, /(vorne|hinten|left|right|front|rear|position|\bv[lr]\b|\bh[lr]\b)/),
  r('hood', ['binary_sensor', 'sensor', 'cover'], /(hood|motorhaube|bonnet)/, /(schloss|lock)/),
  r('hood_lock', ['binary_sensor', 'sensor', 'lock'], /(motorhaubenschloss|hood lock|motorhaube schloss)/),
  r('trunk', ['binary_sensor', 'sensor', 'cover'], /(trunk|heckklappe|kofferraum|tailgate)/, /(lock|schloss|state|doors)/),
  r('trunk_lock', ['binary_sensor', 'sensor', 'lock'], /(heckklappenschloss|trunk lock|kofferraumschloss|tailgate lock)/),
  r('battery', ['sensor'], /(12 ?v|bordnetz|starterbatterie|batterie|battery|accu|akku)/, /(hv|hochvolt|high voltage|traction|antrieb|elektr|electric|range|reichweite|soc hv|spannung|voltage|charging|lade)/),
  r('battery_v', ['sensor'], /(batteriespannung|battery voltage|bordnetzspannung|12 ?v spannung|12v voltage|voltage)/),
  r('coolant', BS, /(kuehlmittel|coolant)/),
  r('washer', BS, /(wischwasser|waschwasser|scheibenwasch|washer|wiper fluid)/),
  r('brake_fluid', BS, /(bremsfluessigkeit|brake fluid)/),
  r('tyres', BS, /(reifendruck|tyre pressure|tire pressure|tpms|reifen)/, /(vorne|hinten|left|right|front|rear)/),
  r('parking_lights', BS, /(standlicht|parking light)/),
  r('flash', ['button'], /(flash|lichthupe|blink)/),
  r('refresh', ['button'], /(refresh|aktualis|update)/, null, true),
];
for (const p of ['fl', 'fr', 'rl', 'rr']) {
  PG_RULES.push({ key: 'door_' + p, domains: BS, test: (t) => POS[p].test(t) && /(\btue?r|door)/.test(t) && !/(sicher|safe|schloss|lock|window|fenster)/.test(t) });
  PG_RULES.push({ key: 'window_' + p, domains: BS, test: (t) => POS[p].test(t) && /(fenster|window)/.test(t) && !/position/.test(t) });
  PG_RULES.push({ key: 'winpos_' + p, domains: ['sensor'], test: (t) => POS[p].test(t) && /(fensterposition|window position)/.test(t) });
  PG_RULES.push({ key: 'lock_' + p, domains: ['binary_sensor', 'sensor', 'lock'], test: (t) => POS[p].test(t) && /(schloss|lock)/.test(t) && !/(window|fenster)/.test(t) });
}
const PG_KEYS = [...new Set(PG_RULES.map((x) => x.key))];

const PG_DEFAULTS = {
  devices: [], name: '', subtitle: '', image: '', view: 'photo', show_view_toggle: true, auto_rotate: true,
  stage_height: 230, show_actions: true, show_alerts: true, show_tilt: true,
  tabs: ['overview', 'doors', 'consumption', 'trips', 'location', 'service', 'details'], default_tab: 'overview',
  theme: 'auto', day_night: true, tank_capacity_l: 54, fuel_type: 'diesel', fuel_price_entities: [], weather_entity: '', history_days: 30, refuel_threshold: 5,
  map_zoom: 15, map_height: 200, map_tiles: '', map_dark: true, map_api_key: '', map_style: '',
  frost_temp: 3, rain_probability: 50, night_unlocked_minutes: 10, battery_trend_warn: 2,
  wheel_front_x: 17.5, wheel_rear_x: 79.4, wheel_y: 76.3, wheel_radius: 7, door_front_start: 30, door_split: 54.5, door_rear_end: 77.5,
  door_top: 7, door_bottom: 83, belt_line: 33, door_angle: 55, rotate_speed: 20, zoom_3d: 1,
  accent_color: [0, 176, 255], warn_color: [255, 82, 82], ok_color: [76, 200, 120], body_color: [22, 24, 28],
  inspection_interval_km: 30000, inspection_interval_days: 730, oil_interval_km: 30000, oil_interval_days: 730,
  low_fuel: 15, low_adblue_km: 1500, adblue_max_km: 15000, low_battery: 30, warn_service_km: 1500, warn_service_days: 30,
  confirm_actions: true, fallback: true, default_car: true, headlight_x: 5, headlight_y: 51.6, taillight_x: 95, taillight_y: 40.7,
  entities: {},
};

/* ------------------------------------------- built-in car (own drawing) */
const PG_CAR = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="394" viewBox="0 0 1200 394"><defs><linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a505a"/><stop offset=".35" stop-color="#23272d"/><stop offset=".7" stop-color="#15171b"/><stop offset="1" stop-color="#0b0c0e"/></linearGradient><linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fb4c8" stop-opacity=".55"/><stop offset="1" stop-color="#2a3644" stop-opacity=".75"/></linearGradient><radialGradient id="rim" cx=".45" cy=".4" r=".6"><stop offset="0" stop-color="#e6e9ec"/><stop offset=".7" stop-color="#9aa1a8"/><stop offset="1" stop-color="#5d636a"/></radialGradient><radialGradient id="sh" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs><ellipse cx="600" cy="382" rx="590" ry="14" fill="url(#sh)"/><path d="M32 330 C20 300 18 268 30 238 C36 222 46 212 70 204 L250 176 C300 168 340 160 385 146 L520 78 C540 70 560 66 600 66 L1020 64 C1060 64 1080 72 1100 90 L1150 140 C1168 160 1176 190 1178 230 L1180 300 C1180 322 1172 332 1160 336 L1052 336 A100 100 0 0 0 854 336 L312 340 A100 100 0 0 0 110 336 Z" fill="url(#bd)" stroke="#000" stroke-width="2"/><path d="M60 222 C200 196 330 178 400 170 L1150 160" fill="none" stroke="#7d8590" stroke-opacity=".55" stroke-width="3"/><path d="M300 318 L880 318" stroke="#000" stroke-opacity=".45" stroke-width="6"/><path d="M405 150 L528 86 C545 79 562 76 600 76 L1022 74 C1052 74 1070 82 1086 98 L1122 140 C1126 146 1122 150 1114 150 Z" fill="url(#gl)" stroke="#0a0b0d" stroke-width="4"/><rect x="644" y="74" width="20" height="80" fill="#0c0d10"/><rect x="920" y="74" width="22" height="80" fill="#0c0d10"/><path d="M360 152 L360 334 M654 152 L654 334 M930 152 L930 330" stroke="#000" stroke-width="2.5" stroke-opacity=".8"/><rect x="585" y="186" width="44" height="8" rx="4" fill="#5c636c"/><rect x="862" y="186" width="44" height="8" rx="4" fill="#5c636c"/><path d="M410 150 C420 136 440 132 458 136 L462 160 L414 162 Z" fill="#15171b" stroke="#000" stroke-width="2"/><path d="M30 196 C55 190 100 186 122 190 L118 214 C90 218 52 220 34 218 Z" fill="#e8eef5" stroke="#596270" stroke-width="2"/><path d="M40 200 L112 194" stroke="#9fd2ff" stroke-width="3"/><path d="M1112 144 L1170 152 C1176 162 1178 172 1176 180 L1116 170 Z" fill="#c4111a" stroke="#5a0a0d" stroke-width="2"/><path d="M40 300 L96 296" stroke="#2f343b" stroke-width="10" stroke-linecap="round"/><g transform="translate(210 300.6)"><circle r="84" fill="#0e0f11"/><circle r="80" fill="none" stroke="#24272b" stroke-width="3"/><circle r="56" fill="url(#rim)"/><g stroke="#3e444b" stroke-width="9" stroke-linecap="round"><path d="M0 -12 L0 -50"/><path d="M11.4 -3.7 L47.6 -15.5"/><path d="M7 9.7 L29.4 40.5"/><path d="M-7 9.7 L-29.4 40.5"/><path d="M-11.4 -3.7 L-47.6 -15.5"/></g><circle r="13" fill="#2b2f34"/></g><g transform="translate(952.8 300.6)"><circle r="84" fill="#0e0f11"/><circle r="80" fill="none" stroke="#24272b" stroke-width="3"/><circle r="56" fill="url(#rim)"/><g stroke="#3e444b" stroke-width="9" stroke-linecap="round"><path d="M0 -12 L0 -50"/><path d="M11.4 -3.7 L47.6 -15.5"/><path d="M7 9.7 L29.4 40.5"/><path d="M-7 9.7 L-29.4 40.5"/><path d="M-11.4 -3.7 L-47.6 -15.5"/></g><circle r="13" fill="#2b2f34"/></g></svg>`);

/* -------------------------------------------------------------- 3D renderer */
class PgCar3D {
  constructor(canvas, img, opts) {
    this.c = canvas; this.img = img; this.o = opts; this.yaw = -0.65; this.elev = 0.3; this.t0 = performance.now();
    this.state = { dl: [0, 0, 0, 0], dr: [0, 0, 0, 0], hood: 0, trunk: 0, lights: 0, moving: 0 };
    this.ang = [0, 0, 0, 0]; this.spin = 0;
    const gl = canvas.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: false });
    if (!gl) throw new Error('no webgl');
    this.gl = gl; this._build(); this._bind();
    this._loop = this._loop.bind(this); this.raf = requestAnimationFrame(this._loop);
  }
  _build() {
    const gl = this.gl, img = this.img, o = this.o;
    const sw = 300, sh = Math.max(20, Math.round(img.naturalHeight * sw / img.naturalWidth));
    const cv = document.createElement('canvas'); cv.width = sw; cv.height = sh;
    const cx = cv.getContext('2d'); cx.drawImage(img, 0, 0, sw, sh);
    const a = cx.getImageData(0, 0, sw, sh).data;
    const cols = [];
    for (let x = 0; x < sw; x++) {
      let top = -1, bot = -1;
      for (let y = 0; y < sh; y++) { if (a[(y * sw + x) * 4 + 3] > 30) { top = y; break; } }
      for (let y = sh - 1; y >= 0; y--) { if (a[(y * sw + x) * 4 + 3] > 200) { bot = y; break; } }
      cols.push(top >= 0 && bot > top ? [top / sh, (bot + 1) / sh] : null);
    }
    const i0 = cols.findIndex((c) => c), i1 = cols.length - 1 - [...cols].reverse().findIndex((c) => c);
    if (i0 < 0) throw new Error('empty image');
    const N = 120, M = 22, K = 10, L = 4.7, H = L * sh / sw;
    const u0 = i0 / sw, u1 = (i1 + 1) / sw;
    let vmax = 0; for (let i = i0; i <= i1; i++) if (cols[i]) vmax = Math.max(vmax, cols[i][1]);
    const smooth = (e) => { e = Math.min(1, Math.max(0, e)); return e * e * (3 - 2 * e); };
    const P = [], UV = [], CAP = [], DOOR = [], HNG = [], IDX = [];
    const push = (x, y, z, u, v, cap, door = -1, hx = 0, hz = 0) => { P.push(x, y, z); UV.push(u, v); CAP.push(cap); DOOR.push(door); HNG.push(hx, hz); };
    const colAt = (u) => { let i = Math.round(u * sw); i = Math.min(i1, Math.max(i0, i)); for (let d = 0; d < 6; d++) { if (cols[i + d]) return cols[i + d]; if (cols[i - d]) return cols[i - d]; } return [0.5, 0.5]; };
    const belt = o.belt || 0.33;
    const hw = (u, v, top) => {
      const rel = (v - top) / Math.max(0.001, (belt - top));
      let w = v < belt ? 0.70 + 0.30 * smooth(rel) : 1;
      if (v > 0.86) w *= 0.93;
      const e = Math.min(u - u0, u1 - u) / 0.07;
      w *= 0.5 + 0.5 * smooth(e);
      return 0.9 * w;
    };
    const X = (u) => (u - (u0 + u1) / 2) * L; const Y = (v) => (vmax - v) * H;
    const quads = (base, nu, nv, side) => {
      for (let i = 0; i < nu - 1; i++) for (let j = 0; j < nv - 1; j++) {
        const a0 = base + i * nv + j, b0 = a0 + nv;
        if (side > 0) IDX.push(a0, b0, a0 + 1, b0, b0 + 1, a0 + 1); else IDX.push(a0, a0 + 1, b0, b0, a0 + 1, b0 + 1);
      }
    };
    // body sides
    for (const side of [1, -1]) {
      const base = P.length / 3;
      for (let i = 0; i < N; i++) {
        const u = u0 + (u1 - u0) * i / (N - 1); const [top, bot] = colAt(u);
        for (let j = 0; j < M; j++) { const v = top + (bot - top) * j / (M - 1); push(X(u), Y(v), side * hw(u, v, top), u, v, 0); }
      }
      quads(base, N, M, side);
    }
    // roof + floor caps
    for (const bottom of [false, true]) {
      const base = P.length / 3;
      for (let i = 0; i < N; i++) {
        const u = u0 + (u1 - u0) * i / (N - 1); const [top, bot] = colAt(u);
        const v = bottom ? bot : top; const w = hw(u, v, top);
        for (let k = 0; k < K; k++) {
          const s = k / (K - 1);
          push(X(u), Y(v) + (bottom ? 0 : Math.sin(Math.PI * s) * 0.06), w * (1 - 2 * s), u, v, bottom ? 2 : 1);
        }
      }
      quads(base, N, K, bottom ? 1 : -1);
    }
    // doors (separate panels that swing open around the front hinge)
    const DR = o.doors;
    for (const side of [1, -1]) {
      DR.forEach(([ua, ub], k) => {
        const idx = side > 0 ? k : 2 + k, base = P.length / 3, NU = 16, NV = 14;
        const hx = X(ua), hz = side * 0.86;
        for (let i = 0; i < NU; i++) {
          const u = ua + (ub - ua) * i / (NU - 1); const [top, bot] = colAt(u);
          const va = Math.max(top + 0.012, o.door_top), vb = Math.min(bot - 0.02, o.door_bottom);
          for (let j = 0; j < NV; j++) { const v = va + (vb - va) * j / (NV - 1); push(X(u), Y(v), side * (hw(u, v, top) + 0.014), u, v, 0, idx, hx, hz); }
        }
        quads(base, NU, NV, side);
      });
    }
    // wheels: tyre ring + rotating rim disc textured from the photo
    const SEG = 36, R = o.wheel_r * L;
    for (const wu of [o.wheel_f, o.wheel_b]) for (const side of [1, -1]) {
      const cxw = X(wu), cyw = Y(o.wheel_y), zo = side * 0.885, zi = side * 0.55;
      const base = P.length / 3;
      for (let k = 0; k <= SEG; k++) {
        const t = 2 * Math.PI * k / SEG, x = cxw + R * Math.cos(t), y = cyw + R * Math.sin(t);
        push(x, y, zo, 0, 0, 5); push(x, y, zi, 0, 0, 5);
      }
      for (let k = 0; k < SEG; k++) { const a0 = base + 2 * k; if (side > 0) IDX.push(a0, a0 + 2, a0 + 1, a0 + 1, a0 + 2, a0 + 3); else IDX.push(a0, a0 + 1, a0 + 2, a0 + 1, a0 + 3, a0 + 2); }
      const c0 = P.length / 3; push(cxw, cyw, zo + side * 0.004, 0, 0, 4);
      for (let k = 0; k <= SEG; k++) {
        const t = 2 * Math.PI * k / SEG;
        push(cxw + R * Math.cos(t), cyw + R * Math.sin(t), zo + side * 0.004, (R * Math.cos(t)) / L, -(R * Math.sin(t)) / H, 4);
      }
      for (let k = 0; k < SEG; k++) { if (side > 0) IDX.push(c0, c0 + 1 + k, c0 + 2 + k); else IDX.push(c0, c0 + 2 + k, c0 + 1 + k); }
    }
    // ground
    const gb = P.length / 3, gx = L * 0.75, gz = 1.9;
    push(-gx, -0.002, -gz, 0, 0, 3); push(gx, -0.002, -gz, 1, 0, 3); push(gx, -0.002, gz, 1, 1, 3); push(-gx, -0.002, gz, 0, 1, 3);
    this.groundStart = IDX.length; IDX.push(gb, gb + 2, gb + 1, gb, gb + 3, gb + 2);
    // normals
    const Nn = new Float32Array(P.length);
    for (let t = 0; t < this.groundStart; t += 3) {
      const ia = IDX[t] * 3, ib = IDX[t + 1] * 3, ic = IDX[t + 2] * 3;
      const e1 = [P[ib] - P[ia], P[ib + 1] - P[ia + 1], P[ib + 2] - P[ia + 2]];
      const e2 = [P[ic] - P[ia], P[ic + 1] - P[ia + 1], P[ic + 2] - P[ia + 2]];
      const n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
      for (const q of [ia, ib, ic]) { Nn[q] += n[0]; Nn[q + 1] += n[1]; Nn[q + 2] += n[2]; }
    }
    for (let q = gb * 3; q < P.length; q += 3) Nn[q + 1] = 1;
    this.L = L; this.H = H; this.count = IDX.length;
    const buf = (data, target = gl.ARRAY_BUFFER) => { const b = gl.createBuffer(); gl.bindBuffer(target, b); gl.bufferData(target, data, gl.STATIC_DRAW); return b; };
    this.bufs = { p: [buf(new Float32Array(P)), 3], n: [buf(Nn), 3], uv: [buf(new Float32Array(UV)), 2], cap: [buf(new Float32Array(CAP)), 1], door: [buf(new Float32Array(DOOR)), 1], hinge: [buf(new Float32Array(HNG)), 2] };
    this.bI = buf(new Uint16Array(IDX), gl.ELEMENT_ARRAY_BUFFER);
    const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    this.tex = tex;
  }
  _bind() {
    const gl = this.gl;
    const vs = `attribute vec3 p;attribute vec3 n;attribute vec2 uv;attribute float cap;attribute float door;attribute vec2 hinge;
      uniform mat4 mvp;uniform mat4 model;uniform vec4 dang;
      varying vec3 vN;varying vec2 vUv;varying float vCap;varying vec3 vP;varying float vSide;varying vec2 vG;varying float vDoor;
      void main(){vec3 pp=p;vec3 nn=n;
        if(door>-.5){float a=door<.5?dang.x:(door<1.5?dang.y:(door<2.5?dang.z:dang.w));float c=cos(a),s=sin(a);
          vec2 d=pp.xz-hinge;pp.xz=hinge+vec2(d.x*c+d.y*s,-d.x*s+d.y*c);nn.xz=vec2(nn.x*c+nn.z*s,-nn.x*s+nn.z*c);}
        vN=(model*vec4(nn,0.)).xyz;vUv=uv;vCap=cap;vDoor=door;vP=(model*vec4(pp,1.)).xyz;vSide=p.z;vG=p.xz;gl_Position=mvp*vec4(pp,1.);}`;
    const fs = `precision mediump float;
      uniform sampler2D tex;uniform vec3 eye;uniform vec4 dl;uniform vec4 dr;uniform vec2 ht;uniform float t;uniform float lights;uniform vec3 body;uniform vec3 warn;
      uniform vec4 hl;uniform vec2 gs;uniform vec4 wc;uniform vec2 sc;uniform float spin;uniform vec4 drx;uniform vec2 dv;uniform vec4 wn;
      varying vec3 vN;varying vec2 vUv;varying float vCap;varying vec3 vP;varying float vSide;varying vec2 vG;varying float vDoor;
      float box(vec2 u,vec4 r){return step(r.x,u.x)*step(u.x,r.z)*step(r.y,u.y)*step(u.y,r.w);}
      void main(){
        if(vCap>2.5&&vCap<3.5){float d=length(vG/gs);gl_FragColor=vec4(0.,0.,0.,smoothstep(1.,.15,d)*.55);return;}
        vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;
        vec3 L1=normalize(vec3(-.35,.9,.45));vec3 L2=normalize(vec3(.6,.4,-.7));vec3 V=normalize(eye-vP);
        float diff=max(dot(N,L1),0.)+.35*max(dot(N,L2),0.);
        float spec=pow(max(dot(reflect(-L1,N),V),0.),48.)+.5*pow(max(dot(reflect(-L2,N),V),0.),24.);
        float fres=pow(1.-max(dot(N,V),0.),3.);
        float pulse=.5+.5*sin(t*5.);
        vec4 d=vSide>0.?dl:dr;
        vec3 col;
        if(vCap>4.5){col=vec3(.035)*(.6+.6*diff)+spec*.12;}
        else if(vCap>3.5){vec2 cen=vG.x<0.?wc.xy:wc.zw;vec2 o=vUv*sc;float cs=cos(spin),sn=sin(spin);o=vec2(o.x*cs-o.y*sn,o.x*sn+o.y*cs);
          vec4 c=texture2D(tex,cen+o/sc);col=mix(vec3(.03),c.rgb,c.a)*(.8+.35*diff)+spec*.3;}
        else if(vCap>.5){col=body*(.45+.7*diff)+spec*.55+fres*.18;}
        else{vec4 c=texture2D(tex,vUv);vec3 base=mix(vec3(.04,.06,.09),c.rgb,c.a);
          col=base*(.85+.3*diff)+spec*.22+fres*.12;if(c.a<.6)col+=vec3(.25,.32,.42)*fres*.8;
          vec4 fd=vec4(drx.x,dv.x,drx.y,dv.y);vec4 rd=vec4(drx.z,dv.x,drx.w,dv.y);
          if(vDoor<-.5){
            float intr=d.x*box(vUv,fd)+d.y*box(vUv,rd);
            col=mix(col,vec3(.08,.07,.065)*(.5+.6*diff),clamp(intr,0.,1.));
            float m=d.z*box(vUv,wn)*(1.-d.x)+d.w*box(vUv,vec4(wn.z+.005,wn.y,drx.w-.04,wn.w))*(1.-d.y);
            m+=ht.x*step(vUv.x,drx.x)*step(vUv.y,.55);m+=ht.y*step(drx.w+.08,vUv.x);
            col=mix(col,warn,clamp(m,0.,1.)*(.35+.4*pulse));
          }else{
            float op=vDoor<.5?dl.x:(vDoor<1.5?dl.y:(vDoor<2.5?dr.x:dr.y));
            if(!gl_FrontFacing)col=col*.3+vec3(.05);
            col=mix(col,warn,op*.22*pulse);
          }
        }
        if(vCap>.5&&vCap<1.5){col=mix(col,warn,clamp(ht.x*step(vUv.x,drx.x)+ht.y*step(drx.w+.08,vUv.x),0.,1.)*(.35+.4*pulse));}
        vec2 a=vec2(1.,.33);
        if(vCap<.5){float g=lights*(smoothstep(.045,.0,distance(vUv*a,hl.xy*a))+smoothstep(.035,.0,distance(vUv*a,hl.zw*a))*.9);
          col+=g*mix(vec3(1.,.95,.8),vec3(1.,.15,.1),step(.5,vUv.x))*1.6;}
        gl_FragColor=vec4(col,1.);}`;
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr));
    this.pr = pr; gl.useProgram(pr);
    for (const [name, [b, size]] of Object.entries(this.bufs)) { const l = gl.getAttribLocation(pr, name); if (l < 0) continue; gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, 0, 0); }
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.bI);
    this.u = {}; for (const n of ['mvp', 'model', 'tex', 'eye', 'dl', 'dr', 'ht', 't', 'lights', 'body', 'warn', 'hl', 'gs', 'wc', 'sc', 'spin', 'dang', 'drx', 'dv', 'wn']) this.u[n] = gl.getUniformLocation(pr, n);
    const c = this.c; let drag = null;
    c.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY, yaw: this.yaw, elev: this.elev }; this.userTs = performance.now(); c.setPointerCapture(e.pointerId); });
    c.addEventListener('pointermove', (e) => { if (!drag) return; this.yaw = drag.yaw + (e.clientX - drag.x) * 0.012; this.elev = Math.min(1.2, Math.max(0.02, drag.elev + (e.clientY - drag.y) * 0.006)); this.userTs = performance.now(); });
    const up = () => { drag = null; }; c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
  }
  set(s) { Object.assign(this.state, s); }
  _loop(now) {
    if (this.dead) return;
    this.raf = requestAnimationFrame(this._loop);
    const gl = this.gl, c = this.c, o = this.o, dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.round(c.clientWidth * dpr), h = Math.round(c.clientHeight * dpr);
    if (!w || !h) return;
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    const dt = Math.min(0.1, (now - (this.last || now)) / 1000); this.last = now;
    const s = this.state;
    if (o.auto_rotate && (!this.userTs || now - this.userTs > 4000)) this.yaw += dt * o.rotate_speed;
    if (s.moving) this.spin += dt * 7;
    const tgt = [-s.dl[0], -s.dl[1], s.dr[0], s.dr[1]].map((x) => x * o.door_angle);
    for (let i = 0; i < 4; i++) this.ang[i] += (tgt[i] - this.ang[i]) * Math.min(1, dt * 4);
    gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    const asp = w / h, f = 1 / Math.tan((26 * Math.PI / 180) / 2);
    const dist = Math.max(11, 17.5 / Math.min(asp, 2.2)) / (o.zoom || 1);
    const n = 0.1, fa = 80;
    const proj = [f / asp, 0, 0, 0, 0, f, 0, 0, 0, 0, (fa + n) / (n - fa), -1, 0, 0, 2 * fa * n / (n - fa), 0];
    const cy = Math.cos(this.yaw), sy = Math.sin(this.yaw), ce = Math.cos(this.elev), se = Math.sin(this.elev);
    const model = [cy, 0, -sy, 0, 0, 1, 0, 0, sy, 0, cy, 0, 0, 0, 0, 1];
    const ty = this.H * 0.18;
    const eye = [0, ty + dist * se, dist * ce];
    const V = [1, 0, 0, 0, 0, ce, se, 0, 0, -se, ce, 0, 0, -(ce * eye[1] - se * eye[2]), -(se * eye[1] + ce * eye[2]), 1];
    const mul = (A, B) => { const r = new Array(16).fill(0); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) r[j * 4 + i] += A[k * 4 + i] * B[j * 4 + k]; return r; };
    const mvp = mul(proj, mul(V, model));
    const u = this.u, t = (now - this.t0) / 1000;
    gl.uniformMatrix4fv(u.mvp, false, new Float32Array(mvp)); gl.uniformMatrix4fv(u.model, false, new Float32Array(model));
    gl.uniform3fv(u.eye, eye); gl.uniform4fv(u.dl, s.dl); gl.uniform4fv(u.dr, s.dr); gl.uniform2f(u.ht, s.hood, s.trunk);
    gl.uniform1f(u.t, t); gl.uniform1f(u.lights, s.lights); gl.uniform3fv(u.body, o.body); gl.uniform3fv(u.warn, o.warn);
    gl.uniform4f(u.hl, o.hl[0], o.hl[1], o.hl[2], o.hl[3]); gl.uniform2f(u.gs, this.L * 0.62, 1.35);
    gl.uniform4f(u.wc, o.wheel_f, o.wheel_y, o.wheel_b, o.wheel_y); gl.uniform2f(u.sc, this.L, this.H); gl.uniform1f(u.spin, this.spin);
    gl.uniform4fv(u.dang, this.ang);
    gl.uniform4f(u.drx, o.doors[0][0], o.doors[0][1], o.doors[1][0], o.doors[1][1]); gl.uniform2f(u.dv, o.door_top, o.door_bottom);
    gl.uniform4f(u.wn, o.doors[0][0] + 0.03, o.door_top, o.doors[0][1], o.belt);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.tex); gl.uniform1i(u.tex, 0);
    gl.depthMask(false); gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, this.groundStart * 2); gl.depthMask(true);
    gl.drawElements(gl.TRIANGLES, this.groundStart, gl.UNSIGNED_SHORT, 0);
  }
  destroy() { this.dead = true; cancelAnimationFrame(this.raf); const e = this.gl.getExtension('WEBGL_lose_context'); if (e) e.loseContext(); }
}

/* ------------------------------------------------------------------- card */
class SleipnirCarCard extends HTMLElement {
  static getConfigElement() { return document.createElement('sleipnir-car-card-editor'); }
  static getStubConfig(hass) {
    let dev;
    for (const [eid, reg] of Object.entries(hass?.entities || {})) {
      const so = hass.states[eid]; if (!so || !reg.device_id) continue;
      if (/(kilometerstand|mileage|odometer|tank ?fue?llstand|fuel level)/.test(pgNorm(so.attributes.friendly_name + ' ' + eid))) { dev = reg.device_id; break; }
    }
    return { devices: dev ? [dev] : [] };
  }
  constructor() { super(); this.attachShadow({ mode: 'open' }); this._uid = Math.random().toString(36).slice(2, 8); }
  setConfig(config) {
    if (!config) throw new Error('Invalid configuration');
    const old = this._config;
    this._config = { ...PG_DEFAULTS, ...config, entities: { ...(config.entities || {}) } };
    this._src = this._config.image || (this._config.default_car !== false ? PG_CAR : '');
    this._map = null; this._sig = null;
    if (!old || old.default_tab !== this._config.default_tab) this._tab = this._config.default_tab;
    if (!this._view || (old && old.view !== this._config.view)) this._view = this._config.view;
    this._built = false;
    if (this._hass) this._render();
  }
  set hass(h) { this._hass = h; this._render(); }
  connectedCallback() {
    this._timer = setInterval(() => { this._minute = Math.floor(Date.now() / 60000); this._render(); }, 30000);
    if (this._built) { this._built = false; this._render(); }
  }
  disconnectedCallback() { clearInterval(this._timer); this._kill3d(); }
  getCardSize() { return 10; }
  getGridOptions() { return { columns: 12, min_columns: 6, rows: 'auto' }; }

  /* ---- i18n + formatting */
  get _lang() { const l = this._hass?.locale?.language || this._hass?.language || 'de'; return l.startsWith('de') ? 'de' : 'en'; }
  _t(k, vars) { let s = (PG_T[this._lang] || PG_T.de)[k] ?? k; if (vars) for (const [a, b] of Object.entries(vars)) s = s.replace('{' + a + '}', b); return s; }
  _so(key) { const e = this._map?.[key]; return e && !Array.isArray(e) ? this._hass.states[e] : undefined; }
  _num(key) { const so = this._so(key); if (!so) return null; const n = parseFloat(so.state); return isNaN(n) ? null : n; }
  _isTs(so) { return so && (so.attributes.device_class === 'timestamp' || /^\d{4}-\d\d-\d\dT\d\d:\d\d/.test(so.state)); }
  _rel(iso) {
    const d = new Date(iso); if (isNaN(d)) return iso;
    const s = (d - Date.now()) / 1000, rtf = new Intl.RelativeTimeFormat(this._lang, { numeric: 'auto' });
    const units = [['year', 31536000], ['month', 2592000], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60]];
    for (const [u, sec] of units) if (Math.abs(s) >= sec) return rtf.format(Math.round(s / sec), u);
    return rtf.format(0, 'minute');
  }
  _fmtNum(v, dec = 0) { return new Intl.NumberFormat(this._lang === 'de' ? 'de-DE' : 'en-US', { maximumFractionDigits: dec }).format(v); }
  _fmt(key, so) {
    so = so || this._so(key); if (!so) return '–';
    if (['unavailable', 'unknown'].includes(so.state)) return '–';
    if (this._isTs(so)) return this._rel(so.state);
    if (this._hass.formatEntityState) { try { return this._hass.formatEntityState(so); } catch (e) { /* fallthrough */ } }
    const u = so.attributes.unit_of_measurement; return so.state + (u ? ' ' + u : '');
  }
  /** true = open / unlocked / on ; false = closed / locked ; null = unknown */
  _open(so) {
    if (!so) return null; const s = String(so.state).toLowerCase();
    if (['unavailable', 'unknown', ''].includes(s)) return null;
    const d = so.entity_id.split('.')[0];
    if (d === 'binary_sensor') return s === 'on';
    if (d === 'lock') return !['locked', 'locking'].includes(s);
    if (d === 'cover') return s !== 'closed';
    if (s === 'on' || s === 'true') return true; if (s === 'off' || s === 'false') return false;
    const n = pgNorm(s);
    if (/(unlocked|entriegelt|open|offen|geoeffnet|ajar|unsicher|unsafe)/.test(n)) return true;
    if (/(locked|verriegelt|closed|geschlossen|sicher|safe|secure)/.test(n)) return false;
    const num = parseFloat(s); if (!isNaN(num)) return num > 0;
    return null;
  }
  _on(key) {
    const so = this._so(key); if (!so) return null; const s = String(so.state).toLowerCase();
    if (['unavailable', 'unknown'].includes(s)) return null;
    if (so.entity_id.startsWith('binary_sensor.')) return s === 'on';
    const n = pgNorm(s);
    if (/(nicht|not|kein|no |none|stand|parked|false|off|aus)/.test(n)) return false;
    return /(bewegt|moving|driving|faehrt|true|on|ein|ja|yes|an)/.test(n) ? true : null;
  }

  /* ---- entity discovery */
  _resolve() {
    const h = this._hass, c = this._config;
    if (this._map0 && this._mapEnt === h.entities && this._mapStates === Object.keys(h.states).length) return;
    const devs = new Set(c.devices || []); const cand = [];
    for (const [eid, reg] of Object.entries(h.entities || {})) {
      if (!reg.device_id || !devs.has(reg.device_id)) continue;
      const so = h.states[eid]; if (!so || reg.hidden) continue;
      const dev = h.devices?.[reg.device_id]; const dn = dev?.name_by_user || dev?.name || '';
      const ndn = pgNorm(dn);
      let fn = so.attributes.friendly_name || eid;
      if (dn && fn.toLowerCase().startsWith(dn.toLowerCase() + ' ')) fn = fn.slice(dn.length + 1);
      let oid = pgNorm(eid.split('.')[1]); if (ndn && oid.startsWith(ndn + ' ')) oid = oid.slice(ndn.length + 1);
      cand.push({ eid, domain: eid.split('.')[0], text: pgNorm(fn) + '  ' + oid, name: fn, dev: dn, cat: reg.entity_category });
    }
    cand.sort((a, b) => (a.cat ? 1 : 0) - (b.cat ? 1 : 0));
    const map = {}, used = new Set();
    for (const [k, v] of Object.entries(c.entities || {})) if (v) { map[k] = v; used.add(v); }
    for (const rule of PG_RULES) {
      if (map[rule.key] && !rule.multi) continue;
      if (rule.multi) {
        if (c.entities?.[rule.key]) continue;
        const list = cand.filter((x) => rule.domains.includes(x.domain) && !used.has(x.eid) && rule.test(x.text)).map((x) => x.eid);
        if (list.length) { map[rule.key] = list; list.forEach((e) => used.add(e)); }
        continue;
      }
      const hit = cand.find((x) => rule.domains.includes(x.domain) && !used.has(x.eid) && rule.test(x.text));
      if (hit) { map[rule.key] = hit.eid; used.add(hit.eid); }
    }
    if (typeof map.refresh === 'string') map.refresh = [map.refresh];
    // fallback lists: own entry first, then every other matching entity of the selected devices
    const alts = {}, overridden = new Set(Object.values(c.entities || {}).filter((v) => typeof v === 'string'));
    for (const rule of PG_RULES) {
      if (rule.multi || Array.isArray(map[rule.key])) continue;
      const list = alts[rule.key] || (alts[rule.key] = map[rule.key] ? [map[rule.key]] : []);
      for (const x of cand) {
        if (!rule.domains.includes(x.domain) || !rule.test(x.text) || list.includes(x.eid)) continue;
        if (overridden.has(x.eid) && c.entities?.[rule.key] !== x.eid) continue;
        list.push(x.eid);
      }
    }
    this._map0 = map; this._alts = alts; this._cand = cand; this._mapEnt = h.entities; this._mapStates = Object.keys(h.states).length;
  }
  /** pick, per key, the first entity that currently delivers a value (e.g. VW integration down → Audi integration) */
  _activate() {
    const h = this._hass, map = { ...this._map0 };
    if (this._config.fallback !== false) {
      const live = (e) => { const so = h.states[e]; if (!so) return false; if (so.state === 'unavailable') return false; return so.state !== 'unknown' || e.startsWith('button.'); };
      for (const [k, list] of Object.entries(this._alts || {})) { const hit = list.find(live); if (hit) map[k] = hit; }
    }
    this._map = map;
  }

  /* ---- history / forecast */
  async _loadData() {
    const h = this._hass, c = this._config; if (!h?.callWS || this._loadingData) return;
    const now = Date.now();
    if (this._dataTs && now - this._dataTs < 15 * 60000 && this._dataKey === JSON.stringify([c.devices, c.entities, c.history_days, c.weather_entity])) return;
    this._loadingData = true;
    const data = { series: {}, fc: null };
    try {
      const days = Math.max(2, Number(c.history_days) || 30);
      const start = new Date(now - days * 86400000).toISOString(), end = new Date(now).toISOString();
      const ids = [...new Set(['fuel', 'mileage', 'battery', 'battery_v'].map((k) => this._map[k]).filter((e) => typeof e === 'string'))];
      if (ids.length) {
        const [stats, hist] = await Promise.all([
          h.callWS({ type: 'recorder/statistics_during_period', start_time: start, end_time: end, statistic_ids: ids, period: 'hour', types: ['mean', 'min', 'max', 'state'] }).catch(() => ({})),
          h.callWS({ type: 'history/history_during_period', start_time: start, end_time: end, entity_ids: ids, minimal_response: true, no_attributes: true, significant_changes_only: false }).catch(() => ({})),
        ]);
        for (const id of ids) data.series[id] = this._series(stats?.[id], hist?.[id]);
      }
      const we = c.weather_entity || Object.keys(h.states).find((e) => e.startsWith('weather.'));
      if (we) {
        for (const type of ['hourly', 'daily']) {
          try {
            const r = await h.callWS({ type: 'call_service', domain: 'weather', service: 'get_forecasts', service_data: { type }, target: { entity_id: we }, return_response: true });
            const f = r?.response?.[we]?.forecast; if (f && f.length) { data.fc = { type, list: f }; break; }
          } catch (e) { /* next */ }
        }
      }
    } finally {
      this._data = data; this._dataTs = Date.now(); this._dataKey = JSON.stringify([c.devices, c.entities, c.history_days, c.weather_entity]);
      this._loadingData = false; this._sig = null; this._render();
    }
  }
  _series(st, hi) {
    const hp = (hi || []).map((x) => ({ t: (x.lu ?? x.lc) * 1000, v: parseFloat(x.s) })).filter((q) => q.t && !isNaN(q.v));
    const sp = (st || []).map((x) => ({ t: typeof x.start === 'number' ? x.start : new Date(x.start).getTime(), v: x.mean ?? x.state ?? x.max }))
      .filter((q) => q.v !== null && q.v !== undefined && !isNaN(q.v));
    const first = hp.length ? hp[0].t : Infinity;
    return [...sp.filter((q) => q.t < first - 3600000), ...hp].sort((a, b) => a.t - b.t);
  }
  _ser(key) { const e = this._map[key]; return (typeof e === 'string' && this._data?.series?.[e]) || []; }
  _valAt(ser, t) { let v = null; for (const q of ser) { if (q.t > t) break; v = q.v; } return v ?? (ser[0]?.v ?? null); }
  _prices() {
    const c = this._config, h = this._hass;
    let ids = [].concat(c.fuel_price_entities || []).filter(Boolean);
    if (!ids.length) {
      const ft = pgNorm(c.fuel_type || 'diesel');
      ids = Object.keys(h.states).filter((e) => e.startsWith('sensor.') && pgNorm(e).includes(ft) && /(€|eur)/i.test(h.states[e].attributes.unit_of_measurement || '')
        && (/tankerkoenig|station|brand/.test(Object.keys(h.states[e].attributes).join(' ')) || /tankerkoenig/.test(e)));
    }
    const list = ids.map((e) => h.states[e]).filter((so) => so && !isNaN(parseFloat(so.state)));
    const open = list.filter((so) => so.attributes.is_open !== false);
    const pool = open.length ? open : list;
    if (!pool.length) return null;
    const best = pool.reduce((a, b) => (parseFloat(b.state) < parseFloat(a.state) ? b : a));
    const at = best.attributes;
    const where = [at.brand, at.street ? `${at.street} ${at.house_number || ''}`.trim() : null, at.city].filter(Boolean).join(', ') || at.station_name || at.friendly_name;
    return { so: best, price: parseFloat(best.state), where, n: list.length };
  }
  _fuelStats() {
    const c = this._config, cap = Number(c.tank_capacity_l) || 54, thr = Number(c.refuel_threshold) || 5;
    const fs = this._ser('fuel').filter((q) => q.v >= 0 && q.v <= 100), ms = this._ser('mileage').filter((q) => q.v > 0);
    if (fs.length < 2) return null;
    const refuels = []; let cur = null;
    for (let i = 1; i < fs.length; i++) {
      const d = fs[i].v - fs[i - 1].v;
      if (d > 0.5 && cur && fs[i].t - cur.t1 < 3 * 3600000) { cur.to = fs[i].v; cur.t1 = fs[i].t; continue; }
      if (cur) { if (cur.to - cur.from >= thr) refuels.push(cur); cur = null; }
      if (d > 0.5) cur = { t: fs[i].t, t1: fs[i].t, from: fs[i - 1].v, to: fs[i].v };
    }
    if (cur && cur.to - cur.from >= thr) refuels.push(cur);
    const rise = refuels.reduce((a, r) => a + (r.to - r.from), 0);
    const usedPct = fs[0].v - fs[fs.length - 1].v + rise;
    const t0 = fs[0].t, t1 = Date.now();
    const km = ms.length ? (this._num('mileage') ?? ms[ms.length - 1].v) - this._valAt(ms, t0) : null;
    const liters = (usedPct / 100) * cap;
    const l100 = km && km > 30 && liters > 0 ? (liters / km) * 100 : null;
    const days = Math.max(1, (t1 - t0) / 86400000);
    for (const r of refuels) { r.liters = ((r.to - r.from) / 100) * cap; r.km = ms.length ? this._valAt(ms, r.t) : null; }
    return { l100, liters, km, days, refuels: refuels.reverse(), l30: (liters / days) * 30, km30: km !== null ? (km / days) * 30 : null };
  }
  _dailyKm() {
    const ms = this._ser('mileage'); if (ms.length < 2) return [];
    const days = Math.max(2, Number(this._config.history_days) || 30), out = [];
    const day0 = new Date(); day0.setHours(0, 0, 0, 0);
    let prev = this._valAt(ms, day0.getTime() - (days) * 86400000);
    for (let i = days - 1; i >= 0; i--) {
      const end = day0.getTime() - (i - 1) * 86400000;
      const v = i === 0 ? (this._num('mileage') ?? this._valAt(ms, end)) : this._valAt(ms, end);
      out.push({ d: new Date(end - 86400000), km: v !== null && prev !== null ? Math.max(0, v - prev) : 0 });
      if (v !== null) prev = v;
    }
    return out;
  }
  _batTrend() {
    const key = this._so('battery') ? 'battery' : (this._so('battery_v') ? 'battery_v' : null); if (!key) return null;
    const ser = this._ser(key); if (ser.length < 4) return null;
    const byDay = {};
    for (const q of ser) { const d = Math.floor(q.t / 86400000); (byDay[d] = byDay[d] || []).push(q.v); }
    const pts = Object.entries(byDay).map(([d, a]) => ({ x: +d, y: a.reduce((s, v) => s + v, 0) / a.length }));
    if (pts.length < 3) return { key, pts, slope: null };
    const n = pts.length, mx = pts.reduce((s, q) => s + q.x, 0) / n, my = pts.reduce((s, q) => s + q.y, 0) / n;
    const slope = pts.reduce((s, q) => s + (q.x - mx) * (q.y - my), 0) / Math.max(1e-9, pts.reduce((s, q) => s + (q.x - mx) ** 2, 0));
    return { key, pts, slope: slope * 7, volt: (this._so(key).attributes.unit_of_measurement || '').toLowerCase() === 'v' };
  }
  _forecast() {
    const fc = this._data?.fc; if (!fc) return null;
    const now = Date.now(), list = fc.list.filter((f) => new Date(f.datetime).getTime() > now - 3600000);
    const next = (hrs) => list.filter((f) => new Date(f.datetime).getTime() < now + hrs * 3600000);
    const n12 = fc.type === 'hourly' ? next(12) : list.slice(0, 1), n3 = fc.type === 'hourly' ? next(3) : list.slice(0, 1);
    const temps = n12.flatMap((f) => [f.temperature, f.templow]).filter((v) => typeof v === 'number');
    return {
      minT: temps.length ? Math.min(...temps) : null,
      prob: Math.max(0, ...n3.map((f) => Number(f.precipitation_probability) || 0)),
      rain: n3.reduce((s, f) => s + (Number(f.precipitation) || 0), 0),
      unit: this._hass.config?.unit_system?.temperature || '°C',
    };
  }

  /* ---- vehicle state model */
  _model() {
    const st = { door: {}, win: {}, lock: {} };
    for (const p of ['fl', 'fr', 'rl', 'rr']) {
      st.door[p] = this._open(this._so('door_' + p));
      const w = this._open(this._so('window_' + p)); const wp = this._num('winpos_' + p);
      st.win[p] = w === true || (wp !== null && wp > 0) ? true : (w === null && wp === null ? null : false);
      st.lock[p] = this._open(this._so('lock_' + p));
    }
    const allDoors = this._open(this._so('doors_all')), allWin = this._open(this._so('windows_all'));
    if (allDoors === true && !Object.values(st.door).some((x) => x)) st.doorsAny = true;
    if (allWin === true && !Object.values(st.win).some((x) => x)) st.winAny = true;
    st.hood = this._open(this._so('hood')); st.trunk = this._open(this._so('trunk'));
    st.hoodLock = this._open(this._so('hood_lock')); st.trunkLock = this._open(this._so('trunk_lock'));
    // central lock: explicit entity, else derived from door locks
    let lm = this._open(this._so('lock_main'));
    const dl = Object.values(st.lock).filter((x) => x !== null);
    if (lm === null && dl.length) lm = dl.some((x) => x);
    st.unlocked = lm;
    st.moving = this._on('moving');
    st.lights = this._on('parking_lights');
    st.openList = [];
    for (const p of ['fl', 'fr', 'rl', 'rr']) { if (st.door[p]) st.openList.push(this._t('door_' + p)); }
    for (const p of ['fl', 'fr', 'rl', 'rr']) { if (st.win[p]) st.openList.push(this._t('window_' + p)); }
    if (st.hood) st.openList.push(this._t('hood')); if (st.trunk) st.openList.push(this._t('trunk'));
    if (st.doorsAny) st.openList.push(this._t('doors_h')); if (st.winAny) st.openList.push(this._t('windows'));
    return st;
  }
  _alerts(st) {
    const c = this._config, a = [];
    if (st.openList.length) a.push({ lvl: 'warn', icon: 'mdi:car-door', text: this._t('a_open', { x: st.openList.join(', ') }) });
    if (st.unlocked === true && st.moving !== true) {
      const lk = this._so('lock_main') || this._so('lock_fl');
      const mins = lk ? Math.floor((Date.now() - new Date(lk.last_changed || Date.now()).getTime()) / 60000) : 0;
      const sun = this._hass.states['sun.sun']?.state; const hr = new Date().getHours();
      const night = sun ? sun === 'below_horizon' : (hr >= 22 || hr < 6);
      if (night && mins >= (Number(c.night_unlocked_minutes) || 10)) a.push({ lvl: 'warn', icon: 'mdi:weather-night', text: this._t('a_night', { v: mins }), key: lk?.entity_id });
      else a.push({ lvl: 'warn', icon: 'mdi:lock-open-variant', text: this._t('a_unlocked'), key: lk?.entity_id });
    }
    const fc = this._forecast(); const ot = this._num('outside_temp');
    if ((ot !== null && ot <= c.frost_temp) || (fc?.minT !== null && fc?.minT !== undefined && fc.minT <= 0)) {
      const v = [ot !== null ? this._fmtNum(ot, 1) + ' °C' : null, fc?.minT !== null && fc?.minT !== undefined ? 'min ' + this._fmtNum(fc.minT, 1) + ' °C' : null].filter(Boolean).join(', ');
      a.push({ lvl: 'info', icon: 'mdi:snowflake', text: this._t('a_frost', { v }), key: this._map.outside_temp });
    }
    const winOpen = Object.values(st.win).some((x) => x) || st.winAny;
    if (winOpen && fc && (fc.prob >= c.rain_probability || fc.rain >= 0.3)) a.push({ lvl: 'warn', icon: 'mdi:weather-pouring', text: this._t('a_rain', { v: fc.prob ? fc.prob + ' %' : this._fmtNum(fc.rain, 1) + ' mm' }), key: c.weather_entity || undefined });
    const bt = this._batTrend();
    if (bt && bt.slope !== null && (bt.volt ? bt.slope <= -0.05 : bt.slope <= -Math.abs(c.battery_trend_warn))) a.push({ lvl: 'warn', icon: 'mdi:car-battery', text: this._t('a_bat_trend', { v: this._fmtNum(bt.slope, bt.volt ? 2 : 1) + (bt.volt ? ' V' : ' %') }), key: this._map[bt.key] });
    const fuel = this._num('fuel'); if (fuel !== null && fuel <= c.low_fuel) a.push({ lvl: 'warn', icon: 'mdi:gas-station', text: this._t('a_fuel', { v: this._fmt('fuel') }), key: this._map.fuel });
    const ad = this._num('adblue'); if (ad !== null && ad <= c.low_adblue_km) a.push({ lvl: 'info', icon: 'mdi:water', text: this._t('a_adblue', { v: this._fmt('adblue') }), key: this._map.adblue });
    const ok = this._so('oil_ok'); if (ok) { const o = this._open(ok); const bad = ok.entity_id.startsWith('binary_sensor.') ? ok.state === 'on' : /(low|niedrig|warn|nicht ok|not ok)/.test(pgNorm(ok.state)); if (bad && o !== null) a.push({ lvl: 'warn', icon: 'mdi:oil', text: this._t('a_oil'), key: ok.entity_id }); }
    const bso = this._so('battery') || this._so('battery_v');
    if (bso) { const v = parseFloat(bso.state); const isV = (bso.attributes.unit_of_measurement || '').toLowerCase() === 'v';
      if (!isNaN(v) && (isV ? v < 12.0 : v <= c.low_battery)) a.push({ lvl: 'warn', icon: 'mdi:car-battery', text: this._t('a_bat', { v: this._fmt(null, bso) }), key: bso.entity_id }); }
    for (const k of ['coolant', 'washer', 'brake_fluid', 'tyres']) { const so = this._so(k); if (so && so.entity_id.startsWith('binary_sensor.') && so.state === 'on') a.push({ lvl: 'warn', icon: 'mdi:alert', text: this._t(k) + ': ' + this._t('check'), key: so.entity_id }); }
    const ikm = this._num('insp_km'), id = this._num('insp_days');
    if ((ikm !== null && Math.abs(ikm) <= c.warn_service_km) || (id !== null && Math.abs(id) <= c.warn_service_days)) a.push({ lvl: 'info', icon: 'mdi:wrench', text: this._t('a_insp'), key: this._map.insp_days || this._map.insp_km });
    const okm = this._num('oil_km'), od = this._num('oil_days');
    if ((okm !== null && Math.abs(okm) <= c.warn_service_km) || (od !== null && Math.abs(od) <= c.warn_service_days)) a.push({ lvl: 'info', icon: 'mdi:oil', text: this._t('a_oilc'), key: this._map.oil_days || this._map.oil_km });
    return a;
  }

  /* ---- render */
  _signature() {
    const parts = [this._tab, this._view, this._flash ? 1 : 0, this._lang, this._dataTs || 0, this._hass.states['sun.sun']?.state, this._minute];
    for (const x of this._cand || []) { const so = this._hass.states[x.eid]; parts.push(so ? so.state : '') ; }
    for (const v of Object.values(this._map || {})) for (const e of [].concat(v)) { const so = this._hass.states[e]; parts.push(so ? so.state : ''); }
    return parts.join('|');
  }
  _render() {
    if (!this._config || !this._hass) return;
    this._resolve();
    this._activate();
    if (!this._built) this._buildShell();
    const sig = this._signature();
    if (sig === this._sig) return; this._sig = sig;
    const st = this._model();
    this._loadData();
    this._renderStage(st);
    this._renderBody(st);
  }
  _buildShell() {
    const c = this._config, root = this.shadowRoot;
    this._kill3d();
    root.innerHTML = `<style>${this._css()}</style>
      <ha-card>
        <div class="stage ${this._src ? 'has-img' : 'no-img'}" style="--pg-h:${Number(c.stage_height) || 230}px">
          <div class="studio"></div>
          ${this._src ? `<div class="photo"><div class="tilt"><img class="car" src="${pgEsc(this._src)}" alt="" draggable="false"><img class="refl" src="${pgEsc(this._src)}" alt="" draggable="false">
            <i class="glow head" style="left:${c.headlight_x}%;top:${c.headlight_y}%"></i><i class="glow tail" style="left:${c.taillight_x}%;top:${c.taillight_y}%"></i></div>
            <div class="speed"><i></i><i></i><i></i><i></i></div></div>
            <canvas class="gl"></canvas><div class="hint">${pgEsc(this._t('drag'))}</div>` : `<div class="schem-hero"></div>`}
          <div class="ov"></div>
        </div>
        <div class="dyn"></div>
      </ha-card>`;
    this._built = true; this._sig = null;
    const stage = root.querySelector('.stage');
    const carImg = root.querySelector('img.car');
    if (carImg && this._src !== PG_CAR) carImg.addEventListener('error', () => { if (this._config.default_car === false) return; console.warn('Sleipnir Car Card: Bild nicht gefunden –', this._src, '→ eingebautes Auto'); this._src = PG_CAR; this._built = false; this._sig = null; this._render(); }, { once: true });
    if (this._src && c.show_tilt) {
      const tilt = root.querySelector('.tilt');
      stage.addEventListener('pointermove', (e) => {
        if (this._view !== 'photo') return; const r = stage.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        tilt.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 10}deg) translateZ(10px)`;
      });
      stage.addEventListener('pointerleave', () => { tilt.style.transform = ''; });
    }
    root.addEventListener('click', (e) => this._onClick(e));
  }
  _ensure3d(st) {
    const c = this._config, root = this.shadowRoot;
    if (this._view !== '3d' || !this._src) { this._kill3d(); return; }
    const apply = () => {
      if (!this._car3d) return;
      const b = (x) => (x ? 1 : 0);
      this._car3d.set({
        dl: [b(st.door.fl || st.doorsAny), b(st.door.rl), b(st.win.fl || st.winAny), b(st.win.rl)],
        dr: [b(st.door.fr), b(st.door.rr), b(st.win.fr), b(st.win.rr)], hood: b(st.hood), trunk: b(st.trunk),
        lights: this._flash ? 1 : (st.lights ? 0.45 : (this._night && st.moving ? 0.7 : 0)), moving: st.moving ? 1 : 0,
      });
    };
    if (this._car3d) { apply(); return; }
    if (this._loading3d) return; this._loading3d = true;
    const img = new Image(); img.decoding = 'async';
    img.onload = () => {
      if (/^data:image\/svg/.test(img.src) && !img._raster) {
        // rasterise SVG first – WebGL textures from SVG images are unreliable
        const cv = document.createElement('canvas'); cv.width = img.naturalWidth || 1200; cv.height = img.naturalHeight || 394;
        cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
        img._raster = true; img.src = cv.toDataURL('image/png'); return;
      }
      this._loading3d = false; if (this._view !== '3d') return;
      try {
        const cv = root.querySelector('canvas.gl'); if (!cv) return;
        const n = (x) => { const m = pgColor(x, 'rgb(0,0,0)').match(/\d+/g) || [0, 0, 0]; return m.slice(0, 3).map((v) => v / 255); };
        this._car3d = new PgCar3D(cv, img, {
          auto_rotate: c.auto_rotate !== false, body: n(c.body_color), warn: n(c.warn_color),
          hl: [c.headlight_x / 100, c.headlight_y / 100, c.taillight_x / 100, c.taillight_y / 100],
          wheel_f: c.wheel_front_x / 100, wheel_b: c.wheel_rear_x / 100, wheel_y: c.wheel_y / 100, wheel_r: c.wheel_radius / 100,
          doors: [[c.door_front_start / 100, c.door_split / 100], [c.door_split / 100, c.door_rear_end / 100]],
          door_top: c.door_top / 100, door_bottom: c.door_bottom / 100, belt: c.belt_line / 100,
          door_angle: (c.door_angle * Math.PI) / 180, rotate_speed: (c.rotate_speed * Math.PI) / 180, zoom: c.zoom_3d || 1,
        });
        apply();
      } catch (e) { console.warn('Sleipnir Car Card: 3D not available', e); this._view = 'photo'; this._sig = null; this._render(); }
    };
    img.onerror = () => { this._loading3d = false; };
    img.src = this._src;
  }
  _kill3d() { if (this._car3d) { this._car3d.destroy(); this._car3d = null; } }

  _renderStage(st) {
    const c = this._config, root = this.shadowRoot, stage = root.querySelector('.stage');
    stage.classList.toggle('v3d', this._view === '3d');
    stage.classList.toggle('moving', st.moving === true);
    stage.classList.toggle('lights', st.lights === true);
    stage.classList.toggle('flash', !!this._flash);
    const el = parseFloat(this._hass.states['sun.sun']?.attributes?.elevation);
    const phase = !c.day_night || isNaN(el) ? '' : el > 6 ? 'day' : el > -6 ? 'dusk' : 'night';
    this._night = phase === 'night';
    for (const ph of ['day', 'dusk', 'night']) stage.classList.toggle(ph, ph === phase);
    stage.classList.toggle('nightdrive', this._night && st.moving === true);
    if (!this._src) root.querySelector('.schem-hero').innerHTML = this._schematic(st, false);
    this._ensure3d(st);
    const devName = this._cand?.[0]?.dev || '';
    const title = c.name || devName || 'Sleipnir';
    const sub = c.subtitle || [this._so('mileage') ? this._fmt('mileage') : null].filter(Boolean).join(' · ');
    const chips = [];
    if (st.unlocked !== null) chips.push(`<span class="chip ${st.unlocked ? 'warn' : 'ok'}" data-entity="${pgEsc(this._map.lock_main || this._map.lock_fl || '')}"><ha-icon icon="${st.unlocked ? 'mdi:lock-open-variant' : 'mdi:lock'}"></ha-icon>${this._t(st.unlocked ? 'unlocked' : 'locked')}</span>`);
    const nOpen = st.openList.length;
    if (Object.values(st.door).some((x) => x !== null) || this._map.doors_all) chips.push(`<span class="chip ${nOpen ? 'warn blink' : 'ok'}" data-tab="doors"><ha-icon icon="mdi:car-door"></ha-icon>${nOpen ? this._t('n_open', { n: nOpen }) : this._t('all_closed')}</span>`);
    if (st.moving !== null) chips.push(`<span class="chip ${st.moving ? 'acc' : ''}" data-entity="${pgEsc(this._map.moving)}"><ha-icon icon="${st.moving ? 'mdi:car-speed-limiter' : 'mdi:parking'}"></ha-icon>${this._t(st.moving ? 'moving' : 'parked')}</span>`);
    const fcx = this._forecast(); const otx = this._num('outside_temp');
    if ((otx !== null && otx <= c.frost_temp) || (fcx?.minT != null && fcx.minT <= 0)) chips.push(`<span class="chip frost" data-entity="${pgEsc(this._map.outside_temp || '')}"><ha-icon icon="mdi:snowflake"></ha-icon>Frost</span>`);
    if (this._so('outside_temp') && this._fmt('outside_temp') !== '–') chips.push(`<span class="chip" data-entity="${pgEsc(this._map.outside_temp)}"><ha-icon icon="mdi:thermometer"></ha-icon>${pgEsc(this._fmt('outside_temp'))}</span>`);
    const seen = this._so('last_seen') ? 'last_seen' : (this._so('last_update') ? 'last_update' : null);
    if (seen) chips.push(`<span class="chip dim" data-entity="${pgEsc(this._map[seen])}"><ha-icon icon="mdi:cloud-sync"></ha-icon>${pgEsc(this._fmt(seen))}</span>`);
    const toggle = this._src && c.show_view_toggle ? `<button class="vt" data-action="view"><ha-icon icon="${this._view === '3d' ? 'mdi:image' : 'mdi:rotate-3d-variant'}"></ha-icon>${this._t(this._view === '3d' ? 'viewphoto' : 'view3d')}</button>` : '';
    root.querySelector('.ov').innerHTML = `
      <div class="ttl"><div class="name">${pgEsc(title)}</div>${sub ? `<div class="sub">${pgEsc(sub)}</div>` : ''}</div>${toggle}
      <div class="chips">${chips.join('')}</div>`;
  }

  _renderBody(st) {
    const c = this._config, root = this.shadowRoot, dyn = root.querySelector('.dyn');
    if (!(c.devices || []).length && !Object.keys(c.entities || {}).length) { dyn.innerHTML = `<div class="empty"><ha-icon icon="mdi:car-search"></ha-icon>${this._t('no_device')}</div>`; return; }
    let html = '';
    if (c.show_alerts) {
      const al = this._alerts(st);
      if (al.length) html += `<div class="alerts">${al.map((a) => `<div class="alert ${a.lvl}" ${a.key ? `data-entity="${pgEsc(a.key)}"` : ''}><span class="dot"></span><ha-icon icon="${a.icon}"></ha-icon><span>${pgEsc(a.text)}</span></div>`).join('')}</div>`;
    }
    if (c.show_actions) html += this._actions(st);
    const tabs = (c.tabs || []).filter((t) => ['overview', 'doors', 'consumption', 'trips', 'location', 'service', 'details'].includes(t));
    if (!tabs.includes(this._tab)) this._tab = tabs[0];
    if (tabs.length > 1) html += `<div class="tabs">${tabs.map((t) => `<div class="tab ${t === this._tab ? 'active' : ''}" data-tab="${t}">${this._t(t)}</div>`).join('')}</div>`;
    html += `<div class="body">${this['_tab_' + this._tab] ? this['_tab_' + this._tab](st) : ''}</div>`;
    dyn.innerHTML = html;
  }
  _actions(st) {
    const b = [];
    if (this._map.flash) b.push(`<button class="btn" data-action="flash"><ha-icon icon="mdi:car-light-high"></ha-icon><span>${this._t('flash')}</span></button>`);
    const lk = this._so('lock_main');
    if (lk && lk.entity_id.startsWith('lock.')) b.push(`<button class="btn ${st.unlocked ? 'warn' : ''}" data-action="lock"><ha-icon icon="${st.unlocked ? 'mdi:lock' : 'mdi:lock-open-variant'}"></ha-icon><span>${this._t(st.unlocked ? 'lock' : 'unlock')}</span></button>`);
    if (this._map.refresh) b.push(`<button class="btn" data-action="refresh"><ha-icon icon="mdi:refresh"></ha-icon><span>${this._t('refresh')}</span></button>`);
    if (this._map.position) b.push(`<button class="btn" data-action="more" data-entity="${pgEsc(this._map.position)}"><ha-icon icon="mdi:map-marker"></ha-icon><span>${this._t('locate')}</span></button>`);
    return b.length ? `<div class="actions">${b.join('')}</div>` : '';
  }
  _tile(key, label, icon, extra = '') {
    if (!this._so(key)) return '';
    return `<div class="tile" data-entity="${pgEsc(this._map[key])}"><div class="l"><ha-icon icon="${icon}"></ha-icon>${pgEsc(label)}</div><div class="v">${pgEsc(this._fmt(key))}</div>${extra}</div>`;
  }
  _barHtml(pct, color) { pct = Math.max(0, Math.min(100, pct)); return `<div class="bar"><i style="width:${pct}%;background:${color}"></i></div>`; }
  _lvlColor(p, lo = 15, mid = 30) { return p <= lo ? 'var(--pg-warn)' : p <= mid ? 'var(--pg-amber)' : 'var(--pg-ok)'; }

  _gauge() {
    const fuel = this._num('fuel'); const rangeKey = this._so('range') ? 'range' : (this._so('range_primary') ? 'range_primary' : null);
    if (fuel === null && !rangeKey) return '';
    const p = fuel ?? 0, R = 52, C = 2 * Math.PI * R, arc = C * 0.75;
    const col = this._lvlColor(p, this._config.low_fuel, this._config.low_fuel * 2);
    const rng = rangeKey ? this._num(rangeKey) : null;
    const ru = rangeKey ? (this._so(rangeKey).attributes.unit_of_measurement || 'km') : '';
    return `<div class="gauge" data-entity="${pgEsc(this._map.fuel || this._map[rangeKey])}">
      <svg viewBox="0 0 140 140"><defs><linearGradient id="g${this._uid}" x1="0" x2="1"><stop offset="0" stop-color="${col}" stop-opacity=".55"/><stop offset="1" stop-color="${col}"/></linearGradient></defs>
        <circle cx="70" cy="70" r="${R}" fill="none" stroke="rgba(127,127,127,.18)" stroke-width="11" stroke-linecap="round" stroke-dasharray="${arc} ${C}" transform="rotate(135 70 70)"/>
        <circle class="gfill" cx="70" cy="70" r="${R}" fill="none" stroke="url(#g${this._uid})" stroke-width="11" stroke-linecap="round" stroke-dasharray="${arc * p / 100} ${C}" transform="rotate(135 70 70)"/>
      </svg>
      <div class="gtxt"><ha-icon icon="mdi:gas-station"></ha-icon><div class="big">${rng !== null ? this._fmtNum(rng) : (fuel !== null ? this._fmtNum(fuel) : '–')}<small>${rng !== null ? ' ' + pgEsc(ru) : ' %'}</small></div>
        <div class="small">${fuel !== null && rng !== null ? this._fmtNum(fuel) + ' % ' + this._t('fuel') : this._t(rng !== null ? 'range' : 'fuel')}</div></div></div>`;
  }
  _level(key, label, icon, pctFn, low) {
    const so = this._so(key); if (!so) return '';
    let pct = null, txt = this._fmt(key), bad = false;
    const n = parseFloat(so.state);
    if (so.entity_id.startsWith('binary_sensor.')) { bad = so.state === 'on'; pct = bad ? 12 : 100; txt = bad ? this._t('check') : this._t('ok'); }
    else if (!isNaN(n)) { pct = pctFn ? pctFn(n, so) : n; }
    else { const t = pgNorm(so.state); bad = /(low|niedrig|warn|check|pruefen|nicht ok|not ok|leer|empty)/.test(t); pct = /(ok|normal|good|gut|full|voll)/.test(t) ? 100 : (bad ? 12 : null); }
    if (pct !== null) { pct = Math.max(0, Math.min(100, pct)); if (low !== undefined && pct <= low) bad = true; }
    const col = bad ? 'var(--pg-warn)' : pct === null ? 'var(--pg-acc)' : this._lvlColor(pct, low ?? 15, (low ?? 15) * 2);
    return `<div class="lvl ${bad ? 'bad' : ''}" data-entity="${pgEsc(so.entity_id)}"><ha-icon icon="${icon}"></ha-icon><span class="ll">${pgEsc(label)}</span>
      <div class="lb">${pct !== null ? `<i style="width:${pct}%;background:${col}"></i>` : ''}</div><span class="lv">${pgEsc(txt)}</span></div>`;
  }
  _levels() {
    const c = this._config;
    const volt = (v) => ((v - 11.8) / (12.8 - 11.8)) * 100;
    const batKey = this._so('battery') ? 'battery' : (this._so('battery_v') ? 'battery_v' : null);
    const batFn = (v, so) => ((so.attributes.unit_of_measurement || '').toLowerCase() === 'v' ? volt(v) : v);
    const html = [
      this._level('fuel', this._t('fuel_l'), 'mdi:gas-station', null, c.low_fuel),
      this._level('adblue', this._t('adblue'), 'mdi:water-outline', (v) => (v / (c.adblue_max_km || 15000)) * 100, (c.low_adblue_km / (c.adblue_max_km || 15000)) * 100),
      this._level('oil_level', this._t('oil'), 'mdi:oil', null, 20),
      batKey ? this._level(batKey, this._t('battery'), 'mdi:car-battery', batFn, c.low_battery) : '',
      this._level('coolant', this._t('coolant'), 'mdi:coolant-temperature'),
      this._level('washer', this._t('washer'), 'mdi:wiper-wash'),
      this._level('brake_fluid', this._t('brake_fluid'), 'mdi:car-brake-fluid-level'),
      this._level('tyres', this._t('tyres'), 'mdi:car-tire-alert'),
    ].join('');
    return html ? `<div class="grp levels"><div class="gh">${this._t('levels')}</div>${html}</div>` : '';
  }
  _tab_overview(st) {
    const ad = this._num('adblue'), oil = this._num('oil_level');
    const adTile = this._so('adblue') ? `<div class="tile" data-entity="${pgEsc(this._map.adblue)}"><div class="l"><ha-icon icon="mdi:water-outline"></ha-icon>${this._t('adblue')}</div><div class="v">${pgEsc(this._fmt('adblue'))}</div>${ad !== null ? this._barHtml(ad / 150, ad <= this._config.low_adblue_km ? 'var(--pg-amber)' : 'var(--pg-acc)') : ''}</div>` : '';
    const oilTile = this._so('oil_level') ? `<div class="tile" data-entity="${pgEsc(this._map.oil_level)}"><div class="l"><ha-icon icon="mdi:oil"></ha-icon>${this._t('oil')}</div><div class="v">${pgEsc(this._fmt('oil_level'))}</div>${oil !== null ? this._barHtml(oil, this._lvlColor(oil, 20, 35)) : ''}</div>` : '';
    const pos = this._so('position');
    const posTxt = pos ? (pos.state === 'home' ? this._t('home') : pos.state === 'not_home' ? this._t('away') : this._fmt('position')) : '';
    void adTile; void oilTile;
    return `<div class="ov-grid">${this._gauge()}<div class="tiles">
        ${this._tile('mileage', this._t('mileage'), 'mdi:counter')}
        ${this._tile('outside_temp', this._t('temp'), 'mdi:thermometer')}
        ${pos ? `<div class="tile" data-entity="${pgEsc(pos.entity_id)}"><div class="l"><ha-icon icon="mdi:map-marker"></ha-icon>${this._t('position')}</div><div class="v">${pgEsc(posTxt)}</div></div>` : ''}
        ${this._tile('park_time', this._t('park_time'), 'mdi:parking')}
      </div></div>${this._levels()}`;
  }
  _schematic(st, tilt = true) {
    const id = this._uid, cls = (o) => (o === true ? 'open' : o === null ? 'na' : '');
    const door = (p, x, y, h, side) => {
      const o = st.door[p] || (st.doorsAny && p === 'fl'); const hx = x + 5, ang = side === 'l' ? 40 : -40;
      return `<g class="door ${cls(o)}" data-entity="${pgEsc(this._map['door_' + p] || '')}">${o ? `<animateTransform attributeName="transform" type="rotate" from="0 ${hx} ${y}" to="${ang} ${hx} ${y}" dur=".7s" fill="freeze"/>` : ''}<rect x="${x}" y="${y}" width="10" height="${h}" rx="4"/></g>`;
    };
    const win = (p, x, y, h) => `<rect class="win ${cls(st.win[p])}" x="${x}" y="${y}" width="8" height="${h}" rx="3" data-entity="${pgEsc(this._map['window_' + p] || this._map['winpos_' + p] || '')}"/>`;
    const lockIc = st.unlocked === null ? '' : `<g transform="translate(110 232)" class="lk ${st.unlocked ? 'un' : ''}"><circle r="17"/><path d="${st.unlocked ? 'M-6 -2 v-6 a6 6 0 0 1 12 0' : 'M-6 -2 v-5 a6 6 0 0 1 12 0 v5'}" fill="none" stroke-width="2.6"/><rect x="-8" y="-2" width="16" height="12" rx="2.5"/></g>`;
    return `<svg class="schem ${tilt ? 'tilted' : ''}" viewBox="0 0 220 420">
      <defs><linearGradient id="b${id}" x1="0" x2="1"><stop offset="0" stop-color="var(--pg-body2)"/><stop offset=".5" stop-color="var(--pg-body)"/><stop offset="1" stop-color="var(--pg-body2)"/></linearGradient>
      <radialGradient id="hl${id}"><stop offset="0" stop-color="#fff8d0" stop-opacity=".95"/><stop offset="1" stop-color="#fff8d0" stop-opacity="0"/></radialGradient>
      <radialGradient id="tl${id}"><stop offset="0" stop-color="#ff3b30" stop-opacity=".9"/><stop offset="1" stop-color="#ff3b30" stop-opacity="0"/></radialGradient></defs>
      <ellipse cx="110" cy="214" rx="96" ry="200" fill="rgba(0,0,0,.25)"/>
      <g class="road"><rect x="4" y="0" width="3" height="40"/><rect x="4" y="140" width="3" height="40"/><rect x="4" y="280" width="3" height="40"/><rect x="213" y="70" width="3" height="40"/><rect x="213" y="210" width="3" height="40"/><rect x="213" y="350" width="3" height="40"/></g>
      <g class="wheels"><rect x="24" y="74" width="18" height="54" rx="7"/><rect x="178" y="74" width="18" height="54" rx="7"/><rect x="24" y="292" width="18" height="54" rx="7"/><rect x="178" y="292" width="18" height="54" rx="7"/></g>
      <path class="bodyp" fill="url(#b${id})" d="M110 16 C150 16 178 24 182 58 L186 150 L186 300 C186 362 180 398 150 404 L70 404 C40 398 34 362 34 300 L34 150 L38 58 C42 24 70 16 110 16 Z"/>
      <path class="hood ${cls(st.hood)}" data-entity="${pgEsc(this._map.hood || '')}" d="M48 58 C52 32 76 24 110 24 C144 24 168 32 172 58 L176 120 L44 120 Z"/>
      <path class="glass" d="M50 128 L170 128 L160 170 L60 170 Z"/>
      <rect class="roof" x="60" y="174" width="100" height="114" rx="12"/>
      <path class="glass" d="M60 292 L160 292 L168 326 L52 326 Z"/>
      <path class="trunk ${cls(st.trunk)}" data-entity="${pgEsc(this._map.trunk || '')}" d="M46 332 L174 332 L172 372 C170 394 150 398 110 398 C70 398 50 394 48 372 Z"/>
      ${win('fl', 46, 174, 54)}${win('rl', 46, 232, 56)}${win('fr', 166, 174, 54)}${win('rr', 166, 232, 56)}
      ${door('fl', 29, 150, 74, 'l')}${door('rl', 29, 228, 66, 'l')}${door('fr', 181, 150, 74, 'r')}${door('rr', 181, 228, 66, 'r')}
      <ellipse cx="28" cy="152" rx="7" ry="4" class="mirror"/><ellipse cx="192" cy="152" rx="7" ry="4" class="mirror"/>
      <g class="lights-f"><ellipse cx="66" cy="30" rx="22" ry="10" fill="url(#hl${id})"/><ellipse cx="154" cy="30" rx="22" ry="10" fill="url(#hl${id})"/></g>
      <g class="lights-r"><ellipse cx="66" cy="398" rx="22" ry="8" fill="url(#tl${id})"/><ellipse cx="154" cy="398" rx="22" ry="8" fill="url(#tl${id})"/></g>
      ${lockIc}
    </svg>`;
  }
  _row(label, key, icon, good) {
    const so = this._so(key); if (!so) return '';
    const o = this._open(so); const bad = good === 'closed' ? o === true : false;
    return `<div class="row ${bad ? 'bad' : ''}" data-entity="${pgEsc(so.entity_id)}"><ha-icon icon="${icon}"></ha-icon><span class="rl">${pgEsc(label)}</span><span class="rv">${pgEsc(this._fmt(key))}</span></div>`;
  }
  _tab_doors(st) {
    const P = ['fl', 'fr', 'rl', 'rr'];
    const doors = P.map((p) => this._row(this._t('door_' + p), 'door_' + p, 'mdi:car-door', 'closed')).join('') + this._row(this._t('doors_h'), 'doors_all', 'mdi:car-door', 'closed');
    const wins = P.map((p) => this._row(this._t('window_' + p), this._so('window_' + p) ? 'window_' + p : 'winpos_' + p, 'mdi:car-windshield-outline', 'closed')).join('') + this._row(this._t('windows'), 'windows_all', 'mdi:car-windshield-outline', 'closed');
    const locks = this._row(this._t('locks'), 'lock_main', 'mdi:car-key', 'closed') + P.map((p) => this._row(this._t('lock_' + p), 'lock_' + p, 'mdi:lock', 'closed')).join('') + this._row(this._t('hood_lock'), 'hood_lock', 'mdi:lock', 'closed') + this._row(this._t('trunk_lock'), 'trunk_lock', 'mdi:lock', 'closed');
    const other = this._row(this._t('hood'), 'hood', 'mdi:car-select', 'closed') + this._row(this._t('trunk'), 'trunk', 'mdi:car-back', 'closed') + this._row(this._t('parking_brake'), 'parking_brake', 'mdi:car-brake-parking') + this._row(this._t('parking_lights'), 'parking_lights', 'mdi:car-parking-lights');
    const grp = (t, h) => (h ? `<div class="grp"><div class="gh">${t}</div>${h}</div>` : '');
    return `<div class="doors-grid"><div class="schem-wrap ${st.moving ? 'moving' : ''} ${st.lights ? 'lights' : ''} ${this._flash ? 'flash' : ''}">${this._schematic(st, true)}</div>
      <div class="lists">${grp(this._t('doors_h'), doors)}${grp(this._t('windows'), wins)}${grp(this._t('locks'), locks)}${grp(this._t('other'), other)}</div></div>`;
  }
  _svc(title, icon, kmKey, dKey, nextKey, ivKm, ivD) {
    const km = this._num(kmKey), d = this._num(dKey);
    if (km === null && d === null && !this._so(nextKey)) return '';
    const kmA = km !== null ? Math.abs(km) : null, dA = d !== null ? Math.abs(d) : null;
    const pk = kmA !== null ? (kmA / ivKm) * 100 : null, pd = dA !== null ? (dA / ivD) * 100 : null;
    const worst = Math.min(pk ?? 100, pd ?? 100);
    return `<div class="svc" data-entity="${pgEsc(this._map[nextKey] || this._map[dKey] || this._map[kmKey])}">
      <div class="sh"><ha-icon icon="${icon}"></ha-icon><b>${title}</b>${this._so(nextKey) ? `<span class="due">${this._t('due')} ${pgEsc(this._fmt(nextKey))}</span>` : ''}</div>
      ${kmA !== null ? `<div class="sl"><span>${this._t('left_km', { v: this._fmtNum(kmA) })}</span><span>${this._fmtNum(ivKm)} km</span></div>${this._barHtml(pk, this._lvlColor(worst, 5, 15))}` : ''}
      ${dA !== null ? `<div class="sl"><span>${this._t('left_days', { v: this._fmtNum(dA) })}</span><span>${this._fmtNum(ivD)} d</span></div>${this._barHtml(pd, this._lvlColor(worst, 5, 15))}` : ''}
    </div>`;
  }
  _tab_service() {
    const c = this._config;
    const oilOk = this._so('oil_ok');
    return `<div class="svc-grid">
      ${this._svc(this._t('inspection'), 'mdi:wrench-clock', 'insp_km', 'insp_days', 'insp_next', c.inspection_interval_km, c.inspection_interval_days)}
      ${this._svc(this._t('oil_change'), 'mdi:oil', 'oil_km', 'oil_days', 'oil_next', c.oil_interval_km, c.oil_interval_days)}
      ${this._batBox()}
      </div><div class="tiles mt">
      ${this._tile('oil_level', this._t('oil'), 'mdi:oil-level', this._num('oil_level') !== null ? this._barHtml(this._num('oil_level'), this._lvlColor(this._num('oil_level'), 20, 35)) : '')}
      ${oilOk ? `<div class="tile" data-entity="${pgEsc(oilOk.entity_id)}"><div class="l"><ha-icon icon="mdi:oil"></ha-icon>${this._t('oil')} ${this._t('status')}</div><div class="v">${pgEsc(this._fmt('oil_ok'))}</div></div>` : ''}
      ${this._tile('service_state', this._t('service_state'), 'mdi:clipboard-check-outline')}
      ${this._tile('adblue', this._t('adblue'), 'mdi:water-outline')}
      </div>`;
  }
  _tab_trips() {
    const y = this._num('km_year'); const perDay = y !== null ? y / Math.max(1, Math.ceil((Date.now() - new Date(new Date().getFullYear(), 0, 1)) / 86400000)) : null;
    const rows = this._dailyKm();
    return `${rows.length ? this._chart(rows) : (this._map.mileage ? this._noData() : '')}<div class="tiles big mt">
      ${this._tile('mileage', this._t('mileage'), 'mdi:counter')}
      ${this._tile('km_day', this._t('today'), 'mdi:calendar-today')}
      ${this._tile('km_month', this._t('month'), 'mdi:calendar-month')}
      ${this._tile('km_year', this._t('year'), 'mdi:calendar')}
      ${perDay !== null ? `<div class="tile"><div class="l"><ha-icon icon="mdi:chart-line"></ha-icon>${this._t('per_day')}</div><div class="v">${this._fmtNum(perDay, 1)} km</div></div>` : ''}
      ${this._tile('range', this._t('range'), 'mdi:map-marker-distance')}
      ${this._tile('park_time', this._t('park_time'), 'mdi:parking')}
      ${this._tile('last_update', this._t('last_update'), 'mdi:update')}
      </div>`;
  }
  _chart(rows) {
    if (!rows.length) return '';
    const W = 600, Hh = 150, pad = 22, max = Math.max(10, ...rows.map((r) => r.km)), bw = (W - pad) / rows.length;
    const avg = rows.reduce((s, r) => s + r.km, 0) / rows.length, tot = rows.reduce((s, r) => s + r.km, 0);
    const y = (v) => Hh - 18 - (v / max) * (Hh - 30);
    const fmtD = (d) => d.toLocaleDateString(this._lang === 'de' ? 'de-DE' : 'en-GB', { day: '2-digit', month: '2-digit' });
    const bars = rows.map((r, i) => {
      const x = pad + i * bw + bw * 0.15, top = y(r.km), hgt = Math.max(0, Hh - 18 - top);
      const lbl = (i % Math.ceil(rows.length / 6) === 0 || i === rows.length - 1) ? `<text x="${x + bw * 0.35}" y="${Hh - 4}" class="ax" text-anchor="middle">${fmtD(r.d)}</text>` : '';
      return `<g><title>${fmtD(r.d)}: ${this._fmtNum(r.km)} km</title><rect x="${x}" y="${top}" width="${bw * 0.7}" height="${hgt}" rx="2" fill="url(#kb${this._uid})" ${r.km === 0 ? 'opacity=".25"' : ''}/></g>${lbl}`;
    }).join('');
    return `<div class="chartbox"><div class="ch"><b>${this._t('km_per_day')}</b><span>${this._t('avg')} ${this._fmtNum(avg, 1)} km · ${this._t('total')} ${this._fmtNum(tot)} km</span></div>
      <svg viewBox="0 0 ${W} ${Hh}" class="chart" preserveAspectRatio="none"><defs><linearGradient id="kb${this._uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--pg-acc)"/><stop offset="1" stop-color="var(--pg-acc)" stop-opacity=".35"/></linearGradient></defs>
      <text x="0" y="${y(max) + 4}" class="ax">${this._fmtNum(max)}</text><line x1="${pad}" x2="${W}" y1="${y(max)}" y2="${y(max)}" class="gl"/>
      ${bars}<line x1="${pad}" x2="${W}" y1="${y(avg)}" y2="${y(avg)}" class="avg"/><text x="${W - 2}" y="${y(avg) - 4}" class="ax" text-anchor="end">Ø ${this._fmtNum(avg)}</text></svg></div>`;
  }
  _noData() { return `<div class="hintbox"><ha-icon icon="mdi:chart-timeline-variant"></ha-icon>${this._t(this._dataTs ? 'no_hist' : 'loading')}</div>`; }
  _tab_consumption() {
    const c = this._config, fs = this._fuelStats(), pr = this._prices(), cur = '€';
    const money = (v) => new Intl.NumberFormat(this._lang === 'de' ? 'de-DE' : 'en-US', { style: 'currency', currency: 'EUR' }).format(v);
    let html = '<div class="tiles big">';
    html += `<div class="tile"><div class="l"><ha-icon icon="mdi:gauge"></ha-icon>${this._t('cons_avg')}</div><div class="v">${fs?.l100 ? this._fmtNum(fs.l100, 1) + ' l/100 km' : '–'}</div><div class="sm">${fs ? this._t('period', { d: Math.round(fs.days) }) + ' · ' + this._fmtNum(fs.km ?? 0) + ' km · ' + this._fmtNum(fs.liters, 1) + ' l' : this._t('est')}</div></div>`;
    if (pr) {
      html += `<div class="tile"><div class="l"><ha-icon icon="mdi:cash"></ha-icon>${this._t('cost_30')}</div><div class="v">${fs ? money(fs.l30 * pr.price) : '–'}</div><div class="sm">${this._t('price_now')}</div></div>`;
      html += `<div class="tile"><div class="l"><ha-icon icon="mdi:cash-multiple"></ha-icon>${this._t('cost_100')}</div><div class="v">${fs?.l100 ? money(fs.l100 * pr.price) : '–'}</div></div>`;
      html += `<div class="tile" data-entity="${pgEsc(pr.so.entity_id)}"><div class="l"><ha-icon icon="mdi:gas-station"></ha-icon>${this._t('cheapest', { f: c.fuel_type === 'diesel' ? 'Diesel' : c.fuel_type })}</div><div class="v">${this._fmtNum(pr.price, 3)} ${cur}</div><div class="sm">${pgEsc(pr.where)}</div></div>`;
    }
    html += '</div>';
    if (!fs) return html + this._noData();
    html += `<div class="grp mt"><div class="gh">${this._t('refuels')}</div>`;
    if (!fs.refuels.length) html += `<div class="row dim">${this._t('refuel_none')}</div>`;
    for (const r of fs.refuels) {
      const d = new Date(r.t).toLocaleString(this._lang === 'de' ? 'de-DE' : 'en-GB', { weekday: 'short', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
      html += `<div class="row" data-entity="${pgEsc(this._map.fuel)}"><ha-icon icon="mdi:gas-station-outline"></ha-icon><span class="rl">${pgEsc(d)}${r.km !== null ? ' · ' + this._fmtNum(r.km) + ' km' : ''}</span>
        <span class="rv">≈ ${this._fmtNum(r.liters, 1)} l${pr ? ' · ' + money(r.liters * pr.price) : ''} <small>${this._fmtNum(r.from)}→${this._fmtNum(r.to)} %</small></span></div>`;
    }
    return html + '</div>';
  }
  _tab_location() {
    const c = this._config, pos = this._so('position');
    if (!pos) return `<div class="hintbox"><ha-icon icon="mdi:map-marker-off"></ha-icon>${this._t('position')}: –</div>`;
    const lat = parseFloat(pos.attributes.latitude), lon = parseFloat(pos.attributes.longitude);
    const home = this._hass.states['zone.home']?.attributes;
    const z = Math.min(19, Math.max(3, Number(c.map_zoom) || 15)), nT = 2 ** z;
    const tx = (lo) => ((lo + 180) / 360) * nT, ty = (la) => ((1 - Math.log(Math.tan((la * Math.PI) / 180) + 1 / Math.cos((la * Math.PI) / 180)) / Math.PI) / 2) * nT;
    let map = '';
    if (!isNaN(lat) && !isNaN(lon)) {
      const xt = tx(lon), yt = ty(lat), tiles = [];
      for (let dx = -3; dx <= 3; dx++) for (let dy = -2; dy <= 2; dy++) {
        const X = Math.floor(xt) + dx, Y = Math.floor(yt) + dy; if (Y < 0 || Y >= nT) continue;
        const style = { dark: 'dark_all', light: 'light_all', voyager: 'rastertiles/voyager' }[c.map_style || (c.map_dark ? 'dark' : 'voyager')] || 'dark_all';
        const key = String(c.map_api_key || '').trim();
        const tpl = c.map_tiles && !/tile\.openstreetmap\.org/.test(c.map_tiles) ? c.map_tiles
          : `https://basemaps.cartocdn.com/${style}/{z}/{x}/{y}${(window.devicePixelRatio || 1) > 1 ? '@2x' : ''}.png${key ? '?key=' + encodeURIComponent(key) : ''}`;
        const url = String(tpl).replace('{z}', z).replace('{key}', encodeURIComponent(key)).replace('{x}', ((X % nT) + nT) % nT).replace('{y}', Y).replace('{s}', 'abcd'[(((X + Y) % 4) + 4) % 4]);
        tiles.push(`<img src="${pgEsc(url)}" style="left:calc(50% + ${((X - xt) * 256).toFixed(1)}px);top:calc(50% + ${((Y - yt) * 256).toFixed(1)}px)" alt="" loading="lazy" draggable="false">`);
      }
      let homeMk = '';
      if (home && home.latitude !== undefined) {
        const hx = (tx(home.longitude) - xt) * 256, hy = (ty(home.latitude) - yt) * 256;
        if (Math.abs(hx) < 900 && Math.abs(hy) < 400 && (Math.abs(hx) > 6 || Math.abs(hy) > 6)) homeMk = `<div class="mk home" style="left:calc(50% + ${hx.toFixed(1)}px);top:calc(50% + ${hy.toFixed(1)}px)"><ha-icon icon="mdi:home"></ha-icon></div>`;
      }
      map = `<div class="map ${c.map_dark ? 'dark' : ''}" style="height:${Number(c.map_height) || 200}px" data-entity="${pgEsc(pos.entity_id)}">${tiles.join('')}${homeMk}
        <div class="mk car"><ha-icon icon="mdi:car"></ha-icon></div><div class="attr">© OpenStreetMap © CARTO</div>
        ${!c.map_tiles && !String(c.map_api_key || '').trim() ? `<div class="nokey"><ha-icon icon="mdi:key-alert"></ha-icon>${this._t('map_key')}</div>` : ''}</div>`;
    }
    let dist = null;
    if (home && !isNaN(lat)) {
      const R = 6371, dLa = ((lat - home.latitude) * Math.PI) / 180, dLo = ((lon - home.longitude) * Math.PI) / 180;
      const q = Math.sin(dLa / 2) ** 2 + Math.cos((lat * Math.PI) / 180) * Math.cos((home.latitude * Math.PI) / 180) * Math.sin(dLo / 2) ** 2;
      dist = 2 * R * Math.asin(Math.sqrt(q));
    }
    const posTxt = pos.state === 'home' ? this._t('home') : pos.state === 'not_home' ? this._t('away') : this._fmt('position');
    const sinceKey = this._so('park_time') ? this._fmt('park_time') : this._rel(pos.last_changed);
    const addr = pos.attributes.address || pos.attributes.location_name || '';
    return `${map}<div class="tiles mt">
      <div class="tile" data-entity="${pgEsc(pos.entity_id)}"><div class="l"><ha-icon icon="mdi:map-marker"></ha-icon>${this._t('position')}</div><div class="v">${pgEsc(posTxt)}</div>${addr ? `<div class="sm">${pgEsc(addr)}</div>` : ''}</div>
      ${dist !== null ? `<div class="tile"><div class="l"><ha-icon icon="mdi:home-export-outline"></ha-icon>${this._t('distance_home')}</div><div class="v">${dist < 1 ? this._fmtNum(dist * 1000) + ' m' : this._fmtNum(dist, 1) + ' km'}</div></div>` : ''}
      <div class="tile" data-entity="${pgEsc(this._map.park_time || pos.entity_id)}"><div class="l"><ha-icon icon="mdi:parking"></ha-icon>${this._t('park_time')}</div><div class="v">${pgEsc(sinceKey)}</div></div>
      </div>${!isNaN(lat) ? `<div class="links"><a href="https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=17/${lat}/${lon}" target="_blank" rel="noopener"><ha-icon icon="mdi:map"></ha-icon>OpenStreetMap</a><a href="https://www.google.com/maps/search/?api=1&query=${lat},${lon}" target="_blank" rel="noopener"><ha-icon icon="mdi:google-maps"></ha-icon>Google Maps</a></div>` : ''}`;
  }
  _batBox() {
    const bt = this._batTrend(); if (!bt || bt.pts.length < 2) return '';
    const W = 300, H = 60, xs = bt.pts.map((q) => q.x), ys = bt.pts.map((q) => q.y);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys) - 0.5, y1 = Math.max(...ys) + 0.5;
    const P = bt.pts.map((q) => [((q.x - x0) / Math.max(1, x1 - x0)) * W, H - ((q.y - y0) / Math.max(0.01, y1 - y0)) * (H - 6) - 3]);
    const bad = bt.slope !== null && (bt.volt ? bt.slope <= -0.05 : bt.slope <= -Math.abs(this._config.battery_trend_warn));
    const unit = bt.volt ? ' V' : ' %';
    return `<div class="svc" data-entity="${pgEsc(this._map[bt.key])}"><div class="sh"><ha-icon icon="mdi:car-battery"></ha-icon><b>${this._t('bat_trend')}</b>
      <span class="due nowrap ${bad ? 'badt' : ''}">${bt.slope !== null ? (bt.slope >= 0 ? '+' : '') + this._fmtNum(bt.slope, bt.volt ? 2 : 1) + unit + ' ' + this._t('per_week') : ''}</span></div>
      <svg viewBox="0 0 ${W} ${H}" class="spark" preserveAspectRatio="none"><polyline points="${P.map((q) => q.join(',')).join(' ')}" fill="none" stroke="${bad ? 'var(--pg-warn)' : 'var(--pg-ok)'}" stroke-width="2" vector-effect="non-scaling-stroke"/></svg></div>`;
  }
  _tab_details() {
    const groups = {};
    for (const x of this._cand || []) (groups[x.dev] = groups[x.dev] || []).push(x);
    return Object.entries(groups).map(([dev, list]) => `<div class="grp"><div class="gh">${pgEsc(dev)}</div>${list.sort((a, b) => a.name.localeCompare(b.name)).map((x) => {
      const so = this._hass.states[x.eid]; const icon = so.attributes.icon || '';
      return `<div class="row" data-entity="${pgEsc(x.eid)}">${icon ? `<ha-icon icon="${pgEsc(icon)}"></ha-icon>` : `<ha-state-icon></ha-state-icon>`}<span class="rl">${pgEsc(x.name)}</span><span class="rv">${pgEsc(this._fmt(null, so))}</span></div>`;
    }).join('')}</div>`).join('');
  }

  /* ---- interaction */
  _onClick(e) {
    const path = e.composedPath();
    const el = path.find((n) => n.dataset && (n.dataset.action || n.dataset.tab || n.dataset.entity));
    if (!el) return;
    const ds = el.dataset;
    if (ds.action) { this._action(ds.action, ds.entity); return; }
    if (ds.tab) { this._tab = ds.tab; this._sig = null; this._render(); return; }
    if (ds.entity) this._more(ds.entity);
  }
  _more(entityId) { if (!entityId) return; this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId }, bubbles: true, composed: true })); }
  _confirm(label) { return !this._config.confirm_actions || window.confirm(this._t('confirm', { a: label })); }
  _action(a, eid) {
    const h = this._hass;
    if (a === 'view') { this._view = this._view === '3d' ? 'photo' : '3d'; this._sig = null; this._render(); return; }
    if (a === 'more') { this._more(eid); return; }
    if (a === 'flash') {
      if (!this._confirm(this._t('flash'))) return;
      h.callService('button', 'press', { entity_id: this._map.flash });
      this._flash = true; this._sig = null; this._render();
      clearTimeout(this._flashT); this._flashT = setTimeout(() => { this._flash = false; this._sig = null; this._render(); }, 3500);
      return;
    }
    if (a === 'refresh') { h.callService('button', 'press', { entity_id: this._map.refresh }); this._spin(); return; }
    if (a === 'lock') {
      const so = this._so('lock_main'); const unl = this._open(so);
      if (!this._confirm(this._t(unl ? 'lock' : 'unlock'))) return;
      h.callService('lock', unl ? 'lock' : 'unlock', { entity_id: so.entity_id });
    }
  }
  _spin() { const b = this.shadowRoot.querySelector('[data-action="refresh"] ha-icon'); if (b) { b.classList.add('spin'); setTimeout(() => b.classList.remove('spin'), 2500); } }

  _css() {
    const c = this._config;
    return `
    ${pgThemeCss(c.theme)}
    :host{--pg-acc:${pgColor(c.accent_color, '#00b0ff')};--pg-warn:${pgColor(c.warn_color, '#ff5252')};--pg-ok:${pgColor(c.ok_color, '#4cc878')};--pg-amber:#ffb300;
      --pg-body:${pgColor(c.body_color, '#16181c')};--pg-body2:color-mix(in srgb,var(--pg-body) 70%,#000);}
    ha-card{overflow:hidden;padding:0;container-type:inline-size}
    ha-icon{--mdc-icon-size:18px}
    .stage{position:relative;height:var(--pg-h);overflow:hidden;perspective:900px;user-select:none;-webkit-user-select:none}
    .stage.no-img{height:auto;min-height:150px}
    .studio{position:absolute;inset:0;background:
      radial-gradient(60% 70% at 50% 38%,rgba(255,255,255,.16),transparent 70%),
      radial-gradient(90% 40% at 50% 100%,color-mix(in srgb,var(--pg-acc) 22%,transparent),transparent 70%),
      linear-gradient(180deg,#2b3038 0%,#15181d 62%,#0d0f12 100%)}
    .studio{transition:background 1.5s}
    .stage.day .studio{background:radial-gradient(70% 60% at 50% 20%,rgba(255,255,255,.55),transparent 70%),linear-gradient(180deg,#7fa6cf 0%,#b9cde0 52%,#5c636c 63%,#2f343a 100%)}
    .stage.dusk .studio{background:radial-gradient(60% 50% at 75% 55%,rgba(255,170,90,.55),transparent 70%),linear-gradient(180deg,#2c2752 0%,#8d5a7a 38%,#e39a62 58%,#3a3036 64%,#16151a 100%)}
    .stage.night .studio{background:radial-gradient(1px 1px at 12% 18%,#fff,transparent),radial-gradient(1px 1px at 28% 9%,#fff,transparent),radial-gradient(1.5px 1.5px at 46% 22%,#fff,transparent),radial-gradient(1px 1px at 63% 12%,#fff,transparent),radial-gradient(1px 1px at 81% 25%,#fff,transparent),radial-gradient(1.5px 1.5px at 91% 8%,#fff,transparent),radial-gradient(1px 1px at 5% 35%,#fff,transparent),radial-gradient(1px 1px at 72% 38%,#fff,transparent),
      radial-gradient(50% 60% at 50% 40%,rgba(90,120,200,.18),transparent 70%),linear-gradient(180deg,#05070f 0%,#111a33 58%,#0c0f16 64%,#06070a 100%)}
    .stage.nightdrive .glow.head{opacity:.75}
    .stage.day .ttl{text-shadow:0 1px 8px rgba(0,0,0,.75)}
    .chip.frost ha-icon{color:#8fd3ff}
    .studio::after{content:"";position:absolute;left:0;right:0;top:64%;bottom:0;background:repeating-linear-gradient(90deg,rgba(255,255,255,.035) 0 1px,transparent 1px 42px);transform:perspective(300px) rotateX(55deg);transform-origin:top}
    .photo{position:absolute;inset:0;display:flex;align-items:flex-end;justify-content:center;padding:0 5% 7%;transition:opacity .4s}
    .tilt{position:relative;width:min(100%, calc((var(--pg-h) - 40px) * 3.05));transform-style:preserve-3d;transition:transform .35s ease-out;animation:pgfloat 6s ease-in-out infinite}
    .tilt .car{display:block;width:100%;filter:drop-shadow(0 14px 14px rgba(0,0,0,.6)) drop-shadow(0 0 1px rgba(255,255,255,.35))}
    .tilt .refl{position:absolute;left:0;top:100%;width:100%;transform:scaleY(-1);opacity:.22;-webkit-mask-image:linear-gradient(to top,rgba(0,0,0,.9),transparent 38%);mask-image:linear-gradient(to top,rgba(0,0,0,.9),transparent 38%);margin-top:-2%}
    @keyframes pgfloat{0%,100%{translate:0 0}50%{translate:0 -3px}}
    .glow{position:absolute;width:9%;aspect-ratio:1;border-radius:50%;transform:translate(-50%,-50%);opacity:0;pointer-events:none;mix-blend-mode:screen;transition:opacity .3s}
    .glow.head{background:radial-gradient(circle,rgba(255,250,220,1) 0,rgba(255,240,190,.55) 25%,transparent 65%);width:12%}
    .glow.tail{background:radial-gradient(circle,rgba(255,60,50,1) 0,rgba(255,30,20,.5) 25%,transparent 65%)}
    .lights .glow{opacity:.55}
    .flash .glow{animation:pgflash .5s ease-in-out 6}
    @keyframes pgflash{0%,100%{opacity:0}50%{opacity:1}}
    .speed{position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .4s}
    .moving .speed{opacity:1}
    .speed i{position:absolute;height:2px;width:22%;right:-25%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.55));border-radius:2px;animation:pgspeed 1.1s linear infinite}
    .speed i:nth-child(1){top:58%}.speed i:nth-child(2){top:70%;animation-delay:.3s}.speed i:nth-child(3){top:80%;animation-delay:.6s;width:30%}.speed i:nth-child(4){top:44%;animation-delay:.85s}
    @keyframes pgspeed{from{transform:translateX(0)}to{transform:translateX(-560%)}}
    canvas.gl{position:absolute;inset:0;width:100%;height:100%;opacity:0;pointer-events:none;transition:opacity .5s;touch-action:none;cursor:grab}
    .v3d canvas.gl{opacity:1;pointer-events:auto}
    .v3d .photo{opacity:0;pointer-events:none}
    .hint{position:absolute;right:12px;bottom:10px;font-size:.7em;color:rgba(255,255,255,.45);opacity:0;transition:opacity .4s;pointer-events:none}
    .v3d .hint{opacity:1}
    .schem-hero{position:relative;display:flex;justify-content:center;padding:62px 0 50px}
    .schem-hero .schem{width:auto;height:240px;transform:rotate(-90deg)}
    .ov{position:absolute;inset:0;pointer-events:none;color:#fff}
    .ov>*{pointer-events:auto}
    .ttl{position:absolute;left:16px;top:12px;text-shadow:0 1px 6px rgba(0,0,0,.6)}
    .name{font-size:1.35em;font-weight:600;letter-spacing:.2px}
    .sub{font-size:.82em;opacity:.75;margin-top:1px}
    .vt{position:absolute;right:12px;top:12px;display:flex;align-items:center;gap:4px;border:1px solid rgba(255,255,255,.2);background:rgba(0,0,0,.35);backdrop-filter:blur(6px);color:#fff;border-radius:999px;padding:4px 10px;font:inherit;font-size:.78em;cursor:pointer}
    .vt ha-icon{--mdc-icon-size:16px}
    .chips{position:absolute;left:12px;right:12px;bottom:10px;display:flex;flex-wrap:wrap;gap:6px}
    .v3d .chips{right:110px}
    .chip{display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:999px;font-size:.76em;background:rgba(0,0,0,.42);backdrop-filter:blur(6px);border:1px solid rgba(255,255,255,.14);cursor:pointer}
    .chip ha-icon{--mdc-icon-size:15px}
    .chip.ok ha-icon{color:var(--pg-ok)} .chip.warn{border-color:color-mix(in srgb,var(--pg-warn) 70%,transparent)} .chip.warn ha-icon{color:var(--pg-warn)}
    .chip.acc ha-icon{color:var(--pg-acc)} .chip.dim{opacity:.8}
    .blink{animation:pgblink 1.4s ease-in-out infinite}
    @keyframes pgblink{50%{box-shadow:0 0 0 3px color-mix(in srgb,var(--pg-warn) 35%,transparent)}}
    .empty{padding:18px 16px;display:flex;gap:8px;align-items:center;color:var(--secondary-text-color)}
    .alerts{display:flex;flex-direction:column;gap:6px;padding:12px 16px 0}
    .alert{display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:10px;font-size:.86em;cursor:pointer;background:color-mix(in srgb,var(--pg-acc) 10%,transparent)}
    .alert.warn{background:color-mix(in srgb,var(--pg-warn) 13%,transparent)}
    .alert .dot{width:8px;height:8px;border-radius:50%;background:var(--pg-acc);flex:none}
    .alert.warn .dot{background:var(--pg-warn);animation:pgdot 1.2s infinite}
    .alert ha-icon{color:var(--secondary-text-color)}
    @keyframes pgdot{50%{opacity:.25}}
    .actions{display:flex;gap:8px;padding:12px 16px 4px;flex-wrap:wrap}
    .btn{flex:1 1 0;min-width:76px;display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 6px;border-radius:14px;border:1px solid var(--divider-color,rgba(127,127,127,.2));background:rgba(127,127,127,.07);color:var(--primary-text-color);font:inherit;font-size:.78em;cursor:pointer;transition:transform .15s,background .2s}
    .btn:hover{background:color-mix(in srgb,var(--pg-acc) 16%,transparent)}
    .btn:active{transform:scale(.95)}
    .btn ha-icon{color:var(--pg-acc);--mdc-icon-size:22px}
    .btn.warn ha-icon{color:var(--pg-warn)}
    .spin{animation:pgspin 1s linear infinite}@keyframes pgspin{to{transform:rotate(360deg)}}
    .tabs{display:flex;flex-wrap:wrap;gap:2px 4px;padding:8px 12px 0;border-bottom:1px solid var(--divider-color,rgba(127,127,127,.2))}
    .tab{padding:8px 10px;cursor:pointer;font-size:.86em;border-bottom:2px solid transparent;color:var(--secondary-text-color);margin-bottom:-1px;white-space:nowrap}
    .tab.active{color:var(--pg-acc);border-color:var(--pg-acc);font-weight:500}
    .body{padding:14px 16px 16px}
    .ov-grid{display:grid;grid-template-columns:150px 1fr;gap:14px;align-items:center}
    @container (max-width:400px){.ov-grid{grid-template-columns:1fr}.gauge{margin:0 auto}.doors-grid{grid-template-columns:1fr!important}}
    .gauge{position:relative;width:150px;height:150px;cursor:pointer}
    .gauge svg{width:100%;height:100%}
    .gfill{transition:stroke-dasharray 1s ease}
    .gtxt{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
    .gtxt ha-icon{color:var(--secondary-text-color)}
    .gtxt .big{font-size:1.7em;font-weight:700;line-height:1.1}
    .gtxt .big small{font-size:.5em;font-weight:500;color:var(--secondary-text-color)}
    .gtxt .small{font-size:.74em;color:var(--secondary-text-color)}
    .tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(118px,1fr));gap:8px}
    .tiles.mt{margin-top:10px}
    .tile{background:rgba(127,127,127,.08);border-radius:12px;padding:9px 11px;cursor:pointer;transition:background .2s}
    .tile:hover{background:rgba(127,127,127,.15)}
    .tile .l{font-size:.74em;color:var(--secondary-text-color);display:flex;gap:4px;align-items:center}
    .tile .l ha-icon{--mdc-icon-size:15px}
    .tile .v{font-size:1.08em;font-weight:600;margin-top:3px}
    .tiles.big .v{font-size:1.25em}
    .bar{height:6px;border-radius:3px;background:rgba(127,127,127,.2);overflow:hidden;margin-top:7px}
    .bar>i{display:block;height:100%;border-radius:3px;transition:width 1s ease}
    .doors-grid{display:grid;grid-template-columns:170px 1fr;gap:12px;align-items:start}
    .schem-wrap{perspective:600px;display:flex;justify-content:center}
    .schem{width:100%;max-width:170px;overflow:visible}
    .schem.tilted{transform:rotateX(28deg);transform-origin:50% 60%}
    .schem .bodyp{stroke:rgba(255,255,255,.18);stroke-width:1}
    .schem .wheels rect{fill:#0b0c0e}
    .schem .hood,.schem .trunk{fill:rgba(255,255,255,.04);stroke:rgba(255,255,255,.12)}
    .schem .roof{fill:rgba(255,255,255,.05)}
    .schem .glass{fill:rgba(120,170,230,.32)}
    .schem .win{fill:rgba(120,170,230,.4)}
    .schem .door rect{fill:var(--pg-body);stroke:rgba(255,255,255,.3)}
    .schem .mirror{fill:var(--pg-body);stroke:rgba(255,255,255,.3)}
    .schem .open,.schem .door.open rect,.schem .win.open{fill:color-mix(in srgb,var(--pg-warn) 75%,transparent)!important;stroke:var(--pg-warn)!important;animation:pgdot 1.2s infinite}
    .schem .na{opacity:.45}
    .schem .lights-f,.schem .lights-r{opacity:0;transition:opacity .3s}
    .lights .schem .lights-f,.lights .schem .lights-r,.stage.lights .schem .lights-f,.stage.lights .schem .lights-r{opacity:.6}
    .flash .schem .lights-f,.flash .schem .lights-r{animation:pgflash .5s 6}
    .schem .road rect{fill:rgba(255,255,255,.25);opacity:0}
    .moving .schem .road rect{opacity:1;animation:pgroad .7s linear infinite}
    @keyframes pgroad{from{transform:translateY(-140px)}to{transform:translateY(0)}}
    .schem .lk circle{fill:rgba(0,0,0,.55);stroke:var(--pg-ok);stroke-width:1.5}
    .schem .lk path{stroke:var(--pg-ok)} .schem .lk rect{fill:var(--pg-ok)}
    .schem .lk.un circle{stroke:var(--pg-warn)} .schem .lk.un path{stroke:var(--pg-warn)} .schem .lk.un rect{fill:var(--pg-warn)}
    .schem [data-entity]{cursor:pointer}
    .lists{display:flex;flex-direction:column;gap:10px;min-width:0}
    .grp .gh{font-size:.72em;text-transform:uppercase;letter-spacing:.8px;color:var(--secondary-text-color);margin:4px 0 4px}
    .row{display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:8px;cursor:pointer;font-size:.88em}
    .row:hover{background:rgba(127,127,127,.1)}
    .row ha-icon{color:var(--secondary-text-color);--mdc-icon-size:17px;flex:none}
    .row .rl{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .row .rv{font-weight:500;white-space:nowrap}
    .row.bad .rv,.row.bad ha-icon{color:var(--pg-warn)}
    .levels{margin-top:14px}
    .lvl{display:grid;grid-template-columns:20px 110px 1fr auto;align-items:center;gap:8px;padding:6px 4px;border-radius:8px;cursor:pointer;font-size:.88em}
    .lvl:hover{background:rgba(127,127,127,.1)}
    .lvl ha-icon{color:var(--pg-acc);--mdc-icon-size:18px}
    .lvl.bad ha-icon,.lvl.bad .lv{color:var(--pg-warn)}
    .lvl .lb{height:8px;border-radius:4px;background:rgba(127,127,127,.2);overflow:hidden}
    .lvl .lb i{display:block;height:100%;border-radius:4px;transition:width 1s ease}
    .lvl .lv{font-weight:600;min-width:64px;text-align:right;white-space:nowrap}
    @container (max-width:400px){.lvl{grid-template-columns:20px 84px 1fr auto}}
    .tile .sm{font-size:.72em;color:var(--secondary-text-color);margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .hintbox{display:flex;gap:8px;align-items:center;padding:12px;border-radius:10px;background:rgba(127,127,127,.08);color:var(--secondary-text-color);font-size:.86em;margin-top:10px}
    .row.dim{color:var(--secondary-text-color);cursor:default}
    .row .rv small{color:var(--secondary-text-color);font-weight:400;margin-left:4px}
    .grp.mt,.mt{margin-top:12px}
    .chartbox{background:rgba(127,127,127,.06);border-radius:12px;padding:10px 12px}
    .ch{display:flex;justify-content:space-between;align-items:baseline;gap:8px;font-size:.85em;margin-bottom:6px}
    .ch span{color:var(--secondary-text-color);font-size:.9em}
    .chart{width:100%;height:150px;display:block}
    .chart .ax{font-size:11px;fill:var(--secondary-text-color)}
    .chart .gl{stroke:rgba(127,127,127,.2);stroke-dasharray:3 4}
    .chart .avg{stroke:var(--pg-amber);stroke-width:1.5;stroke-dasharray:6 4}
    .chart rect{transition:opacity .2s}.chart g:hover rect{opacity:.75}
    .spark{width:100%;height:60px;display:block;margin-top:6px}
    .svc .due.nowrap{white-space:nowrap}
    .due.badt{color:var(--pg-warn);font-weight:600}
    .map{position:relative;overflow:hidden;border-radius:12px;background:#1b2027;cursor:pointer}
    .map img{position:absolute;width:256px;height:256px;max-width:none;user-select:none}
    .map .mk{position:absolute;transform:translate(-50%,-50%);width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;box-shadow:0 2px 8px rgba(0,0,0,.5)}
    .map .mk.car{left:50%;top:50%;background:var(--pg-acc);animation:pgping 2s infinite}
    .map .mk.home{background:#555d68;width:24px;height:24px}
    .map .mk ha-icon{--mdc-icon-size:17px}
    @keyframes pgping{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--pg-acc) 60%,transparent)}100%{box-shadow:0 0 0 16px transparent}}
    .map .attr{position:absolute;right:6px;bottom:4px;font-size:10px;color:rgba(255,255,255,.7);background:rgba(0,0,0,.35);padding:1px 5px;border-radius:4px}
    .map .nokey{position:absolute;left:8px;top:8px;right:8px;display:flex;gap:6px;align-items:center;font-size:.78em;color:#fff;background:rgba(0,0,0,.6);padding:6px 9px;border-radius:8px}
    .links{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}
    .links a{display:inline-flex;align-items:center;gap:4px;font-size:.82em;color:var(--pg-acc);text-decoration:none;padding:5px 10px;border-radius:999px;background:color-mix(in srgb,var(--pg-acc) 12%,transparent)}
    .svc-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px}
    .svc{background:rgba(127,127,127,.08);border-radius:12px;padding:11px 12px;cursor:pointer}
    .svc .sh{display:flex;align-items:center;gap:6px;margin-bottom:6px}
    .svc .sh ha-icon{color:var(--pg-acc)}
    .svc .due{margin-left:auto;font-size:.75em;color:var(--secondary-text-color)}
    .svc .sl{display:flex;justify-content:space-between;font-size:.78em;color:var(--secondary-text-color);margin-top:8px}
    .svc .sl span:first-child{color:var(--primary-text-color);font-weight:500}
    `;
  }
}

/* ------------------------------------------------------------------ editor */
const PG_LABELS = {
  de: {
    devices: 'Fahrzeug (Geräte, z. B. audiconnect + weitere Integration)', name: 'Name', subtitle: 'Untertitel (leer = Kilometerstand)',
    image: 'Fahrzeugbild (z. B. /local/sleipnir/auto.png, Front nach links)', stage_height: 'Bildhöhe', view: 'Startansicht', show_view_toggle: 'Umschalter Foto/3D anzeigen',
    auto_rotate: '3D automatisch drehen', show_tilt: 'Foto-Neigeeffekt (Maus)', show_actions: 'Aktionsknöpfe anzeigen', show_alerts: 'Warnungen anzeigen',
    tabs: 'Reiter', default_tab: 'Start-Reiter', accent_color: 'Akzentfarbe', warn_color: 'Warnfarbe', ok_color: 'OK-Farbe', body_color: 'Karosseriefarbe (3D-Dach / Skizze)',
    inspection_interval_km: 'Inspektionsintervall (km)', inspection_interval_days: 'Inspektionsintervall (Tage)', oil_interval_km: 'Ölwechselintervall (km)', oil_interval_days: 'Ölwechselintervall (Tage)',
    low_fuel: 'Warnung Tank unter (%)', low_adblue_km: 'Warnung AdBlue unter (km)', adblue_max_km: 'AdBlue-Reichweite bei vollem Tank (km)', low_battery: 'Warnung Batterie unter (%)', warn_service_km: 'Service-Warnung ab (km)', warn_service_days: 'Service-Warnung ab (Tage)',
    confirm_actions: 'Aktionen bestätigen lassen', fallback: 'Ersatz-Sensor nutzen, wenn einer nicht verfügbar ist (z. B. VW → Audi)', default_car: 'Eingebautes Auto zeigen, wenn kein Bild da ist', headlight_x: 'Scheinwerfer X (%)', headlight_y: 'Scheinwerfer Y (%)', taillight_x: 'Rücklicht X (%)', taillight_y: 'Rücklicht Y (%)',
    tank_capacity_l: 'Tankinhalt (Liter)', refuel_threshold: 'Tankstopp ab Anstieg (%)', fuel_type: 'Kraftstoffart (Preis)', history_days: 'Auswertungszeitraum (Tage)',
    fuel_price_entities: 'Kraftstoffpreis-Sensoren (z. B. Tankerkönig; leer = automatisch)', weather_entity: 'Wetter-Entität (leer = automatisch)', frost_temp: 'Frostwarnung ab Außentemperatur',
    rain_probability: 'Regenwarnung ab Wahrscheinlichkeit', night_unlocked_minutes: 'Nachts entriegelt – Warnung nach', battery_trend_warn: 'Batterie-Abbau Warnung ab', day_night: 'Tag/Nacht-Hintergrund nach Sonnenstand', theme: 'Farbschema der Karte',
    map_api_key: 'CARTO-API-Key (kostenlos: carto.com/basemaps/apikey)', map_style: 'Kartenstil', map_zoom: 'Kartenzoom', map_height: 'Kartenhöhe', map_dark: 'Dunkle Karte', map_tiles: 'Eigene Kachel-URL ({z}/{x}/{y}, optional {key}) – leer = CARTO',
    zoom_3d: '3D-Zoom', rotate_speed: 'Drehgeschwindigkeit', door_angle: 'Türöffnungswinkel', wheel_front_x: 'Vorderrad X', wheel_rear_x: 'Hinterrad X', wheel_y: 'Radmitte Y', wheel_radius: 'Radradius (% Breite)',
    door_front_start: 'Vordertür Beginn X', door_split: 'Türgrenze vorne/hinten X', door_rear_end: 'Hintertür Ende X', door_top: 'Tür oben Y', door_bottom: 'Tür unten Y', belt_line: 'Fensterlinie Y',
    consumption_h: 'Verbrauch & Kosten', weather_h: 'Wetter, Frost & Warnungen', map_h: 'Standort-Karte', three_h: '3D-Modell (Räder, Türen – Werte in % des Bildes)',
    appearance: 'Darstellung', colors: 'Farben', service: 'Service & Warnungen', lights: 'Lichtpunkte im Bild', entities: 'Entitäten (optional überschreiben – sonst automatisch)',
  },
  en: {
    devices: 'Vehicle (devices)', name: 'Name', subtitle: 'Subtitle (empty = mileage)', image: 'Vehicle image (e.g. /local/sleipnir/car.png, front facing left)', stage_height: 'Image height',
    view: 'Start view', show_view_toggle: 'Show photo/3D toggle', auto_rotate: 'Auto-rotate 3D', show_tilt: 'Photo tilt effect', show_actions: 'Show action buttons', show_alerts: 'Show alerts',
    tabs: 'Tabs', default_tab: 'Default tab', accent_color: 'Accent color', warn_color: 'Warning color', ok_color: 'OK color', body_color: 'Body color (3D roof / sketch)',
    inspection_interval_km: 'Inspection interval (km)', inspection_interval_days: 'Inspection interval (days)', oil_interval_km: 'Oil change interval (km)', oil_interval_days: 'Oil change interval (days)',
    low_fuel: 'Warn fuel below (%)', low_adblue_km: 'Warn AdBlue below (km)', adblue_max_km: 'AdBlue range when full (km)', low_battery: 'Warn battery below (%)', warn_service_km: 'Service warning at (km)', warn_service_days: 'Service warning at (days)',
    confirm_actions: 'Confirm actions', fallback: 'Use a fallback sensor when one is unavailable', default_car: 'Show built-in car when no image is available', headlight_x: 'Headlight X (%)', headlight_y: 'Headlight Y (%)', taillight_x: 'Tail light X (%)', taillight_y: 'Tail light Y (%)',
    tank_capacity_l: 'Tank capacity (litres)', refuel_threshold: 'Refuel when rising by (%)', fuel_type: 'Fuel type (price)', history_days: 'Analysis period (days)',
    fuel_price_entities: 'Fuel price sensors (e.g. Tankerkönig; empty = auto)', weather_entity: 'Weather entity (empty = auto)', frost_temp: 'Frost warning at outside temperature',
    rain_probability: 'Rain warning from probability', night_unlocked_minutes: 'Unlocked at night – warn after', battery_trend_warn: 'Battery decline warning from', day_night: 'Day/night background by sun', theme: 'Card color scheme',
    map_api_key: 'CARTO API key (free: carto.com/basemaps/apikey)', map_style: 'Map style', map_zoom: 'Map zoom', map_height: 'Map height', map_dark: 'Dark map', map_tiles: 'Custom tile URL ({z}/{x}/{y}) – empty = CARTO',
    zoom_3d: '3D zoom', rotate_speed: 'Rotation speed', door_angle: 'Door opening angle', wheel_front_x: 'Front wheel X', wheel_rear_x: 'Rear wheel X', wheel_y: 'Wheel centre Y', wheel_radius: 'Wheel radius (% width)',
    door_front_start: 'Front door start X', door_split: 'Door split X', door_rear_end: 'Rear door end X', door_top: 'Door top Y', door_bottom: 'Door bottom Y', belt_line: 'Window line Y',
    consumption_h: 'Consumption & cost', weather_h: 'Weather, frost & alerts', map_h: 'Location map', three_h: '3D model (wheels, doors – values in % of image)',
    appearance: 'Appearance', colors: 'Colors', service: 'Service & alerts', lights: 'Light spots in image', entities: 'Entities (optional override – otherwise automatic)',
  },
};
const PG_ENTITY_LABELS = {
  fuel: 'Tankfüllstand', range: 'Reichweite', range_primary: 'Reichweite primär', adblue: 'AdBlue-Reichweite', mileage: 'Kilometerstand', km_day: 'km Tag', km_month: 'km Monat', km_year: 'km Jahr',
  oil_level: 'Ölstand', oil_ok: 'Ölstand OK', insp_km: 'Inspektion km', insp_days: 'Inspektion Tage', insp_next: 'Nächste Inspektion', oil_km: 'Ölwechsel km', oil_days: 'Ölwechsel Tage', oil_next: 'Nächster Ölwechsel',
  outside_temp: 'Außentemperatur', parking_brake: 'Feststellbremse', moving: 'Fährt', park_time: 'Parkzeit', last_update: 'Letztes Update', last_seen: 'Zuletzt verbunden', freshness: 'Datenaktualität',
  service_state: 'Service-Status', position: 'Position (device_tracker)', lock_main: 'Zentralverriegelung', doors_all: 'Türen gesamt', windows_all: 'Fenster gesamt', hood: 'Motorhaube', hood_lock: 'Motorhaubenschloss',
  battery: 'Batterie 12 V (%)', battery_v: 'Batteriespannung (V)', coolant: 'Kühlmittel', washer: 'Wischwasser', brake_fluid: 'Bremsflüssigkeit', tyres: 'Reifendruck',
  trunk: 'Heckklappe', trunk_lock: 'Heckklappenschloss', parking_lights: 'Standlicht', flash: 'Lichthupe (Button)', refresh: 'Aktualisieren (Button)',
};
for (const p of ['fl', 'fr', 'rl', 'rr']) {
  const n = { fl: 'vorne links', fr: 'vorne rechts', rl: 'hinten links', rr: 'hinten rechts' }[p];
  Object.assign(PG_ENTITY_LABELS, { ['door_' + p]: 'Tür ' + n, ['window_' + p]: 'Fenster ' + n, ['winpos_' + p]: 'Fensterposition ' + n, ['lock_' + p]: 'Türschloss ' + n });
}

class SleipnirCarCardEditor extends HTMLElement {
  setConfig(c) { this._config = { ...c }; this._upd(); }
  set hass(h) { this._hass = h; this._upd(); }
  get _lang() { const l = this._hass?.locale?.language || 'de'; return l.startsWith('de') ? 'de' : 'en'; }
  _schema() {
    const de = this._lang === 'de', T = PG_T[this._lang];
    const num = (min, max, step, unit) => ({ number: { min, max, step, mode: 'box', unit_of_measurement: unit } });
    return [
      { name: 'devices', selector: { device: { multiple: true } } },
      { type: 'grid', name: '', schema: [{ name: 'name', selector: { text: {} } }, { name: 'subtitle', selector: { text: {} } }] },
      { name: 'image', selector: { text: {} } },
      { type: 'expandable', name: 'appearance', flatten: true, title: PG_LABELS[this._lang].appearance, schema: [
        { type: 'grid', name: '', schema: [
          { name: 'view', selector: { select: { mode: 'dropdown', options: [{ value: 'photo', label: de ? 'Foto' : 'Photo' }, { value: '3d', label: '3D' }] } } },
          { name: 'stage_height', selector: num(120, 500, 10, 'px') },
          { name: 'show_view_toggle', selector: { boolean: {} } }, { name: 'auto_rotate', selector: { boolean: {} } },
          { name: 'show_tilt', selector: { boolean: {} } }, { name: 'show_actions', selector: { boolean: {} } },
          { name: 'show_alerts', selector: { boolean: {} } }, { name: 'confirm_actions', selector: { boolean: {} } },
          { name: 'fallback', selector: { boolean: {} } }, { name: 'default_car', selector: { boolean: {} } },
        ] },
        { name: 'tabs', selector: { select: { multiple: true, mode: 'list', options: ['overview', 'doors', 'consumption', 'trips', 'location', 'service', 'details'].map((v) => ({ value: v, label: T[v] })) } } },
        { name: 'default_tab', selector: { select: { mode: 'dropdown', options: ['overview', 'doors', 'consumption', 'trips', 'location', 'service', 'details'].map((v) => ({ value: v, label: T[v] })) } } },
      ] },
      { type: 'expandable', name: 'consumption', flatten: true, title: PG_LABELS[this._lang].consumption_h, schema: [
        { type: 'grid', name: '', schema: [
          { name: 'tank_capacity_l', selector: num(10, 150, 1, 'l') }, { name: 'refuel_threshold', selector: num(1, 50, 1, '%') },
          { name: 'fuel_type', selector: { select: { mode: 'dropdown', options: ['diesel', 'e5', 'e10'].map((v) => ({ value: v, label: v === 'diesel' ? 'Diesel' : 'Super ' + v.toUpperCase() })) } } },
          { name: 'history_days', selector: num(2, 365, 1, 'd') },
        ] },
        { name: 'fuel_price_entities', selector: { entity: { multiple: true, domain: 'sensor' } } },
      ] },
      { type: 'expandable', name: 'weather', flatten: true, title: PG_LABELS[this._lang].weather_h, schema: [
        { name: 'weather_entity', selector: { entity: { domain: 'weather' } } },
        { type: 'grid', name: '', schema: [
          { name: 'frost_temp', selector: num(-10, 10, 0.5, '°C') }, { name: 'rain_probability', selector: num(0, 100, 5, '%') },
          { name: 'night_unlocked_minutes', selector: num(1, 240, 1, 'min') }, { name: 'battery_trend_warn', selector: num(0.1, 20, 0.1, '%/Woche') },
          { name: 'day_night', selector: { boolean: {} } },
        ] },
      ] },
      { type: 'expandable', name: 'map', flatten: true, title: PG_LABELS[this._lang].map_h, schema: [
        { name: 'map_api_key', selector: { text: {} } },
        { type: 'grid', name: '', schema: [
          { name: 'map_style', selector: { select: { mode: 'dropdown', options: [{ value: 'dark', label: 'Dark Matter' }, { value: 'light', label: 'Positron' }, { value: 'voyager', label: 'Voyager' }] } } },
          { name: 'map_zoom', selector: num(3, 19, 1) }, { name: 'map_height', selector: num(100, 600, 10, 'px') }] },
        { name: 'map_tiles', selector: { text: {} } },
      ] },
      { type: 'expandable', name: 'three', flatten: true, title: PG_LABELS[this._lang].three_h, schema: [
        { type: 'grid', name: '', schema: [
          { name: 'zoom_3d', selector: num(0.5, 2, 0.05) }, { name: 'rotate_speed', selector: num(0, 120, 1, '°/s') }, { name: 'door_angle', selector: num(0, 90, 1, '°') },
          { name: 'wheel_front_x', selector: num(0, 100, 0.1, '%') }, { name: 'wheel_rear_x', selector: num(0, 100, 0.1, '%') }, { name: 'wheel_y', selector: num(0, 100, 0.1, '%') }, { name: 'wheel_radius', selector: num(1, 20, 0.1, '%') },
          { name: 'door_front_start', selector: num(0, 100, 0.1, '%') }, { name: 'door_split', selector: num(0, 100, 0.1, '%') }, { name: 'door_rear_end', selector: num(0, 100, 0.1, '%') },
          { name: 'door_top', selector: num(0, 100, 0.1, '%') }, { name: 'door_bottom', selector: num(0, 100, 0.1, '%') }, { name: 'belt_line', selector: num(0, 100, 0.1, '%') },
        ] },
      ] },
      { type: 'expandable', name: 'colors', flatten: true, title: PG_LABELS[this._lang].colors, schema: [
        { name: 'theme', selector: { select: { mode: 'dropdown', options: pgThemeOpts(this._lang === 'de') } } },
        { type: 'grid', name: '', schema: ['accent_color', 'warn_color', 'ok_color', 'body_color'].map((n) => ({ name: n, selector: { color_rgb: {} } })) },
      ] },
      { type: 'expandable', name: 'service', flatten: true, title: PG_LABELS[this._lang].service, schema: [
        { type: 'grid', name: '', schema: [
          { name: 'inspection_interval_km', selector: num(1000, 100000, 500, 'km') }, { name: 'inspection_interval_days', selector: num(30, 1500, 1, 'd') },
          { name: 'oil_interval_km', selector: num(1000, 100000, 500, 'km') }, { name: 'oil_interval_days', selector: num(30, 1500, 1, 'd') },
          { name: 'low_fuel', selector: num(0, 100, 1, '%') }, { name: 'low_adblue_km', selector: num(0, 20000, 100, 'km') },
          { name: 'adblue_max_km', selector: num(1000, 40000, 500, 'km') }, { name: 'low_battery', selector: num(0, 100, 1, '%') },
          { name: 'warn_service_km', selector: num(0, 10000, 100, 'km') }, { name: 'warn_service_days', selector: num(0, 365, 1, 'd') },
        ] },
      ] },
      { type: 'expandable', name: 'lights', flatten: true, title: PG_LABELS[this._lang].lights, schema: [
        { type: 'grid', name: '', schema: ['headlight_x', 'headlight_y', 'taillight_x', 'taillight_y'].map((n) => ({ name: n, selector: num(0, 100, 0.1, '%') })) },
      ] },
      { type: 'expandable', name: 'entities', title: PG_LABELS[this._lang].entities, schema: PG_KEYS.map((k) => ({ name: k, selector: { entity: {} } })) },
    ];
  }
  _upd() {
    if (!this._hass || !this._config) return;
    if (!this._form) {
      this._form = document.createElement('ha-form');
      this._form.computeLabel = (s) => PG_LABELS[this._lang][s.name] || PG_ENTITY_LABELS[s.name] || s.name;
      this._form.addEventListener('value-changed', (e) => {
        const v = { ...e.detail.value };
        if (v.entities) { const ent = {}; for (const [k, x] of Object.entries(v.entities)) if (x) ent[k] = x; if (Object.keys(ent).length) v.entities = ent; else delete v.entities; }
        this._config = v;
        this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: v }, bubbles: true, composed: true }));
      });
      this.appendChild(this._form);
    }
    this._form.hass = this._hass;
    this._form.schema = this._schema();
    this._form.data = { ...PG_DEFAULTS, ...this._config };
  }
}

customElements.get('sleipnir-car-card') || customElements.define('sleipnir-car-card', SleipnirCarCard);
customElements.get('sleipnir-car-card-editor') || customElements.define('sleipnir-car-card-editor', SleipnirCarCardEditor);
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === 'sleipnir-car-card')) {
  window.customCards.push({ type: 'sleipnir-car-card', name: 'Sleipnir Car Card', description: 'Fahrzeugkarte mit Foto, 3D-Ansicht, Türen/Fenster, Tank, Service und Aktionen', preview: true, documentationURL: 'https://github.com/muhkuh666/sleipnir-car-card' });
}
console.info(`%c SLEIPNIR-CAR-CARD %c v${PG_VERSION} `, 'background:#00b0ff;color:#000;font-weight:700;border-radius:3px 0 0 3px', 'background:#222;color:#fff;border-radius:0 3px 3px 0');
