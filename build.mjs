/* Builds the Mantra website into /public.   Run: node build.mjs
   LIVE=false keeps the concept line and hides the site from search engines.
   Set it to true only when Mantra has approved the site. */
const LIVE = false;
const SITE = 'https://mantraoperations20.vercel.app';

import {mkdirSync, rmSync, writeFileSync, readFileSync, existsSync} from 'node:fs';
import {dirname} from 'node:path';
import {S, convoy, LG, lg, ic, map, accreditations, locations, travel, contact} from './src/data.mjs';
import {HS, SV, INX, STX, CAREERS, RESP} from './src/content.mjs';

const OUT = 'public';
const CDN = 'https://images.squarespace-cdn.com/content/v1/5bf407dd372b9666bb3fffa3/';

/* ---------- photos: [file on Mantra's site, description, focal point] ---------- */
const P = {
  road: ['1751035189785-JY8QNNO1XFUNGYDQG8J1/Armed%2BEscort%2BServices%2B3.jpg', 'Armed police officer, escort Hilux and protection officer in Lagos', '50% 60%'],
  guard: ['7817ed21-d5da-4940-9c80-67abc95f8616/4.+Security++guard+services.jpg', 'Mantra guard supervisor and two close protection officers', '50% 15%'],
  line: ['3a3a1f8b-c823-4e4d-a050-e175c2a40341/Security+Guards.jpg', 'Mantra security guards standing to attention', '50% 36%'],
  consult: ['1677151112810-M2WHG6T2OH7QV53KWWWQ/mantra07.jpg', 'Mantra consultant and technician assessing a client site', '50% 25%'],
  tech: ['1677151459647-EGHW7HYOHXUKH6RYT0I6/mantra04.jpg', 'Two Mantra technicians installing a security camera', '50% 28%'],
  alarm: ['f250606a-1f66-41c4-aa9d-147f061427ee/7.+Alarm+monitoring+and+armed+response.jpg', 'Control room staff watching live camera feeds', '50% 40%'],
  threat: ['a013686a-9390-4956-a262-850ae65317ee/Security+Threat+Analysis+2.jpg', 'Analyst giving clients a security briefing on Nigeria', '50% 35%'],
  sea: ['534c7392-f353-4b96-9fb6-9b80701f6f94/6.+Maritime+Security.jpg', 'Tanker beside an offshore oil platform at sunset', '50% 55%'],
  air: ['3a5aa24d-584a-47ca-a1d0-93690dd65222/8.+Aviation+security.jpg', 'Escort car waiting beside a private aircraft', '50% 60%'],
  greet: ['00799ac6-7744-44f2-b432-2560543c5815/Aviation+security.jpg', 'Close protection officer greeting a client beside an aircraft', '50% 35%'],
  train: ['85af414c-42f9-4971-be7c-219ca19027fb/Security+Training+-+Low+res.jpg', 'Delegates attending a Mantra security training course', '50% 50%'],
  drone: ['e08aa69a-f7f2-4cbe-a357-65e9ba24a628/Drone.jpg', 'Mantra team member surveying a perimeter with a drone', '50% 70%'],
  veen: ['2da199ba-609a-44b7-8908-aa2dc0e2a0da/Security+Guards+at+Veenocks+Ogun+State.jpg', 'Mantra guards on duty at a client site in Ogun State', '50% 45%'],
  map2: ['d20315a6-d860-49da-8184-17c59e582c7f/Mantra+office+locations+in+Nigeria+map.jpg', 'Map of Nigeria marking Mantra offices in Lagos, Abuja, Port Harcourt and Uyo', '55% 55%'],
  cyber: ['1544044892302-HJKOU0MQMO2PEV3GMQ0C/mantra05.jpg', 'Digital globe showing Africa', '50% 50%'],
  clom: ['ac20c292-79e0-428a-acf1-41d01d83faad/ICU+CLOM+CAM5+Banner+for+website.jpg', 'The ICU CLOM CAM5 wireless network camera', '80% 50%'],
  escort: ['0c83a034-e054-4f8d-99f9-6949996b4c53/Armed+Escort+Services+FINAL.jpg', 'Mantra escort Hilux with a driver, protection officer and armed police officer', '50% 55%'],
  globe: ['1677151243510-UV5O50OKB4H5EPAY9W8O/mantra06.jpg', 'Globe with Nigeria highlighted', '62% 50%'],
  team: ['df5a5c75-e7a2-4a06-87a3-c94898ef4311/Mantra+Management+Team+FINAL.jpg', 'The Mantra management team', '50% 4%'],
  delegation: ['67ba755a-8885-410c-a6cf-00c369a0c330/Innovate+UK+and+Mantra+team+at+Lagos+airport+FINAL.jpg', 'Innovate UK delegates with the Mantra team at Lagos airport', '50% 40%'],
  advisory: ['1797242263467-11LWK4EP426RZ0P90H6J/Mantra+Security+Advisory+front+cover+FINAL.jpg', 'Cover of the Mantra Year End Security Advisory, November 2026', '50% 50%'],
  spbs: ['1795615854931-7IRZOY1SLFH7OU1DGZDN/Mantra%2BSPBS%2Blogo%2Bv1.1.png', 'Mantra and Society for Professional Background Screeners logos', '50% 50%'],
  lead: ['1792418319216-3YT6JNN8AMADWVFSCI75/Mantra+Leadership+Training+FINAL+v1.0.png', 'Mantra managers at a leadership course', '50% 50%'],
  hc: ['1790172656184-ZUJ7P207442QBSROIB8H/Aniekan%2BWillie%2Band%2BPeter%2BVowles%2Bv2.jpg', 'Aniekan Willie with the British High Commissioner to Nigeria', '50% 20%'],
  p1: ['778ce8fb-d993-475b-87fd-4e986267913e/Aniekan+Willie.jpg', 'Aniekan Willie', '50% 10%'],
  p2: ['88b5d8d8-beef-4324-9e8b-947e056c50d7/Mike+Farrell.jpg', 'Michael Farrell', '50% 10%'],
  p3: ['63130464-cc2f-4196-94ff-8b7bbba24668/Joseph+Idoko.jpg', 'Joseph Idoko', '50% 10%'],
  p4: ['db48aa14-4e85-45ec-b155-760eba0773e5/Sian+Hawkes.jpg', 'Sian Hawkes', '50% 10%'],
  p5: ['b9bb6b79-dd60-4224-8cad-6ff829e7f7e9/Edikan+Willie.jpg', 'Edikan Willie', '50% 10%'],
  p6: ['bc04c755-8780-4012-93a8-2d378e870961/Sunday+Aniedi.jpg', 'Sunday Aniedi', '50% 10%'],
  p7: ['4156ceea-53f6-4dca-a1e8-5e59824eec26/Idowu+Kayode+FINAL.jpg', 'Idowu Kayode', '50% 10%'],
  logo: ['1544119775338-8L49TNRVU9XCD5F5V4QK/mantralogo01.png', 'Mantra Protection Solutions', ''],
  sheet: ['f477d69a-770c-4f63-b5b6-d7cfe6b384e1/Mantra-Certifications-Logos+November+2026.png', '', '']
};

