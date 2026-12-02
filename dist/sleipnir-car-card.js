/*! Sleipnir Car Card | MIT © muhkuh666 | https://github.com/muhkuh666/sleipnir-car-card */
const PG_VERSION = '1.0.0';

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
  r('fuel', ['sensor'], /(tank ?fue?llstand|tank level|fuel level|kraftstoff|primary engine percent|fuel percent)/, /(genauigkeit|accuracy)/),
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
  tabs: ['overview', 'doors', 'service', 'trips', 'details'], default_tab: 'overview',
  accent_color: [0, 176, 255], warn_color: [255, 82, 82], ok_color: [76, 200, 120], body_color: [22, 24, 28],
  inspection_interval_km: 30000, inspection_interval_days: 730, oil_interval_km: 30000, oil_interval_days: 730,
  low_fuel: 15, low_adblue_km: 1500, adblue_max_km: 15000, low_battery: 30, warn_service_km: 1500, warn_service_days: 30,
  confirm_actions: true, headlight_x: 5, headlight_y: 51.6, taillight_x: 95, taillight_y: 40.7,
  entities: {},
};

/* -------------------------------------------------------------- 3D renderer */
class PgCar3D {
  constructor(canvas, img, opts) {
    this.c = canvas; this.img = img; this.o = opts; this.yaw = -0.65; this.elev = 0.32; this.t0 = performance.now();
    this.state = { dl: [0, 0, 0, 0], dr: [0, 0, 0, 0], hood: 0, trunk: 0, lights: 0 };
    const gl = canvas.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: false });
    if (!gl) throw new Error('no webgl');
    this.gl = gl; this._build(); this._bind();
    this._loop = this._loop.bind(this); this.raf = requestAnimationFrame(this._loop);
  }
  _build() {
    const gl = this.gl, img = this.img;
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
    let i0 = cols.findIndex((c) => c), i1 = cols.length - 1 - [...cols].reverse().findIndex((c) => c);
    if (i0 < 0) throw new Error('empty image');
    const N = 120, M = 22, K = 10, L = 4.7, H = L * sh / sw;
    const u0 = i0 / sw, u1 = (i1 + 1) / sw;
    let vmax = 0; for (let i = i0; i <= i1; i++) if (cols[i]) vmax = Math.max(vmax, cols[i][1]);
    const smooth = (e) => { e = Math.min(1, Math.max(0, e)); return e * e * (3 - 2 * e); };
    const P = [], UV = [], CAP = [], IDX = [];
    const colAt = (u) => { let i = Math.round(u * sw); i = Math.min(i1, Math.max(i0, i)); for (let d = 0; d < 6; d++) { if (cols[i + d]) return cols[i + d]; if (cols[i - d]) return cols[i - d]; } return [0.5, 0.5]; };
    const belt = this.o.belt || 0.33;
    const hw = (u, v, top, bot) => {
      const rel = (v - top) / Math.max(0.001, (belt - top));
      let w = v < belt ? 0.70 + 0.30 * smooth(rel) : 1;
      if (v > 0.86) w *= 0.93;
      const e = Math.min(u - u0, u1 - u) / 0.07;
      w *= 0.5 + 0.5 * smooth(e);
      return 0.9 * w;
    };
    const X = (u) => (u - (u0 + u1) / 2) * L; const Y = (v) => (vmax - v) * H;
    const grid = (side) => {
      const base = P.length / 3;
      for (let i = 0; i < N; i++) {
        const u = u0 + (u1 - u0) * i / (N - 1); const [top, bot] = colAt(u);
        for (let j = 0; j < M; j++) {
          const v = top + (bot - top) * j / (M - 1);
          P.push(X(u), Y(v), side * hw(u, v, top, bot)); UV.push(u, v); CAP.push(0);
        }
      }
      for (let i = 0; i < N - 1; i++) for (let j = 0; j < M - 1; j++) {
        const a0 = base + i * M + j, b0 = a0 + M;
        if (side > 0) IDX.push(a0, b0, a0 + 1, b0, b0 + 1, a0 + 1); else IDX.push(a0, a0 + 1, b0, b0, a0 + 1, b0 + 1);
      }
    };
    grid(1); grid(-1);
    const cap = (bottom) => {
      const base = P.length / 3;
      for (let i = 0; i < N; i++) {
        const u = u0 + (u1 - u0) * i / (N - 1); const [top, bot] = colAt(u);
        const v = bottom ? bot : top; const w = hw(u, v, top, bot);
        for (let k = 0; k < K; k++) {
          const s = k / (K - 1); const z = w * (1 - 2 * s);
          const bulge = bottom ? 0 : Math.sin(Math.PI * s) * 0.06;
          P.push(X(u), Y(v) + bulge, z); UV.push(u, v); CAP.push(bottom ? 2 : 1);
        }
      }
      for (let i = 0; i < N - 1; i++) for (let k = 0; k < K - 1; k++) {
        const a0 = base + i * K + k, b0 = a0 + K;
        if (!bottom) IDX.push(a0, a0 + 1, b0, b0, a0 + 1, b0 + 1); else IDX.push(a0, b0, a0 + 1, b0, b0 + 1, a0 + 1);
      }
    };
    cap(false); cap(true);
    // ground quad
    const gb = P.length / 3, gx = L * 0.75, gz = 1.9;
    P.push(-gx, -0.002, -gz, gx, -0.002, -gz, gx, -0.002, gz, -gx, -0.002, gz);
    UV.push(0, 0, 1, 0, 1, 1, 0, 1); CAP.push(3, 3, 3, 3);
    this.groundStart = IDX.length; IDX.push(gb, gb + 2, gb + 1, gb, gb + 3, gb + 2);
    // normals
    const Nn = new Float32Array(P.length);
    for (let t = 0; t < this.groundStart; t += 3) {
      const [ia, ib, ic] = [IDX[t] * 3, IDX[t + 1] * 3, IDX[t + 2] * 3];
      const e1 = [P[ib] - P[ia], P[ib + 1] - P[ia + 1], P[ib + 2] - P[ia + 2]];
      const e2 = [P[ic] - P[ia], P[ic + 1] - P[ia + 1], P[ic + 2] - P[ia + 2]];
      const n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
      for (const q of [ia, ib, ic]) { Nn[q] += n[0]; Nn[q + 1] += n[1]; Nn[q + 2] += n[2]; }
    }
    for (let q = gb * 3; q < P.length; q += 3) Nn[q + 1] = 1;
    this.count = IDX.length; this.L = L; this.H = H;
    const buf = (data, target = gl.ARRAY_BUFFER) => { const b = gl.createBuffer(); gl.bindBuffer(target, b); gl.bufferData(target, data, gl.STATIC_DRAW); return b; };
    this.bP = buf(new Float32Array(P)); this.bN = buf(Nn); this.bU = buf(new Float32Array(UV)); this.bC = buf(new Float32Array(CAP));
    this.bI = buf(new Uint16Array(IDX), gl.ELEMENT_ARRAY_BUFFER);
    const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    this.tex = tex;
  }
  _bind() {
    const gl = this.gl;
    const vs = `attribute vec3 p;attribute vec3 n;attribute vec2 uv;attribute float cap;
      uniform mat4 mvp;uniform mat4 model;varying vec3 vN;varying vec2 vUv;varying float vCap;varying vec3 vP;varying float vSide;varying vec2 vG;
      void main(){vN=(model*vec4(n,0.)).xyz;vUv=uv;vCap=cap;vP=(model*vec4(p,1.)).xyz;vSide=p.z;vG=p.xz;gl_Position=mvp*vec4(p,1.);}`;
    const fs = `precision mediump float;
      uniform sampler2D tex;uniform vec3 eye;uniform vec4 dl;uniform vec4 dr;uniform vec2 ht;uniform float t;uniform float lights;uniform vec3 body;uniform vec3 warn;uniform vec4 hl;uniform vec2 gs;
      varying vec3 vN;varying vec2 vUv;varying float vCap;varying vec3 vP;varying float vSide;varying vec2 vG;
      float box(vec2 u,vec4 r){return step(r.x,u.x)*step(u.x,r.z)*step(r.y,u.y)*step(u.y,r.w);}
      void main(){
        if(vCap>2.5){float d=length(vG/gs);float a=smoothstep(1.,.15,d)*.55;gl_FragColor=vec4(0.,0.,0.,a);return;}
        vec3 N=normalize(vN);vec3 L1=normalize(vec3(-.35,.9,.45));vec3 L2=normalize(vec3(.6,.4,-.7));vec3 V=normalize(eye-vP);
        float diff=max(dot(N,L1),0.)+.35*max(dot(N,L2),0.);
        float spec=pow(max(dot(reflect(-L1,N),V),0.),48.)+.5*pow(max(dot(reflect(-L2,N),V),0.),24.);
        float fres=pow(1.-max(dot(N,V),0.),3.);
        vec3 col;
        if(vCap>.5){col=body*(.45+.7*diff)+spec*.55+fres*.18;}
        else{vec4 c=texture2D(tex,vUv);
          vec3 glass=vec3(.04,.06,.09);
          vec3 base=mix(glass,c.rgb,c.a);
          col=base*(.85+.3*diff)+spec*.22+fres*.12;
          if(c.a<.6){col+=vec3(.25,.32,.42)*fres*.8;}}
        float pulse=.5+.5*sin(t*5.);
        vec4 d=vSide>0.?dl:dr;
        float m=0.;
        if(vCap<.5){
          m+=d.x*box(vUv,vec4(.30,.06,.545,.86));m+=d.y*box(vUv,vec4(.545,.06,.775,.86));
          m+=d.z*box(vUv,vec4(.33,.06,.55,.31));m+=d.w*box(vUv,vec4(.555,.06,.73,.31));}
        m+=ht.x*step(vUv.x,.30)*step(vCap,1.5)*step(.5,vCap+step(vUv.y,.55)*0.);
        m+=ht.x*step(vUv.x,.30)*step(vCap,1.5)*step(vCap,.5)*step(vUv.y,.55);
        m+=ht.y*step(.86,vUv.x)*step(vCap,1.5);
        col=mix(col,warn,clamp(m,0.,1.)*(.35+.4*pulse));
        vec2 a=vec2(1.,.33);
        float g=lights*(smoothstep(.045,.0,distance(vUv*a,hl.xy*a))+smoothstep(.035,.0,distance(vUv*a,hl.zw*a))*.9);
        col+=g*mix(vec3(1.,.95,.8),vec3(1.,.15,.1),step(.5,vUv.x))*1.6;
        gl_FragColor=vec4(col,1.);}`;
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr));
    this.pr = pr; gl.useProgram(pr);
    const at = (name, b, size) => { const l = gl.getAttribLocation(pr, name); if (l < 0) return; gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, 0, 0); };
    at('p', this.bP, 3); at('n', this.bN, 3); at('uv', this.bU, 2); at('cap', this.bC, 1);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.bI);
    this.u = {}; for (const n of ['mvp', 'model', 'tex', 'eye', 'dl', 'dr', 'ht', 't', 'lights', 'body', 'warn', 'hl', 'gs']) this.u[n] = gl.getUniformLocation(pr, n);
    // pointer rotation
    const c = this.c; let drag = null;
    c.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY, yaw: this.yaw, elev: this.elev }; this.userTs = performance.now(); c.setPointerCapture(e.pointerId); });
    c.addEventListener('pointermove', (e) => { if (!drag) return; this.yaw = drag.yaw + (e.clientX - drag.x) * 0.012; this.elev = Math.min(1.2, Math.max(0.02, drag.elev + (e.clientY - drag.y) * 0.006)); this.userTs = performance.now(); });
    const up = () => { drag = null; }; c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
  }
  set(s) { Object.assign(this.state, s); }
  _loop(now) {
    if (this.dead) return;
    this.raf = requestAnimationFrame(this._loop);
    const gl = this.gl, c = this.c, dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.round(c.clientWidth * dpr), h = Math.round(c.clientHeight * dpr);
    if (!w || !h) return;
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    const dt = (now - (this.last || now)) / 1000; this.last = now;
    if (this.o.auto_rotate && (!this.userTs || now - this.userTs > 4000)) this.yaw += dt * 0.35;
    gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    const asp = w / h, f = 1 / Math.tan((26 * Math.PI / 180) / 2);
    const dist = Math.max(11, 17.5 / Math.min(asp, 2.2));
    const n = 0.1, fa = 60;
    const proj = [f / asp, 0, 0, 0, 0, f, 0, 0, 0, 0, (fa + n) / (n - fa), -1, 0, 0, 2 * fa * n / (n - fa), 0];
    const cy = Math.cos(this.yaw), sy = Math.sin(this.yaw), ce = Math.cos(this.elev), se = Math.sin(this.elev);
    const model = [cy, 0, -sy, 0, 0, 1, 0, 0, sy, 0, cy, 0, 0, 0, 0, 1];
    const ty = this.H * 0.18;
    const eye = [0, ty + dist * se, dist * ce];
    // lookAt(eye -> (0,ty,0)), column-major
    const zx = 0, zy = se, zz = ce; // forward axis (eye - target) normalized
    const xx = 1, xy = 0, xz = 0;
    const yx = 0, yy = ce, yz = -se;
    const V = [xx, yx, zx, 0, xy, yy, zy, 0, xz, yz, zz, 0,
      -(xx * eye[0] + xy * eye[1] + xz * eye[2]), -(yx * eye[0] + yy * eye[1] + yz * eye[2]), -(zx * eye[0] + zy * eye[1] + zz * eye[2]), 1];
    const mul = (a, b) => { const o = new Array(16).fill(0); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) o[j * 4 + i] += a[k * 4 + i] * b[j * 4 + k]; return o; };
    const mvp = mul(proj, mul(V, model));
    const u = this.u, s = this.state, t = (now - this.t0) / 1000;
    gl.uniformMatrix4fv(u.mvp, false, new Float32Array(mvp)); gl.uniformMatrix4fv(u.model, false, new Float32Array(model));
    gl.uniform3fv(u.eye, eye); gl.uniform4fv(u.dl, s.dl); gl.uniform4fv(u.dr, s.dr); gl.uniform2f(u.ht, s.hood, s.trunk);
    gl.uniform1f(u.t, t); gl.uniform1f(u.lights, s.lights); gl.uniform3fv(u.body, this.o.body); gl.uniform3fv(u.warn, this.o.warn);
    gl.uniform4f(u.hl, this.o.hl[0], this.o.hl[1], this.o.hl[2], this.o.hl[3]); gl.uniform2f(u.gs, this.L * 0.62, 1.35);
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
    this._map = null; this._sig = null;
    if (!old || old.default_tab !== this._config.default_tab) this._tab = this._config.default_tab;
    if (!this._view || (old && old.view !== this._config.view)) this._view = this._config.view;
    this._built = false;
    if (this._hass) this._render();
  }
  set hass(h) { this._hass = h; this._render(); }
  connectedCallback() {
    this._timer = setInterval(() => { this._sig = null; this._render(); }, 30000);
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
    if (this._map && this._mapEnt === h.entities && this._mapStates === Object.keys(h.states).length) return;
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
    this._map = map; this._cand = cand; this._mapEnt = h.entities; this._mapStates = Object.keys(h.states).length;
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
    if (st.unlocked === true && st.moving !== true) a.push({ lvl: 'warn', icon: 'mdi:lock-open-variant', text: this._t('a_unlocked'), key: this._map.lock_main || this._map.lock_fl });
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
    const parts = [this._tab, this._view, this._flash ? 1 : 0, this._lang];
    for (const x of this._cand || []) { const so = this._hass.states[x.eid]; parts.push(so ? so.state : '') ; }
    for (const v of Object.values(this._map || {})) for (const e of [].concat(v)) { const so = this._hass.states[e]; parts.push(so ? so.state : ''); }
    return parts.join('|');
  }
  _render() {
    if (!this._config || !this._hass) return;
    this._resolve();
    if (!this._built) this._buildShell();
    const sig = this._signature();
    if (sig === this._sig) return; this._sig = sig;
    const st = this._model();
    this._renderStage(st);
    this._renderBody(st);
  }
  _buildShell() {
    const c = this._config, root = this.shadowRoot;
    this._kill3d();
    root.innerHTML = `<style>${this._css()}</style>
      <ha-card>
        <div class="stage ${c.image ? 'has-img' : 'no-img'}" style="--pg-h:${Number(c.stage_height) || 230}px">
          <div class="studio"></div>
          ${c.image ? `<div class="photo"><div class="tilt"><img class="car" src="${pgEsc(c.image)}" alt="" draggable="false"><img class="refl" src="${pgEsc(c.image)}" alt="" draggable="false">
            <i class="glow head" style="left:${c.headlight_x}%;top:${c.headlight_y}%"></i><i class="glow tail" style="left:${c.taillight_x}%;top:${c.taillight_y}%"></i></div>
            <div class="speed"><i></i><i></i><i></i><i></i></div></div>
            <canvas class="gl"></canvas><div class="hint">${pgEsc(this._t('drag'))}</div>` : `<div class="schem-hero"></div>`}
          <div class="ov"></div>
        </div>
        <div class="dyn"></div>
      </ha-card>`;
    this._built = true; this._sig = null;
    const stage = root.querySelector('.stage');
    if (c.image && c.show_tilt) {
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
    if (this._view !== '3d' || !c.image) { this._kill3d(); return; }
    const apply = () => {
      if (!this._car3d) return;
      const b = (x) => (x ? 1 : 0);
      this._car3d.set({
        dl: [b(st.door.fl || st.doorsAny), b(st.door.rl), b(st.win.fl || st.winAny), b(st.win.rl)],
        dr: [b(st.door.fr), b(st.door.rr), b(st.win.fr), b(st.win.rr)], hood: b(st.hood), trunk: b(st.trunk),
        lights: this._flash ? 1 : (st.lights ? 0.45 : 0),
      });
    };
    if (this._car3d) { apply(); return; }
    if (this._loading3d) return; this._loading3d = true;
    const img = new Image(); img.decoding = 'async';
    img.onload = () => {
      this._loading3d = false; if (this._view !== '3d') return;
      try {
        const cv = root.querySelector('canvas.gl'); if (!cv) return;
        const n = (x) => { const m = pgColor(x, 'rgb(0,0,0)').match(/\d+/g) || [0, 0, 0]; return m.slice(0, 3).map((v) => v / 255); };
        this._car3d = new PgCar3D(cv, img, {
          auto_rotate: c.auto_rotate !== false, body: n(c.body_color), warn: n(c.warn_color),
          hl: [c.headlight_x / 100, c.headlight_y / 100, c.taillight_x / 100, c.taillight_y / 100],
        });
        apply();
      } catch (e) { console.warn('Sleipnir Car Card: 3D not available', e); this._view = 'photo'; this._sig = null; this._render(); }
    };
    img.onerror = () => { this._loading3d = false; };
    img.src = c.image;
  }
  _kill3d() { if (this._car3d) { this._car3d.destroy(); this._car3d = null; } }

  _renderStage(st) {
    const c = this._config, root = this.shadowRoot, stage = root.querySelector('.stage');
    stage.classList.toggle('v3d', this._view === '3d');
    stage.classList.toggle('moving', st.moving === true);
    stage.classList.toggle('lights', st.lights === true);
    stage.classList.toggle('flash', !!this._flash);
    if (!c.image) root.querySelector('.schem-hero').innerHTML = this._schematic(st, false);
    this._ensure3d(st);
    const devName = this._cand?.[0]?.dev || '';
    const title = c.name || devName || 'Sleipnir';
    const sub = c.subtitle || [this._so('mileage') ? this._fmt('mileage') : null].filter(Boolean).join(' · ');
    const chips = [];
    if (st.unlocked !== null) chips.push(`<span class="chip ${st.unlocked ? 'warn' : 'ok'}" data-entity="${pgEsc(this._map.lock_main || this._map.lock_fl || '')}"><ha-icon icon="${st.unlocked ? 'mdi:lock-open-variant' : 'mdi:lock'}"></ha-icon>${this._t(st.unlocked ? 'unlocked' : 'locked')}</span>`);
    const nOpen = st.openList.length;
    if (Object.values(st.door).some((x) => x !== null) || this._map.doors_all) chips.push(`<span class="chip ${nOpen ? 'warn blink' : 'ok'}" data-tab="doors"><ha-icon icon="mdi:car-door"></ha-icon>${nOpen ? this._t('n_open', { n: nOpen }) : this._t('all_closed')}</span>`);
    if (st.moving !== null) chips.push(`<span class="chip ${st.moving ? 'acc' : ''}" data-entity="${pgEsc(this._map.moving)}"><ha-icon icon="${st.moving ? 'mdi:car-speed-limiter' : 'mdi:parking'}"></ha-icon>${this._t(st.moving ? 'moving' : 'parked')}</span>`);
    if (this._so('outside_temp')) chips.push(`<span class="chip" data-entity="${pgEsc(this._map.outside_temp)}"><ha-icon icon="mdi:thermometer"></ha-icon>${pgEsc(this._fmt('outside_temp'))}</span>`);
    const seen = this._so('last_seen') ? 'last_seen' : (this._so('last_update') ? 'last_update' : null);
    if (seen) chips.push(`<span class="chip dim" data-entity="${pgEsc(this._map[seen])}"><ha-icon icon="mdi:cloud-sync"></ha-icon>${pgEsc(this._fmt(seen))}</span>`);
    const toggle = c.image && c.show_view_toggle ? `<button class="vt" data-action="view"><ha-icon icon="${this._view === '3d' ? 'mdi:image' : 'mdi:rotate-3d-variant'}"></ha-icon>${this._t(this._view === '3d' ? 'viewphoto' : 'view3d')}</button>` : '';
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
    const tabs = (c.tabs || []).filter((t) => ['overview', 'doors', 'service', 'trips', 'details'].includes(t));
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
      </div><div class="tiles mt">
      ${this._tile('oil_level', this._t('oil'), 'mdi:oil-level', this._num('oil_level') !== null ? this._barHtml(this._num('oil_level'), this._lvlColor(this._num('oil_level'), 20, 35)) : '')}
      ${oilOk ? `<div class="tile" data-entity="${pgEsc(oilOk.entity_id)}"><div class="l"><ha-icon icon="mdi:oil"></ha-icon>${this._t('oil')} ${this._t('status')}</div><div class="v">${pgEsc(this._fmt('oil_ok'))}</div></div>` : ''}
      ${this._tile('service_state', this._t('service_state'), 'mdi:clipboard-check-outline')}
      ${this._tile('adblue', this._t('adblue'), 'mdi:water-outline')}
      </div>`;
  }
  _tab_trips() {
    const y = this._num('km_year'); const perDay = y !== null ? y / Math.max(1, Math.ceil((Date.now() - new Date(new Date().getFullYear(), 0, 1)) / 86400000)) : null;
    return `<div class="tiles big">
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
    confirm_actions: 'Aktionen bestätigen lassen', headlight_x: 'Scheinwerfer X (%)', headlight_y: 'Scheinwerfer Y (%)', taillight_x: 'Rücklicht X (%)', taillight_y: 'Rücklicht Y (%)',
    appearance: 'Darstellung', colors: 'Farben', service: 'Service & Warnungen', lights: 'Lichtpunkte im Bild', entities: 'Entitäten (optional überschreiben – sonst automatisch)',
  },
  en: {
    devices: 'Vehicle (devices)', name: 'Name', subtitle: 'Subtitle (empty = mileage)', image: 'Vehicle image (e.g. /local/sleipnir/car.png, front facing left)', stage_height: 'Image height',
    view: 'Start view', show_view_toggle: 'Show photo/3D toggle', auto_rotate: 'Auto-rotate 3D', show_tilt: 'Photo tilt effect', show_actions: 'Show action buttons', show_alerts: 'Show alerts',
    tabs: 'Tabs', default_tab: 'Default tab', accent_color: 'Accent color', warn_color: 'Warning color', ok_color: 'OK color', body_color: 'Body color (3D roof / sketch)',
    inspection_interval_km: 'Inspection interval (km)', inspection_interval_days: 'Inspection interval (days)', oil_interval_km: 'Oil change interval (km)', oil_interval_days: 'Oil change interval (days)',
    low_fuel: 'Warn fuel below (%)', low_adblue_km: 'Warn AdBlue below (km)', adblue_max_km: 'AdBlue range when full (km)', low_battery: 'Warn battery below (%)', warn_service_km: 'Service warning at (km)', warn_service_days: 'Service warning at (days)',
    confirm_actions: 'Confirm actions', headlight_x: 'Headlight X (%)', headlight_y: 'Headlight Y (%)', taillight_x: 'Tail light X (%)', taillight_y: 'Tail light Y (%)',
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
        ] },
        { name: 'tabs', selector: { select: { multiple: true, mode: 'list', options: ['overview', 'doors', 'service', 'trips', 'details'].map((v) => ({ value: v, label: T[v] })) } } },
        { name: 'default_tab', selector: { select: { mode: 'dropdown', options: ['overview', 'doors', 'service', 'trips', 'details'].map((v) => ({ value: v, label: T[v] })) } } },
      ] },
      { type: 'expandable', name: 'colors', flatten: true, title: PG_LABELS[this._lang].colors, schema: [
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