/* ---------- copy photos onto this site so it does not rely on the old one ---------- */
rmSync(OUT, {recursive: true, force: true});
mkdirSync(OUT + '/img', {recursive: true});
const local = {};
const jobs = Object.keys(P).flatMap(k => (k == 'logo' ? [500, 1000] : k == 'sheet' ? [1500] : [300, 500, 1000, 1500, 2500]).map(w => [k, w]));
const grab = async ([k, w]) => {
  for (let n = 0; n < 3; n++) try {
    const r = await fetch(`${CDN}${P[k][0]}?format=${w}w`, {headers: {accept: 'image/webp,image/*'}, signal: AbortSignal.timeout(20000)});
    const type = r.headers.get('content-type') || '';
    if (!r.ok || !type.startsWith('image/')) throw new Error(r.status + ' ' + type);
    const f = `/img/${k}-${w}.${type.includes('webp') ? 'webp' : type.includes('png') ? 'png' : 'jpg'}`;
    writeFileSync(OUT + f, Buffer.from(await r.arrayBuffer()));
    local[k + w] = f; return;
  } catch (e) { if (n == 2) console.warn('photo stays on Mantra site:', k, w, e.message); }
};
if (!process.env.OFFLINE) await Promise.all(Array.from({length: 8}, async () => { while (jobs.length) await grab(jobs.shift()); }));
console.log(Object.keys(local).length + ' photos copied');
const src = (k, w) => local[k + w] || `${CDN}${P[k][0]}?format=${w}w`;

/* ---------- small templates ---------- */
const im = (k, {sizes = '(max-width:600px) 100vw, (max-width:900px) 50vw, 420px', hero, pos, alt, thumb, later} = {}) => {
  let z = '';
  if (k.includes('@')) { const [a, b] = k.split('@'), [at, n] = b.split('/'); k = a; pos = pos || at;
    /* 'road@12% 42%/2.6' shows the part of the photo around that point, 2.6 times larger */
    if (n) { z = `;transform:scale(${n});transform-origin:${at.split(' ').map(c => (Math.min(1, Math.max(0, (parseFloat(c) / 100 - .5 / n) / (1 - 1 / n))) * 100).toFixed(1) + '%').join(' ')}`; sizes = '(max-width:860px) 200vw, 1200px'; } }
  const set = thumb ? '' : `srcset="${(hero ? [500, 1000, 1500, 2500] : [500, 1000, 1500]).map(w => src(k, w) + ' ' + w + 'w').join(', ')}" sizes="${hero ? '100vw' : sizes}"`;
  const t = `<img ${hero && !later ? 'fetchpriority="high"' : 'loading="lazy"'} ${set} src="${src(k, thumb ? 300 : 1000)}" alt="${alt ?? P[k][1]}" style="object-position:${pos || P[k][2]}${z}" onload="this.classList.add('ok')" onerror="this.remove()">`;
  return later ? t.replace(' srcset=', ' data-srcset=').replace(' src=', ' data-src=') : t;
};
const pic = (k, o, c = '') => `<div class="pic ${c}">${im(k, o)}</div>`;
const low = (k, pos) => { if (k.includes('@')) [k, pos] = k.split('/')[0].split('@'); return `style="background-image:url('${src(k, 300)}');background-position:${pos || P[k][2]}"`; };
const li = a => a.map(x => `<li>${x}</li>`).join('');
const by = i => S.find(s => s.id == i);
const WA = 'https://wa.me/2349024444550';
by('armed-escort').img = 'road'; by('maritime').img = 'sea'; by('aviation').img = 'greet';

/* Layout pieces. The shapes come from Mantra's logo: two pieces that lock together around a step. */
const lock = ({tone = 'navy', flip, photo, body, step, extra = ''}) => `<div class="lock ${tone}${flip ? ' flip' : ''}"><div class="lp">${body}</div><div class="lv">${photo}${extra}</div>${step ? `<a class="ls" href="${step[0]}"><span>${step[1]}</span></a>` : ''}</div>`;
const hd = (h, p, more) => `<div class="hd"><h2>${h}</h2>${p ? `<p>${p}</p>` : ''}${more || ''}</div>`;
/* rows beside one large photo; the photo follows the row you point at */
const stage = items => { const n = items.findIndex(x => x[2]); return `<ul class="sg">${items.map((x, i) => { const t = `${x[2] ? pic(x[2], {sizes: '(max-width:860px) 100vw, 600px'}) : ''}<h3>${x[0]}</h3><p>${x[1]}</p>`; return `<li class="${x[2] ? 'hp1' : ''}${i == n ? ' on' : ''}">${x[3] ? `<a href="#${x[3]}">${t}</a>` : t}</li>`; }).join('')}</ul>`; };
/* photos of different widths */
const SPAN = {2: '33', 3: '222', 4: '4224', 5: '42222', 6: '422433'};
const mosaic = items => `<ul class="mz">${items.map((x, i) => { const w = (SPAN[items.length] || '222222222')[i], t = `${x[2] ? pic(x[2], {sizes: w > 2 ? '(max-width:860px) 100vw, 800px' : '(max-width:860px) 100vw, 400px'}) : ''}<h3>${x[0]}</h3><p>${x[1]}</p>`; return `<li class="s${w}">${x[3] ? `<a href="#${x[3]}">${t}</a>` : t}</li>`; }).join('')}</ul>`;
/* long rows with a photo, a name and a description */
const rows = a => `<ul class="rw">${a.map(s => `<li><a href="#${s.id}">${pic(s.img, {sizes: '(max-width:860px) 100vw, 400px'})}<h3>${s.n}</h3><div><p>${s.s}</p>${s.more ? `<p class="more">${s.more}</p>` : ''}<span class="tl">${s.go || 'View service'}</span></div></a></li>`).join('')}</ul>`;
const rel = a => `<ul class="rl">${a.map(s => `<li><a href="#${s.id}">${pic(s.img, {sizes: '160px'})}<span><b>${s.n}</b>${s.s}</span></a></li>`).join('')}</ul>`;
const story = (c, flip = 1) => `<section class="wide">${lock({tone: 'orange', flip, photo: pic(c.img, {sizes: '(max-width:860px) 100vw, 780px'}), body: `<h2>${c.n}</h2><p><b>${c.c}.</b> ${c.s}</p>`, step: ['#' + c.id, 'Read the client story']})}</section>`;
const cta = (t = 'Tell us where you operate and what you need to protect') => `<section class="band end"><div class="endb"><div><h2>${t}</h2><p>We will come back to you with advice or a quote.</p><div class="row"><a class="btn or" href="#contact">Make an enquiry</a><a class="btn ghost" href="${WA}">WhatsApp us</a></div></div><dl><dt>Lagos</dt><dd><a href="tel:+2349024444550">+234 902 444 4550</a></dd><dt>London</dt><dd><a href="tel:+447826870043">+44 7826 870 043</a></dd></dl></div></section>`;
/* k is three photos for a moving hero */
const top = (t, d, k, up) => {
  const a = [].concat(k), form = t == 'Make an enquiry';
  const photo = `<div class="bg" ${low(a[0])}>${a.map((x, i) => `<div class="mo">${im(x, {hero: !i, sizes: '(max-width:860px) 100vw, 60vw', alt: i ? '' : undefined}).replace('sizes="100vw"', 'sizes="(max-width:860px) 100vw, 60vw"').replace('loading="lazy"', 'fetchpriority="low"')}</div>`).join('')}</div>`;
  return `<section class="hero in">${lock({photo, extra: '<button class="sq vh" id="vh" aria-label="Pause moving photos"></button>', step: form ? [WA, 'Message us on WhatsApp'] : ['#contact', 'Make an enquiry'],
    body: `<nav class="cr" aria-label="Breadcrumb"><a href="/">Home</a><i>/</i>${up ? `<a href="#${up[0]}">${up[1]}</a><i>/</i>` : ''}<span aria-current="page">${t}</span></nav><div><h1>${t}</h1><p>${d}</p></div>`})}</section>`;
};

/* ---------- industries ---------- */
const IND = [
  {id: 'oil-and-gas', n: 'Oil and gas', img: 'drone', hero: 'sea', s: 'Protection for sites, vessels and people, led by former oil company security managers.',
    i: 'Our founders ran security for ExxonMobil and Afren. They know what operators, contractors and regulators expect, on land and offshore.',
    w: ['Permit from the Nigerian Upstream Petroleum Regulatory Commission (NUPRC) to operate as an oil industry service company', 'Registered with NipeX and the Nigerian Content Development and Monitoring Board (NCDMB)', 'Regional offices in Port Harcourt and Uyo, close to the main oil producing areas', 'Security advisers embedded in offshore oil fields'], sv: ['maritime', 'guarding', 'consultancy'], cs: null},
  {id: 'business-travel', n: 'Business travel and delegations', img: 'delegation', hero: 'greet', s: 'From the aircraft door to the meeting room, for executives and trade missions.',
    i: 'We plan the whole visit: routes, hotels, venues, airport help and every journey in between.',
    w: ['Airport meet and greet, with help through immigration', 'Route, hotel and venue surveys before anyone travels', 'Armed escorts, or Journey Management where the threat is lower', 'Security briefings for your group on arrival', 'On the UK Department for Business and Trade Overseas Referral Network since 2021'], sv: ['armed-escort', 'aviation', 'consultancy'], cs: 'innovate-uk'},
  {id: 'film-and-media', n: 'Film and media', img: 'road', hero: 'road', s: 'Security that lets crews work safely in demanding places.',
    i: 'Crews carry valuable equipment to unfamiliar places, often on a tight schedule. We plan the journeys and protect people and kit on the way.',
    w: ['Journey planning and route selection', 'Armed escorts for people and equipment', 'Current local intelligence for each location', 'Experience in high threat areas, including North East Nigeria'], sv: ['armed-escort', 'threat-analysis', 'consultancy'], cs: 'film-crew'},
  {id: 'offices-and-estates', n: 'Offices, retail and estates', img: 'line', hero: 'line', s: 'Guards, cameras and alarms working together, under one contract.',
    i: 'We guard more than 70 locations across Nigeria, including workplaces, shops, hotels and private homes.',
    w: ['Guards vetted before they start and supervised at every post', 'CCTV, access control and alarms installed by our own technicians', '24 hour control room, with armed response by subscription', 'Training for your own security team and drivers'], sv: ['guarding', 'technical', 'alarm-response'], cs: null}
];
/* ---------- client stories ---------- */
const CS = [
  {id: 'innovate-uk', n: 'Protecting a UK trade mission', c: 'Innovate UK', img: 'delegation', hero: 'greet', s: 'A week of meetings across Lagos and Ogun State for 21 delegates from 16 companies.',
    k: [['21', 'delegates'], ['16', 'UK companies'], ['1 week', 'in Lagos and Ogun State']],
    a: 'Innovate UK brought a large group of business visitors to Nigeria for meetings, seminars, receptions and networking events at several locations. Everyone had to arrive, move and leave safely.',
    p: ['An Advanced Survey Report with threat analysis and risk assessments', 'Inspection of every route, with security agreed at hotels and venues', 'Airport meet and greet, with fast track immigration help', 'Armed escorts for all delegates between locations', 'A safety briefing for the whole group at their hotel on arrival'],
    r: 'The group completed its week of events and told us the planning let them concentrate on business. They recommended Mantra to other organisations.', sv: ['armed-escort', 'aviation', 'consultancy']},
  {id: 'film-crew', n: 'Taking a film crew through a high threat area', c: 'Bulwark Intelligence Solutions', img: 'road', hero: 'road', s: 'Armed escorts and close protection for an international crew in North East Nigeria.',
    k: [['North East', 'Nigeria'], ['High', 'threat area'], ['Repeat', 'client on many projects']],
    a: 'Bulwark Intelligence Solutions needed to move an international film crew, and its equipment, through a region recognised as a high threat area.',
    p: ['Secure journey planning and route selection', 'Armed escorts for the crew and the equipment', 'Close protection on location'],
    r: 'Filming went ahead safely. Bulwark has used Mantra on many projects and values our understanding of what its own clients need.', sv: ['armed-escort', 'threat-analysis', 'consultancy']},
  {id: 'corporate-travel', n: 'Looking after corporate travellers nationwide', c: 'Business Travel Management (CWT Nigeria)', img: 'greet', hero: 'air', s: 'Airport help, secure transfers and journey management over several years.',
    k: [['Several years', 'of continuous support'], ['Nationwide', 'across Nigerian states'], ['One', 'supplier for travel security']],
    a: 'A travel management company needed one dependable partner for clients arriving in Nigeria and moving between states.',
    p: ['Airport meet and greet', 'Secure transfers between airports, hotels, offices and meetings', 'Journey management across multiple states, with regular updates'],
    r: 'The client relies on Mantra for all of its security needs, and singles out our attention to detail, data and prompt updates.', sv: ['armed-escort', 'aviation', 'threat-analysis']}
];
/* ---------- articles on Mantra's blog ---------- */
const B = 'https://www.mantraoperations.com/blog/';
const ART = [
  ['2026-12-16', 'Year End Security Advisory', 'Mantra rates the national security environment as high risk and looks ahead to the January 2027 elections, with practical steps for businesses.', 'advisory', B + '2026/12/14/mantra-celebrates-a-year-of-progress-and-achievement'],
  ['2026-11-25', 'Stronger background screening', 'What joining the Society for Professional Background Screeners adds to due diligence in Nigeria.', 'spbs', B + '2026/11/24/mantra-joins-the-society-for-professional-background-screeners-spbs'],
  ['2026-10-20', 'Investing in our managers', 'How leadership training supports the people who supervise security operations.', 'lead', B + '2026/10/19/mantra-strengthens-leadership-to-deliver-security-excellence'],
  ['2026-09-24', 'Meeting the British High Commissioner', 'Our part in UK and Nigeria trade, and what international companies should plan for.', 'hc', B + '2026/9/23/mantra-meets-british-high-commissioner-to-nigeria']
];
const day = d => new Date(d + 'T12:00:00Z').toLocaleDateString('en-GB', {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'});
const arts = a => `<div class="ar">${a.map((x, i) => `<a href="${x[4]}"${i ? '' : ' class="ld"'}>${i ? '' : pic(x[3], {sizes: '(max-width:860px) 100vw, 640px'})}<div><time datetime="${x[0]}">${day(x[0])}</time><h3>${x[1]}</h3><p>${x[2]}</p><span class="tl">Read on Mantra’s blog</span></div>${i ? pic(x[3], {sizes: '200px'}, x[3] == 'spbs' ? 'fit' : '') : ''}</a>`).join('')}</div>`;

const PEOPLE = [
  ['p1', 'Aniekan Willie', 'Co Founder, President and CEO, Nigeria', 'Over 30 years at ExxonMobil, including as Global Security Advisor. Former Country Security Manager for Afren PLC. Certified Protection Professional (CPP), ASIS International.'],
  ['p2', 'Michael Farrell', 'Co Founder, President and CEO, UK', 'Former Group Security Manager for Afren PLC and Global Security Operations Manager for ExxonMobil, specialising in West Africa and the Middle East.'],
  ['p3', 'Joseph Idoko', 'Vice President, Operations and New Ventures', 'Over 20 years in security, including maritime security and guard management.'],
  ['p4', 'Sian Hawkes', 'Director, Marketing and Communications, UK', 'Began her career at Esso Petroleum and later consulted on retail projects, including the Mobil 1 brand.'],
  ['p5', 'Edikan Willie', 'Manager, Business Development and Projects', 'Rose from Control Room Supervisor to senior management. Oversees client engagement and journey management.'],
  ['p6', 'Sunday Aniedi', 'Manager, Technology and Data Innovation', 'Specialist in data analytics and ICT.'],
  ['p7', 'Idowu Kayode', 'Finance Manager', 'Over 10 years in accounting, across banking and tax administration.']];

/* ---------- home ---------- */
const HP = {'armed-escort': 'road@4% 50%', guarding: 'guard@47% 20%', consultancy: 'consult@34% 30%', technical: 'tech@72% 40%', 'alarm-response': 'alarm@92% 50%', maritime: 'sea@78% 50%', aviation: 'greet@30% 50%', training: 'train@52% 50%', 'threat-analysis': 'threat@28% 50%'};
const HM = {'armed-escort': 'Escort vehicles front and rear, trained drivers and armed police officers.', guarding: 'Vetted, trained and supervised guards for offices, sites, estates and events.', consultancy: 'Risk assessments, due diligence and crisis planning.', technical: 'CCTV, access control, alarms and counter surveillance.', 'alarm-response': 'A 24 hour control room with armed teams ready to respond.', 'threat-analysis': 'Advisories checked with local contacts across Nigeria.', maritime: 'Protection for vessels and offshore assets.', aviation: 'Screening, access control and airport patrols.', training: 'Courses for security teams, drivers and protection officers.'};
const H = [
  ['contact', 'guard', 'Overview', 'Security for people and operations', 'Armed escorts, guarding, consultancy and technical security across Nigeria, planned around your risks.', 'Make an enquiry', '50% 10%'],
  ['armed-escort', 'road', 'Armed escorts', 'Safe passage, door to door', 'Protected road travel for executives, delegations and film crews, with armed police in the convoy.', 'Explore armed escorts', '50% 55%'],
  ['alarm-response', 'alarm', 'Alarm response', 'Eyes on your site, day and night', 'A 24 hour control room, with armed teams ready to respond.', 'Explore alarm response', '50% 35%']];
const strip = h => Object.keys(LG).map(k => `<li>${lg(k, 66, 170, h)}</li>`).join('');
const FIND = [['A journey', 'business-travel'], ['A site', 'offices-and-estates'], ['An operation', 'oil-and-gas'], ['A film crew', 'film-and-media']];
const office = [['Lagos', 'Head office'], ['Abuja', 'Regional office'], ['Port Harcourt', 'Regional office'], ['Uyo', 'Regional office'], ['London', 'UK consultancy office']];
const home = `<section class="hero"><div class="gs" id="gs" aria-roledescription="carousel" aria-label="Mantra highlights">${H.map((h, i) => `<div class="sl${i ? '' : ' show'}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${H.length}">${lock({photo: `<div class="bg" ${low(h[1], h[6])}>${im(h[1], {hero: 1, pos: h[6], later: i}).replace('sizes="100vw"', 'sizes="(max-width:860px) 100vw, 60vw"')}</div>`, body: `<div><h${i ? 2 : 1}>${h[3]}</h${i ? 2 : 1}><p>${h[4]}</p></div>`, step: ['#' + h[0], h[5]]})}</div>`).join('')}<div class="ctl"><div id="tabs">${H.map((h, i) => `<button aria-pressed="${!i}"><span><i></i></span>${h[2]}</button>`).join('')}</div><button class="sq" id="hold" aria-label="Pause slideshow"></button></div></div></section>
<div class="strip" role="group" aria-label="Licences, certificates and memberships"><div><ul>${strip()}</ul><ul aria-hidden="true">${strip(1)}</ul></div></div>
<section class="band"><div class="fd"><div><h2>What do you need to protect?</h2><div class="ft1">${FIND.map((f, i) => `<button aria-pressed="${!i}" aria-controls="fp${i}">${f[0]}</button>`).join('')}</div></div>${FIND.map((f, i) => { const x = IND.find(x => x.id == f[1]); return `<div class="fp${i ? '' : ' on'}" id="fp${i}">${pic(x.img, {sizes: '(max-width:860px) 100vw, 460px'})}<div><h3>${x.n}</h3><p>${x.i}</p><ul class="list">${li(x.w.slice(0, 3))}</ul><a class="btn" href="#${x.id}">See how we help</a></div></div>`; }).join('')}</div></section>
<section class="band sky">${hd('Nine services, one team', 'Use one on its own, or combine them under a single contract.')}${stage(S.map(s => [s.n, HM[s.id], HP[s.id] || s.img, s.id]))}</section>
<section class="band"><div class="ab"><div><h2>Founded by two former ExxonMobil and Afren security managers</h2><p class="lead">Mantra began in 2015. Our teams are drawn from the military and law enforcement in Nigeria and the UK.</p><a class="tl" href="#about">More about Mantra</a></div>${pic('team', {sizes: '(max-width:860px) 100vw, 560px'})}<dl class="fc"><div><dt>65+ years</dt><dd>of combined experience between our founders</dd></div><div><dt>70+ sites</dt><dd>protected by our guards across Nigeria</dd></div><div><dt>5 offices</dt><dd>Lagos, Abuja, Port Harcourt, Uyo and London</dd></div><div><dt>24 hours</dt><dd>a day in our own alarm control room</dd></div></dl></div></section>
<section class="wide">${lock({tone: 'orange', flip: 1, photo: pic('delegation', {sizes: '(max-width:860px) 100vw, 780px'}), body: '<blockquote>“We wholeheartedly recommend Mantra to any organisation seeking top-tier security services.”</blockquote><p><b>Innovate UK.</b> 21 delegates from 16 companies, protected for a week in Lagos and Ogun State.</p>', step: ['#innovate-uk', 'Read the client story']})}</section>
<section class="band"><div class="mp"><div><h2>Four offices in Nigeria, one in the UK</h2><p class="lead">Every Nigerian office provides our full range of services.</p><ul>${office.map(o => `<li><a href="#locations">${o[0]}</a><span>${o[1]}</span></li>`).join('')}</ul></div>${map}</div></section>
<section class="band sky">${hd('What we are seeing', 'Advisories and news from our analysts and managers.', '<a class="tl" href="#insights">All insights</a>')}${arts(ART.slice(0, 3))}</section>${cta()}`;

/* ---------- every page: [address, menu id, title, description, content] ---------- */
const PATH = {home: '/', services: '/services', 'armed-escort': '/services/armed-escort', guarding: '/services/security-guards', consultancy: '/services/security-consultancy', technical: '/services/technical-security', 'alarm-response': '/services/alarm-monitoring-armed-response', 'threat-analysis': '/services/threat-analysis', maritime: '/services/maritime-security', aviation: '/services/aviation-security', training: '/services/security-training', industries: '/industries', about: '/about', team: '/leadership', careers: '/careers', clients: '/clients', accreditations: '/accreditations', locations: '/locations', travel: '/travel-advisory', insights: '/insights', responsible: '/responsible-security', contact: '/contact'};
IND.forEach(x => PATH[x.id] = '/industries/' + x.id);
CS.forEach(x => PATH[x.id] = '/clients/' + x.id);
const TTL = {'armed-escort': 'Armed escort services in Nigeria', guarding: 'Security guard company in Nigeria', consultancy: 'Security consultancy and risk management in Nigeria', technical: 'CCTV, access control and technical security in Nigeria', 'alarm-response': 'Alarm monitoring and armed response in Lagos', 'threat-analysis': 'Nigeria security threat analysis', maritime: 'Maritime security in Nigeria and the Gulf of Guinea', aviation: 'Aviation security and VIP meet and greet in Nigeria', training: 'Security training courses in Nigeria'};
const G = {};
const OVH = {'oil-and-gas': 'Led by former oil company security managers', 'business-travel': 'We plan the whole visit, not just the drive', 'film-and-media': 'Your crew films, we handle the road', 'offices-and-estates': 'Guards people see, backed by systems that watch'};
const fsec = (h, intro, items, i = 0) => {
  const n = items.filter(x => x[2]).length, body = items.length == 1 ? '' : !n ? `<ul class="tx">${items.map(x => `<li><h3>${x[0]}</h3><p>${x[1]}</p></li>`).join('')}</ul>` : i % 2 && n == items.length || items.length == 2 ? mosaic(items) : stage(items);
  if (items.length == 1) return `<section class="band"><div class="one">${pic(items[0][2], {sizes: '(max-width:860px) 100vw, 640px'})}<div><h2>${h}</h2><p class="lead">${intro}</p><h3>${items[0][0]}</h3><p>${items[0][1]}</p></div></div></section>`;
  return `<section class="band${i % 2 ? '' : ' sky'}">${hd(h, intro)}${body}</section>`;
};
const over = (h, ov, who) => `<section class="band"><div class="ov${who ? '' : ' solo'}"><div><h2>${h}</h2>${ov.map((p, i) => `<p${i ? '' : ' class="lead"'}>${p}</p>`).join('')}</div>${who ? `<aside><h3>Who it is for</h3><ul>${li(who)}</ul></aside>` : ''}</div></section>`;
const faq = q => `<section class="band"><div class="two"><h2>Common questions</h2><div class="faq">${q.map((x, i) => `<details${i ? '' : ' open'}><summary>${x[0]}</summary><p>${x[1]}</p></details>`).join('')}</div></div></section>`;
const page = (id, title, desc, body) => G[id] = {title, desc, body};
const block = (g, i) => `<div class="two" style="${i ? 'margin-top:56px' : ''}"><h2>${g[0]}</h2><ul class="list">${li(g[1])}</ul></div>`;

page('home', 'Security company in Nigeria', 'Armed escorts, guarding, consultancy, technical, aviation and maritime security across Nigeria. ISO 18788 certified and licensed by the NSCDC.', home);
page('services', 'Security services in Nigeria', 'Nine security services in Nigeria: armed escorts, guards, consultancy, technical security, alarm response, threat analysis, maritime, aviation and training.',
  top('Security services in Nigeria', 'Nine services that work alone or together, so one team can cover your people, premises, vessels and information.', HS.services) + `<section class="band">${rows(S.map(s => ({...s, more: SV[s.id].sec[0][2].slice(0, 4).map(x => x[0]).join(', ')})))}</section>` + cta('Not sure which service you need? Ask us'));
S.forEach(s => {
  const st = CS.find(c => c.sv[0] == s.id && c.id != 'corporate-travel'), near = S.filter(x => x != s && x.id != 'training');
  const three = [...new Set([...CS, ...IND].filter(x => x.sv.includes(s.id)).flatMap(x => x.sv))].filter(x => x != s.id).map(by).concat(near).filter((x, i, a) => a.indexOf(x) == i).slice(0, 3);
  page(s.id, TTL[s.id], s.s + ' Ask Mantra for advice or a quote.', top(s.n, s.i, HS[s.id], ['services', 'Services']) + over(SV[s.id].h, SV[s.id].ov, SV[s.id].who) + (s.convoy ? convoy : '') + SV[s.id].sec.map((g, i) => fsec(g[0], g[1], g[2], i)).join('')
    + (st ? story(st) : '') + faq(SV[s.id].faq) + `<section class="band sky">${hd('Often combined with')}${rel(three)}</section>` + cta(`Discuss ${s.n.toLowerCase()} with our team`));
});
page('industries', 'Industries we protect in Nigeria', 'Security in Nigeria for oil and gas, business travel and trade delegations, film and media, offices, retail and estates.',
  top('Industries', 'The risks change with the work. These are the sectors where we have the most to offer.', HS.industries) + `<section class="band">${mosaic(IND.map(x => [x.n, x.s, x.id == 'oil-and-gas' ? 'sea' : x.img, x.id]))}</section><section class="band sky"><div class="two"><h2>Other sectors</h2><p class="lead">We also work with renewable energy, finance and banking, construction and real estate, mining and agriculture, legal, education, and fintech.</p></div></section>` + cta());
IND.forEach(x => { const c = CS.find(c => c.id == x.cs);
  page(x.id, 'Security for ' + x.n.toLowerCase() + ' in Nigeria', x.s + ' ' + x.i.split('. ')[0] + '.', top(x.n, x.s, HS[x.id], ['industries', 'Industries']) + over(OVH[x.id], INX[x.id].ov) + fsec('What we bring', 'Why organisations in this sector choose Mantra.', INX[x.id].items)
    + (c ? '<div class="gap"></div>' + story(c) : '') + `<section class="band">${hd('Services that fit')}${rel(x.sv.map(by))}</section>` + cta(`Talk to us about ${x.n.toLowerCase()} security`)); });
page('about', 'About Mantra, a Nigerian security company', 'Mantra Protection Solutions was founded in 2015 by former ExxonMobil and Afren security managers, with offices across Nigeria and in the UK.',
  top('About Mantra', 'A Nigerian security company, founded in 2015, with a sister company in the UK.', HS.about) + `<section class="band"><div class="ov"><div><h2>Security tailored to each client</h2><p class="lead">We combine global standards and current techniques with local expertise.</p><p>Our founders managed security for ExxonMobil and Afren. Our leadership has held senior roles across the Americas, Europe, the Middle East, Africa and Asia Pacific, and our teams include former military and law enforcement personnel from Nigeria and the UK.</p><p>Every programme is designed for the client and guided by intelligence from our own network in Nigeria.</p></div><aside><h3>What we hold ourselves to</h3><ul>${li(['Safety', 'Accountability', 'Professionalism', 'Excellence', 'Customer focus', 'Teamwork'])}</ul></aside></div></section><section class="wide">${lock({tone: 'orange', flip: 1, photo: pic('team', {sizes: '(max-width:860px) 100vw, 780px'}), body: '<h2>The people who run Mantra</h2><p>Experience from global oil companies, private security, technology and finance.</p>', step: ['#team', 'Meet the team']})}</section>` + cta());
page('team', 'Leadership team', 'Meet the founders and managers of Mantra Protection Solutions in Nigeria and the UK.',
  top('Leadership', 'Our founders and managers bring experience from global oil companies, private security, technology and finance.', HS.team) + `<section class="band"><div class="pp">${PEOPLE.map((p, i) => `<article${i < 2 ? ' class="big"' : ''}>${pic(p[0], {sizes: i < 2 ? '(max-width:860px) 100vw, 300px' : '(max-width:480px) 100vw, (max-width:1000px) 50vw, 230px'})}<div><h2>${p[1]}</h2><b>${p[2]}</b><p>${p[3]}</p></div></article>`).join('')}</div></section>` + cta());
page('careers', 'Security careers in Nigeria', 'Build a career in security with Mantra. We welcome experienced security personnel, graduates and young professionals.',
  top('Careers', 'We are always looking for experienced security personnel, graduates and young professionals.', HS.careers).replace('href="#contact"', 'href="mailto:info@mantraoperations.com?subject=Career%20application"').replace('<span>Make an enquiry</span>', '<span>Send us your CV</span>') + `<section class="band"><div class="two"><h2>How to apply</h2><div class="stackd"><p class="lead">Send your CV to <a href="mailto:info@mantraoperations.com?subject=Career%20application">info@mantraoperations.com</a></p><p>Tell us which kind of work interests you and where in Nigeria you are based.</p></div></div></section>${fsec('What to expect', 'How we look after the people who join us.', CAREERS)}`);
page('clients', 'Client stories', 'How organisations including Innovate UK, Bulwark Intelligence Solutions and CWT Nigeria use Mantra to travel, work and film safely in Nigeria.',
  top('Client stories', 'How organisations use Mantra to travel, work and film safely in Nigeria.', HS.clients) + `<section class="band">${rows(CS.map(c => ({...c, more: c.c, go: 'Read the story'})))}</section><section class="band sky">${hd('What guarding clients say')}<ul class="tx"><li><h3>TradeDepot</h3><p>The Chief Security Officer commended our guards for their training and client focus, and our managers for close supervision.</p></li><li><h3>Elcrest E&amp;P</h3><p>The Corporate Security Advisor, with over 20 years in security, rated our guards among the best in the industry for discipline.</p></li></ul><p class="aft"><a href="https://www.mantraoperations.com/testimonials">Read the full testimonials on Mantra’s site</a></p></section>` + cta());
CS.forEach(c => page(c.id, c.n + ': ' + c.c, c.s, top(c.n, c.s, HS[c.id], ['clients', 'Client stories']) + `<section class="band"><div class="ov"><div><h2>What ${c.c} needed</h2><p class="lead">${c.a}</p></div><aside><h3>At a glance</h3><dl>${c.k.map(k => `<dt>${k[0]}</dt><dd>${k[1]}</dd>`).join('')}</dl></aside></div></section>${fsec('What we did', '', STX[c.id])}<section class="band"><div class="res"><h2>The result</h2><p>${c.r}</p></div></section><section class="band sky">${hd('Services used')}${rel(c.sv.slice(0, 3).map(by))}</section>` + cta()));
page('accreditations', 'Licences and accreditations', 'ISO 9001, ISO 45001 and ISO 18788 certificates, government licences and professional memberships held by Mantra Protection Solutions.', top('Licences and accreditations', 'The certificates, permits and memberships that allow us to operate, listed so that your procurement team can check them.', HS.accreditations) + accreditations() + cta('Need copies of certificates for a tender?'));
page('locations', 'Security offices in Lagos, Abuja, Port Harcourt, Uyo and London', 'Mantra has four offices in Nigeria, in Lagos, Abuja, Port Harcourt and Uyo, and a sister company in the UK.', top('Where we operate', 'Four offices in Nigeria and one in the UK. Every Nigerian office provides our full range of services.', HS.locations) + `<section class="band sky"><div class="mp"><div><h2>Find your nearest office</h2><p class="lead">Lagos is our head office. Abuja, Port Harcourt and Uyo look after their regions, and London supports British and international companies.</p></div>${map}</div></section>` + locations() + cta());
page('travel', 'Nigeria travel advisory', 'Passport, visa, digital landing card and vaccination requirements for visitors to Nigeria.', top('Travel advisory for Nigeria', 'Entry requirements for international visitors. Last updated by Mantra on 14 May 2026.', HS.travel) + travel() + cta('Travelling soon? Plan your arrival with us'));
page('insights', 'Nigeria security insights', 'Security advisories and company news from Mantra Protection Solutions.', top('Insights', 'Advisories and news from our analysts and managers.', HS.insights) + `<section class="band">${arts(ART)}</section><section class="wide">${lock({tone: 'orange', flip: 1, photo: pic('greet', {sizes: '(max-width:860px) 100vw, 780px'}), body: '<h2>Travelling to Nigeria?</h2><p>Passport, visa, landing card and vaccination requirements in one place.</p>', step: ['#travel', 'Read the travel advisory']})}</section>` + cta('Want regular security advisories for your team?'));
page('responsible', 'Responsible security', 'How Mantra vets, trains and supervises its people, the standards it works to, and how to raise a concern.', top('Responsible security', 'Security work affects the public as well as clients. This is how we manage it, and how to tell us if something is wrong.', HS.responsible)
  + `<section class="band"><div class="two"><h2>The standard we are certified to</h2><div class="stackd"><p class="lead">We hold ISO 18788, the international management standard for private security operations.</p><p>The standard covers professional conduct, respect for human rights and the handling of complaints. Our certificate number is <b>NI25PS81716</b>. <a href="#accreditations">See all certificates and licences</a></p></div></div></section>${fsec('How we manage our people', 'The checks that run from recruitment to every shift.', RESP)}<section class="band">${block(['How armed protection works', ['Armed officers on our escorts belong to the Nigerian Mobile Police Force', 'We use them with the authorisation of the Inspector General of Police', 'We hold a police permit to engage the Special Protection Unit', 'Each escort is led by a commander trained in first aid and protective tactics']], 1)}</section><section class="band"><div class="two"><h2>Raise a concern</h2><div class="stackd"><p class="lead">If something involving our people or operations worries you, tell us. You do not need to be a client.</p><p>Email <a href="mailto:info@mantraoperations.com?subject=Concern%20about%20operations">info@mantraoperations.com</a> or call <a href="tel:+2349024444550">+234 902 444 4550</a>. Include the place, the date and what happened.</p><p>For questions about your personal data, email <a href="mailto:data@mantraoperations.com">data@mantraoperations.com</a>.</p></div></div></section>`);
let form = contact();
const sub = (a, b) => { if (form.split(a).length != 2) throw new Error('contact form: ' + a); form = form.replace(a, b); };
sub('<form id="enq">', '<form id="enq"><label class="hp" aria-hidden="true">Website<input name="Website" tabindex="-1" autocomplete="off"></label>');
sub('<div class="full"><button class="btn">Prepare my email</button></div>', '<div class="full stackd"><button class="btn" id="send" style="justify-self:start">Send enquiry</button><p class="fine">See how Mantra handles personal data in its <a href="https://www.mantraoperations.com/legal-notices">privacy notice</a>.</p></div>');
sub('<h3>Your enquiry is ready to send</h3><p>It has not been sent yet. Open it in your email app, or copy it and send it to info@mantraoperations.com.</p>', '<h3>One more step: send it by email</h3><p>We could not send it from this page, so it has not reached us yet. Open it in your email app, or copy it and send it to info@mantraoperations.com.</p>');
sub('<div id="out"', '<div id="sent" class="stackd" hidden role="status" tabindex="-1"><h2>Thank you, your enquiry has been sent</h2><p class="lead">Our team will reply to the email address you gave.</p></div><div id="out"');
page('contact', 'Contact Mantra', 'Ask for advice or a quote from Mantra Protection Solutions in Lagos, Abuja, Port Harcourt, Uyo or London.', top('Make an enquiry', 'Tell us what you need and we will come back to you with advice or a quote.', HS.contact) + form);
page('404', 'Page not found', 'This page does not exist.', top('We could not find that page', 'It may have moved. Try one of these, or call us.', HS['404']) + `<section class="band">${rel(S.slice(0, 3))}</section>`);

/* ---------- header and footer ---------- */
const M = {'armed-escort': 'Protected travel by road', guarding: 'Trained and supervised guards', aviation: 'Screening, patrols, meet and greet', maritime: 'Vessels and offshore assets', training: 'Courses for teams and drivers', consultancy: 'Risk, due diligence and crisis plans', technical: 'CCTV, access control and alarms', 'alarm-response': '24 hour control room', 'threat-analysis': 'Verified local intelligence',
  'oil-and-gas': 'On land and offshore', 'business-travel': 'Executives and trade missions', 'film-and-media': 'Crews and equipment', 'offices-and-estates': 'Guards, cameras and alarms',
  about: ['guard', 'About Mantra', 'Our purpose and values'], team: ['team', 'Leadership', 'The people who run Mantra'], careers: ['train', 'Careers', 'Build a career in security'], clients: ['threat', 'Client stories', 'How organisations use us'], accreditations: ['consult', 'Accreditations', 'Licences and ISO certificates'], locations: ['globe', 'Locations', 'Nigeria and the UK'], responsible: ['line', 'Responsible security', 'Standards and raising a concern']};
const item = h => { const s = by(h) || IND.find(x => x.id == h), x = s ? [s.img, s.n, M[h]] : M[h]; return `<li><a href="#${h}"><span class="pic">${im(x[0], {thumb: 1, alt: ''})}</span><span><b>${x[1]}</b><small>${x[2]}</small></span></a></li>`; };
const mega = (t, d, l, g, f) => `<div class="in"><h2>${t}</h2><p>${d}</p><a class="tl" href="#${l[0]}">${l[1]}</a></div>${g.map(x => `<div><h3>${x[0]}</h3><ul>${x[1].map(item).join('')}</ul></div>`).join('')}<a class="mf" href="#${f[0]}">${pic(f[1], {sizes: '300px'})}<span class="k">${f[2]}</span><b>${f[3]}</b></a>`;
const dd = (id, t, m) => `<div class="dd"><button aria-expanded="false" aria-controls="${id}">${t}</button><div class="menu" id="${id}">${m}</div></div>`;
const LOGO = `<a class="logo" href="/" aria-label="Mantra Protection Solutions, home"><img src="${src('logo', 500)}" alt="mantra" width="175" height="40" onerror="this.replaceWith('mantra')"></a>`;
const NAV = dd('m-svc', 'Services', mega('Services', 'Protection for people, premises, vessels and information across Nigeria.', ['services', 'See all services'], [['People and transport', ['armed-escort', 'guarding', 'aviation', 'maritime', 'training']], ['Systems and intelligence', ['consultancy', 'technical', 'alarm-response', 'threat-analysis']]], ['travel', 'greet', 'Travel advisory', 'What to prepare before you fly to Nigeria']))
  + dd('m-ind', 'Industries', mega('Industries', 'Security shaped around the way your sector works.', ['industries', 'See all industries'], [['Operations and travel', ['oil-and-gas', 'business-travel']], ['Media and property', ['film-and-media', 'offices-and-estates']]], ['film-crew', 'road', 'Client story', 'Taking a film crew through a high threat area']))
  + dd('m-co', 'Company', mega('Company', 'A Nigerian security company founded in 2015, with a sister company in the UK.', ['about', 'About Mantra'], [['Who we are', ['about', 'team', 'careers', 'locations']], ['Proof', ['clients', 'accreditations', 'responsible']]], ['innovate-uk', 'delegation', 'Client story', '21 UK delegates protected for a week in Lagos and Ogun State']))
  + '<a href="#insights">Insights</a><a class="btn" href="#contact">Make an enquiry</a>';
const FOOT = `<footer class="band"><div class="ft"><div>${LOGO}<h2>Global experience, local expertise.</h2><address>4B Prince Adelowo Adedeji Street<br>Lekki Phase 1, Lagos</address><p class="ct"><a href="tel:+2349024444550">+234 902 444 4550</a><br><a href="tel:+447826870043">+44 7826 870 043 (London)</a><br><a href="mailto:info@mantraoperations.com">info@mantraoperations.com</a></p></div>
<div><h3>Services</h3><ul>${S.map(s => `<li><a href="#${s.id}">${s.n}</a></li>`).join('')}</ul></div>
<div><h3>Company</h3><ul>${[['about', 'About Mantra'], ['team', 'Leadership'], ['industries', 'Industries'], ['clients', 'Client stories'], ['accreditations', 'Accreditations'], ['responsible', 'Responsible security'], ['locations', 'Locations'], ['insights', 'Insights'], ['travel', 'Travel advisory'], ['careers', 'Careers']].map(x => `<li><a href="#${x[0]}">${x[1]}</a></li>`).join('')}</ul></div>
<div><h3>Follow</h3><ul>${[['https://www.linkedin.com/company/mantra-protection-solutions-ltd/', 'LinkedIn'], ['https://www.x.com/MantraPSL', 'X'], ['https://www.youtube.com/channel/UCcLJyBOd2WmLd8hYw3jcY-Q', 'YouTube'], ['https://www.instagram.com/mantra_protection/', 'Instagram'], ['https://www.facebook.com/mantraprotectionsolutionsltd/', 'Facebook'], ['https://www.threads.com/@mantra_protection', 'Threads'], ['https://bsky.app/profile/mantrapsl.bsky.social', 'Bluesky']].map(x => `<li><a href="${x[0]}">${x[1]}</a></li>`).join('')}</ul></div></div>
<div class="legal"><span>© 2026 Mantra Protection Solutions Limited and Mantra Operations Solutions Limited</span><a href="https://www.mantraoperations.com/legal-notices">Legal notices, privacy and cookies</a></div></footer>
<nav class="bar" aria-label="Quick contact"><a href="tel:+2349024444550">Call</a><a href="${WA}">WhatsApp</a><a href="#contact">Enquire</a></nav>
<div class="wa"><div class="wap" id="wap" role="dialog" aria-labelledby="wah" hidden><div class="wah"><span class="wam" aria-hidden="true"></span><div><b id="wah">Mantra Protection Solutions</b><small>Chat with our team on WhatsApp</small></div><button class="wax" id="wax" aria-label="Close chat"></button></div><div class="wab"><p class="wamsg">Hello. How can we help you today?</p><div class="waq">__WAQ__</div><label for="wat">Your message</label><textarea id="wat" rows="3" placeholder="Type your message"></textarea><button class="btn wag" id="wag">Continue in WhatsApp</button><p class="wan">This opens WhatsApp with your message to +234 902 444 4550.</p></div></div><button class="wbtn" id="wbtn" aria-expanded="false" aria-controls="wap"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9.2 8.2c-.3 3.7 2.9 7 6.6 6.6l.9-1.5-2.1-1-1 .8a4.6 4.6 0 0 1-2.4-2.4l.8-1-1-2.1z" fill="currentColor"/></svg><span>Chat with us</span></button></div>`;

/* ---------- write the pages ---------- */
const bad = new Set();
const waq = id => { const t = by(id)?.n || IND.find(x => x.id == id)?.n; return [t ? `I would like to ask about ${t.toLowerCase()}` : '', 'I need an armed escort', 'I need guards for a site', 'I would like a quote'].filter(Boolean).filter((x, i, a) => a.indexOf(x) == i).slice(0, 4).map(x => `<button type="button">${x}</button>`).join(''); };
const link = (html, id) => html.replace(/href="#([a-z0-9-]+)"/g, (m, h) => {
  if (h == 'main') return m;
  if (!PATH[h]) { bad.add(h); return m; }
  return `href="${PATH[h]}${h == 'contact' && by(id) ? '?service=' + encodeURIComponent(by(id).n) : ''}"`;
});
const esc = t => t.replace(/&(?!amp;)/g, '&amp;').replace(/"/g, '&quot;');
const v = Date.now().toString(36);
for (const id in G) {
  const {title, desc, body} = G[id], path = PATH[id] || '/404', url = SITE + (path == '/' ? '/' : path);
  let nav = link(NAV, id).replace(new RegExp(`(<a[^>]*href="${path}")`, 'g'), '$1 aria-current="page"');
  nav = nav.replace(/<div class="dd">(?=<button[^>]*aria-controls="(m-\w+)")/g, (m, g) => { const on = {'m-svc': id == 'services' || by(id), 'm-ind': id == 'industries' || IND.some(x => x.id == id), 'm-co': /^(about|team|careers|clients|accreditations|locations|responsible)$/.test(id) || CS.some(x => x.id == id)}[g]; return on ? '<div class="dd on">' : m; });
  const full = id == 'home' ? 'Mantra Protection Solutions | ' + title : title + ' | Mantra';
  const org = LIVE && id == 'home' ? `<script type="application/ld+json">${JSON.stringify({'@context': 'https://schema.org', '@type': 'Organization', name: 'Mantra Protection Solutions Limited', url: SITE, email: 'info@mantraoperations.com', telephone: '+2349024444550', foundingDate: '2015', address: {'@type': 'PostalAddress', streetAddress: '4B Prince Adelowo Adedeji Street, Lekki Phase 1', addressLocality: 'Lagos', addressCountry: 'NG'}})}</script>` : '';
  const html = `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(desc)}">
${LIVE && id != '404' ? '' : '<meta name="robots" content="noindex">\n'}<link rel="canonical" href="${url}">
<meta property="og:title" content="${esc(full)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:type" content="website"><meta property="og:image" content="${src('road', 1000).startsWith('/') ? SITE + src('road', 1000) : src('road', 1000)}">
<script>document.documentElement.className='js'</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,500..700&family=Inter:wght@400;600;700&family=Libre+Caslon+Display&family=Libre+Caslon+Text&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/styles.css?${v}"><script src="/site.js?${v}" defer></script>${org}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${LIVE ? '' : '<p class="note">Redesign concept by DubemtheDsgnr. The official site is <a href="https://www.mantraoperations.com/">mantraoperations.com</a></p>\n'}<header class="head">${LOGO}<button id="menu" aria-label="Menu" aria-expanded="false" aria-controls="nav"><i></i><i></i><i></i></button><nav class="nav" id="nav" aria-label="Main">${nav}</nav></header>
<main id="main" tabindex="-1" style="outline:0">${link(body, id)}</main>
${link(FOOT, id).replace('__WAQ__', waq(id))}
</body>
</html>
`;
  const f = OUT + (path == '/' ? '/index' : path) + '.html';
  mkdirSync(dirname(f), {recursive: true}); writeFileSync(f, html);
}
if (bad.size) throw new Error('Links to missing pages: ' + [...bad]);
writeFileSync(OUT + '/styles.css', readFileSync('src/styles.css', 'utf8').replaceAll('__LOGO__', src('logo', 1000)).replace('__SHEET__', src('sheet', 1500)));
const old = Object.fromEntries(Object.entries(PATH).filter(([k]) => k != 'home'));
writeFileSync(OUT + '/site.js', readFileSync('src/site.js', 'utf8').replace('__OLD__', JSON.stringify(old)));
writeFileSync(OUT + '/robots.txt', LIVE ? `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n` : 'User-agent: *\nAllow: /\n');
writeFileSync(OUT + '/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.values(PATH).map(p => `<url><loc>${SITE}${p}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(Object.keys(G).length + ' pages built');
