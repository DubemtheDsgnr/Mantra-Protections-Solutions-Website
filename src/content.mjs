/* Page content. Each item is [title, description, photo]. A photo is a key from P in build.mjs,
   optionally followed by @, a focal point and a zoom, such as 'sea@75% 46%/1.9'. Items without a photo show as text. */

/* moving hero photos for each page, chosen to match the page */
export const HS = {
  services: ['road', 'tech', 'alarm'], industries: ['drone@50% 28%', 'delegation', 'sea'],
  'armed-escort': ['road', 'greet', 'air'], guarding: ['guard', 'line', 'alarm'], consultancy: ['consult', 'drone', 'threat'],
  technical: ['tech', 'alarm', 'cyber'], 'alarm-response': ['alarm', 'tech', 'guard'], 'threat-analysis': ['threat', 'cyber', 'globe'],
  maritime: ['sea', 'sea@90% 40%', 'globe'], aviation: ['greet', 'air', 'delegation'], training: ['train', 'lead', 'line'],
  'oil-and-gas': ['sea', 'drone', 'consult'], 'business-travel': ['greet', 'delegation', 'air'], 'film-and-media': ['road', 'drone', 'threat'], 'offices-and-estates': ['line', 'tech', 'alarm'],
  about: ['guard', 'team', 'delegation'], team: ['team', 'consult', 'lead'], careers: ['train', 'line', 'lead'], clients: ['delegation', 'greet', 'threat'],
  'innovate-uk': ['delegation', 'greet', 'air'], 'film-crew': ['road', 'threat', 'drone'], 'corporate-travel': ['greet', 'air', 'delegation'],
  accreditations: ['consult', 'guard', 'line'], locations: ['map2', 'globe', 'guard'], travel: ['greet', 'air', 'delegation'],
  insights: ['threat', 'hc', 'cyber'], responsible: ['line', 'guard', 'train'], contact: ['alarm', 'guard', 'road'], '404': ['line', 'guard', 'road']
};

export const SV = {
  'armed-escort': {
    h: 'Protection for every journey',
    ov: ['Road travel is where most visitors to Nigeria are exposed. Our armed escort teams cut that exposure by planning each route and staying with you from the moment you arrive until you reach your destination.',
      'We work with the full authorisation of the Inspector General of Police to use officers of the Nigerian Mobile Police Force (MOPOL), and run teams from our hubs in Lagos, Abuja, Port Harcourt and Uyo, 24 hours a day.'],
    who: ['Executives and corporate travellers', 'Trade delegations', 'Film crews', 'Aid agencies', 'High net worth individuals'],
    sec: [
      ['The escort team', 'Every armed escort is built from the same four parts.', [
        ['Lead and chase vehicles', 'Escort vehicles travel in front of and behind yours, so the road ahead is checked and nobody can close in from behind.', 'road'],
        ['Escort commander', 'Leads the team on the ground and is trained in first aid and protective security tactics.', 'road@89% 42%/2.5'],
        ['Professional drivers', 'Trained in defensive and evasive driving, so they avoid trouble on the road as well as react to it.', 'road@68% 33%/3'],
        ['Armed police officers', 'Fully equipped officers of the Nigerian Mobile Police Force, used with the authorisation of the Inspector General of Police.', 'road@12% 42%/2.6']]],
      ['What we can arrange', 'Escorts are planned around your flights, meetings and group size.', [
        ['Airport pick up and drop off', 'Collection from, and return to, any airport in Nigeria, timed to your flight.', 'air'],
        ['VIP airport meet and greet', 'We meet you on arrival and guide you through the airport to your waiting vehicle.', 'greet'],
        ['Travel within and between cities', 'Escorted journeys across town or between cities, with every route planned before you set off.', 'alarm@72% 24%/2'],
        ['Premium vehicles, including buses', 'Executive cars for individuals, and buses for groups and delegations.', 'air@30% 62%/1.9'],
        ['Hardened vehicles', 'Used for routes and periods where the threat level is higher.', 'road@45% 62%/1.9'],
        ['A back up vehicle', 'If a vehicle is held up by a road incident, a back up vehicle is ready to move you on.', 'alarm@84% 50%/2.2']]],
      ['Other levels of protection', 'Not every trip needs a full armed escort.', [
        ['Journey Management', 'Our vehicles and drivers, for trips where the threat level does not call for an armed police back up vehicle.', 'alarm@72% 24%/2'],
        ['VIP and executive protection', 'Round the clock close protection for executives, high net worth individuals, public figures, religious leaders and aid agencies.', 'guard@21% 32%/2.3']]]],
    faq: [['Are the armed officers police?', 'Yes. They are officers of the Nigerian Mobile Police Force, used with the authorisation of the Inspector General of Police.'],
      ['Which cities do you cover?', 'All major cities in Nigeria, from our hubs in Lagos, Abuja, Port Harcourt and Uyo.'],
      ['What happens if a vehicle breaks down?', 'A back up vehicle is ready to step in and carry you on to your destination.'],
      ['Do I always need an armed escort?', 'No. Where the threat is lower, Journey Management gives you our vehicles and trained drivers without an armed police back up vehicle.']]
  },
  guarding: {
    h: 'Guards who set the standard for your site',
    ov: ['Guards are the people your staff, visitors and neighbours see every day. We recruit carefully, train before anyone is posted and supervise every post.',
      'We have been licensed by the Nigerian Security and Civil Defence Corps (NSCDC) as a guard company since we were founded in 2015. Today hundreds of our guards protect more than 70 locations across Nigeria.'],
    who: ['Oil and gas facilities', 'Banks and financial services', 'Telecoms', 'Construction and manufacturing', 'Hotels and retail', 'Estates, homes and events'],
    sec: [
      ['How we keep standards high', 'Five habits that keep a guard force disciplined.', [
        ['Background checks', 'Every recruit is background checked and assessed for suitability before joining.', 'line@45% 48%/1.9'],
        ['Training before deployment', 'Guards complete training before their first posting, then regular refresher courses.', 'train'],
        ['Supervision at every post', 'Patrol Supervisors and an Operations Manager visit posts and support the guards on them.', 'guard'],
        ['Regular rotation', 'Guards are rotated so that no post becomes routine or complacent.', 'line'],
        ['Equipment supplied', 'Mantra supplies all the equipment our guards need to do the job.', 'guard@48% 32%/2.3']]],
      ['Who we guard', 'Guarding is planned around the way each kind of site works.', [
        ['Oil and gas facilities', 'Sites where access control and safety rules are strict.'],
        ['Banks and financial services', 'Branches and offices where cash, staff and customers need protecting.'],
        ['Telecoms, construction and manufacturing', 'Plants, yards and equipment that must be watched day and night.'],
        ['Hotels and retail', 'Public facing sites where guards are also the first welcome.'],
        ['Estates, homes and special events', 'Residential guarding and security for one off events.']]]],
    faq: [['Are your guards licensed?', 'Mantra has been licensed by the Nigerian Security and Civil Defence Corps (NSCDC) as a guard company since 2015.'],
      ['How many sites do you guard?', 'Hundreds of our guards protect more than 70 locations across Nigeria.'],
      ['Can guarding include armed response?', 'Yes. Armed response can be added to your guarding contract by subscription.'],
      ['Who provides the equipment?', 'Mantra supplies all the equipment our guards use.']]
  },
  consultancy: {
    h: 'Know the risk before you commit',
    ov: ['Good security starts before anything is signed, bought or built. Our consultants look at where you plan to work and who you plan to work with, then give you a practical plan to reduce the risk.',
      'Consultancy teams are available 24 hours a day, 7 days a week, for companies entering Nigeria and for those already operating here.'],
    who: ['Companies entering Nigeria', 'Organisations already operating here', 'Investors and partners', 'Boards and security managers'],
    sec: [
      ['Entering Nigeria', 'Checks and plans before you commit.', [
        ['Due diligence on partners', 'Financial checks and background checks on the companies and people you plan to work with.', 'consult'],
        ['Drone surveys of possible sites', 'Aerial surveys and risk assessments of office locations before you sign a lease.', 'drone'],
        ['Policies and staff training', 'Corporate security policies written for your business, with training for your staff.', 'train@82% 28%/2.3']]],
      ['Already operating here', 'Support that keeps your security up to date.', [
        ['Security awareness seminars', 'Sessions that help your staff recognise risks and know how to respond.', 'train'],
        ['Security management systems', 'We design and put in place the systems that run your security day to day.', 'alarm'],
        ['Fraud investigations', 'Investigations carried out together with forensic auditors.', 'threat']]],
      ['Crisis management', 'Plans for the day something goes wrong.', [
        ['Contingency and continuity planning', 'Plans that keep your business running through an incident.'],
        ['Kidnap and ransom response', 'Specialist support if one of your people is kidnapped.']]]],
    faq: [['When should we involve you?', 'Ideally before you commit to a partner, a location or a project, so the risks shape the plan.'],
      ['Can you assess a site before we lease it?', 'Yes. We carry out drone surveys and risk assessments of possible office locations.'],
      ['Are you available out of hours?', 'Yes. Consultancy teams are available 24 hours a day, 7 days a week.']]
  },
  technical: {
    h: 'Systems designed for your site, and kept working',
    ov: ['Cameras, alarms and access control only protect you if they suit the site and keep working. Our own technicians design, supply, install and maintain every system.',
      'We also sweep offices for hidden cameras and listening devices, and are the exclusive supplier in Nigeria of the ICU CLOM CAM5 wireless camera.'],
    who: ['Offices and headquarters', 'Industrial sites', 'Homes and estates', 'Boardrooms with confidential information'],
    sec: [
      ['Systems we install', 'From a single camera to a whole site.', [
        ['IP cameras and CCTV', 'Cameras that record your site and can be watched live from a control room.', 'tech@64% 22%/2.4'],
        ['Intrusion detection and alarms', 'Sensors that raise the alarm the moment someone breaks in.', 'alarm@84% 50%/2.2'],
        ['Image recognition', 'Software that picks out people or vehicles in camera footage.', 'alarm@25% 25%/2'],
        ['Access control and turnstiles', 'Keypads and turnstiles that let the right people in and keep others out.'],
        ['Biometric systems', 'Fingerprint recognition for doors, with a record of who entered.'],
        ['Live tracking', 'Real time tracking of people and vehicles.', 'alarm@72% 24%/2']]],
      ['Counter surveillance', 'For boardrooms and offices where conversations must stay private.', [
        ['Office sweeps', 'We search offices for hidden cameras and listening devices using Technical Surveillance Counter Measures (TSCM).', 'consult']]],
      ['ICU CLOM CAM5 wireless camera', 'A camera you can put almost anywhere.', [
        ['Supplied exclusively by Mantra', 'We are the only supplier of this camera in Nigeria.', 'clom@79% 46%/1.7'],
        ['Full HD video over 4G', 'Works over the mobile network, with day and night motion detection.'],
        ['Alerts to phone, email or PC', 'You see what triggered the camera as soon as it happens.'],
        ['Simple to install and move', 'No specialist installation, and easy to move to a new spot.']]]],
    faq: [['Do you maintain the systems you install?', 'Yes. We design, supply, install and maintain each system.'],
      ['Can you check our offices for listening devices?', 'Yes, using Technical Surveillance Counter Measures (TSCM).'],
      ['Does the CLOM CAM5 need specialist installation?', 'No. It is simple to install and easy to move.']]
  },
  'alarm-response': {
    h: 'Help on the way within minutes',
    ov: ['Burglaries and armed hold ups happen fast. Our alarms and panic buttons send a signal to our 24 hour control room, which sends an armed response team to you.',
      'Our typical response time to a distress call is 10 to 15 minutes within the Lagos Islands. Where an armed response is needed, we hold a permit to engage the Nigeria Police Force Special Protection Unit (SPU).'],
    who: ['Homes', 'Offices', 'Business premises', 'Guarded sites that want extra cover'],
    sec: [
      ['How it works', 'Four links in one chain, from alarm to arrival.', [
        ['Alarms and panic buttons', 'Designed for your home, office or business premises.', 'tech'],
        ['24 hour control room', 'Our staff watch alarm signals and camera feeds around the clock.', 'alarm'],
        ['Armed response team', 'A team is sent to burglaries, hold ups and other emergencies.', 'guard'],
        ['Police backing', 'Response backed by our permit to engage the Special Protection Unit (SPU).', 'road@12% 42%/2.6']]],
      ['Ways to subscribe', 'Choose what suits your site.', [
        ['As part of guarding', 'Add armed response to your guarding contract.'],
        ['As a dedicated service', 'Take alarm monitoring and armed response on its own.']]]],
    faq: [['How fast do you respond?', 'Typically within 10 to 15 minutes within the Lagos Islands.'],
      ['Do I need your guards to subscribe?', 'No. Armed response is available on its own or as part of guarding.'],
      ['Who watches the alarms?', 'Our own 24 hour control room.']]
  },
  'threat-analysis': {
    h: 'Intelligence you can act on',
    ov: ['Decisions about travel, investment and staff safety depend on knowing what is really happening on the ground. Our analysts check each piece of intelligence with a network of local contacts across Nigeria before it reaches you.',
      'Our Year End Security Advisory for 2026 rated the national security environment as high risk and looked ahead to the January 2027 elections.'],
    who: ['Oil and gas', 'Maritime', 'Aviation', 'Transport and logistics', 'Investors and boards'],
    sec: [
      ['What you receive', 'Intelligence in the form your team can use.', [
        ['Security advisories', 'Regular reports on incident trends across Nigeria, with recommendations.', 'advisory'],
        ['Intelligence reports', 'Analysis to support policy and investment decisions.', 'threat@58% 40%/2'],
        ['Briefings and seminars', 'Presentations on the risks facing your area of business.', 'threat'],
        ['Risk assessments', 'A gap analysis of your current security, with the improvements we recommend.', 'consult'],
        ['Help putting it into practice', 'Support to carry out the recommendations.', 'guard']]]],
    faq: [['How do you check intelligence?', 'Each piece is verified with our network of local contacts across Nigeria before it reaches you.'],
      ['Can we receive regular advisories?', 'Yes. We publish regular Nigeria security advisories with incident trends and recommendations.']]
  },
  maritime: {
    h: 'Protection that goes offshore',
    ov: ['Vessels and offshore installations in Nigerian waters and the Gulf of Guinea need specialist protection, and the right approvals to provide it.',
      'We operate as a Private Maritime Security Company under a Memorandum of Agreement approved by the Nigerian Navy, and are accredited by the Maritime Security Providers Association of Nigeria (MASPAN). Our Port Harcourt office oversees maritime operations.'],
    who: ['Shipping companies', 'Oil and gas operators', 'Port operators', 'Offshore contractors'],
    sec: [
      ['What is included', 'Protection at sea, offshore and in port.', [
        ['Armed protection on board', 'Security on vessels operating in Nigerian waters.', 'sea@32% 66%/1.9'],
        ['Field security vessels and escorts', 'Escort vessels that accompany your vessel or protect your field.', 'sea'],
        ['Advisers in offshore oil fields', 'Security advisers who work on site with your offshore teams.', 'sea@75% 46%/1.9'],
        ['Port security assessments', 'Reviews of port security, with the improvements we recommend.', 'consult'],
        ['24 hour intelligence analysis', 'Round the clock monitoring of threats at sea.', 'threat'],
        ['Offshore safety and security training', 'Courses for crews and offshore staff.', 'train'],
        ['Hijack negotiation assistance', 'Specialist support if a vessel is hijacked.']]]],
    faq: [['Are you approved to work at sea?', 'Yes. We operate as a Private Maritime Security Company under a Memorandum of Agreement approved by the Nigerian Navy, and are accredited by MASPAN.'],
      ['Which office runs maritime work?', 'Our Port Harcourt office oversees maritime security operations.']]
  },
  aviation: {
    h: 'Safe passage through the airport',
    ov: ['Airports are busy places, and moving people, bags and aircraft safely depends on careful screening and control. We are approved by the Nigerian Civil Aviation Authority (NCAA) to provide aviation security.',
      'Our certified staff are trained for airport environments. For VIP guests, we meet them at the aircraft and take them through the airport to a waiting escort vehicle.'],
    who: ['Airlines', 'Private aviation', 'Airport operators', 'VIP travellers'],
    sec: [
      ['What is included', 'Security for every stage of a flight.', [
        ['Check in security and access control', 'Control of who reaches check in and restricted areas.', 'guard@48% 32%/2.3'],
        ['Passenger profiling', 'Checks on travel documents and visas.', 'delegation'],
        ['Passenger and baggage screening', 'Screening of people and bags before they board.', 'delegation@25% 80%/1.9'],
        ['Ramp and gate security', 'Protection of aircraft and the areas around them.', 'air@88% 45%/2.2'],
        ['Cabin searches', 'Searches of aircraft cabins before passengers board.', 'air@64% 50%/2.2'],
        ['Airport patrols', 'Regular patrols of terminals and airside areas.']]],
      ['VIP meet and greet', 'For guests who need a smooth, discreet arrival.', [
        ['From the aircraft to the car', 'We meet your guest at the aircraft and take them through the airport to an escort vehicle waiting outside.', 'greet']]]],
    faq: [['Are you approved for aviation security?', 'Yes, by the Nigerian Civil Aviation Authority (NCAA).'],
      ['Can you meet a guest at the aircraft?', 'Yes. We meet guests at the aircraft and take them through the airport to a waiting escort vehicle.']]
  },
  training: {
    h: 'Practical skills for your own team',
    ov: ['Your own staff are often the first to notice a problem. Our courses give security teams, drivers and protection officers skills they can use straight away.',
      'Choose an established course or have one written for your organisation. Several clients have outsourced all of their security training to us, and in 2026 we launched the Mantra Training Academy.'],
    who: ['In house security teams', 'Drivers', 'Protection officers', 'Managers responsible for security'],
    sec: [
      ['Courses', 'Delivered by our instructors and trusted partners.', [
        ['Security management systems', 'Risk assessment, access control, emergency planning and drills.', 'alarm'],
        ['Close and executive protection', 'Advance work, formations, route planning and evacuation.', 'guard@75% 32%/2.3'],
        ['Security operatives', 'Incident reporting, escalation, conflict management and client communication.', 'line'],
        ['Defensive driving', 'Delivered with the Federal Road Safety Corps of Nigeria.', 'road@68% 33%/3'],
        ['First aid', 'Delivered with the Nigerian Red Cross Society, including CPR and trauma care.', 'lead']]]],
    faq: [['Can you write a course for us?', 'Yes. Choose an established course or have one written for your organisation.'],
      ['Who delivers driving and first aid courses?', 'Defensive driving is delivered with the Federal Road Safety Corps, and first aid with the Nigerian Red Cross Society.']]
  }
};

export const INX = {
  'oil-and-gas': {ov: ['Oil and gas work brings together remote sites, valuable equipment, offshore operations and strict regulation. Our founders ran security for ExxonMobil and Afren, so they know what operators, contractors and regulators expect.'],
    items: [['NUPRC permit', 'Permitted by the Nigerian Upstream Petroleum Regulatory Commission to operate as an oil industry service company.', 'consult'],
      ['Registered with NipeX and NCDMB', 'Registered with the Nigerian Petroleum Exchange and the Nigerian Content Development and Monitoring Board.', 'drone'],
      ['Offices near the oil producing areas', 'Regional offices in Port Harcourt and Uyo, close to where much of the work happens.', 'map2'],
      ['Advisers offshore', 'Security advisers embedded in offshore oil fields.', 'sea']]},
  'business-travel': {ov: ['Visitors to Nigeria need to arrive, move between meetings and leave safely, often on a tight schedule. We plan the whole visit: routes, hotels, venues, airport help and every journey in between.'],
    items: [['Airport meet and greet', 'We meet you on arrival and help you through immigration.', 'greet'],
      ['Surveys before you travel', 'We inspect routes, hotels and venues before anyone arrives.', 'drone'],
      ['Escorts or Journey Management', 'Armed escorts, or our vehicles and drivers where the threat is lower.', 'road'],
      ['Briefings on arrival', 'A security briefing for your group at the hotel.', 'delegation'],
      ['Trusted by the UK government network', 'On the UK Department for Business and Trade Overseas Referral Network since 2021.', 'hc']]},
  'film-and-media': {ov: ['Crews carry valuable equipment to unfamiliar places, often on a tight schedule. We plan the journeys and protect people and kit on the way, including in high threat areas.'],
    items: [['Journey planning and route selection', 'Each move is planned before the crew sets off.', 'alarm@72% 24%/2'],
      ['Armed escorts for people and equipment', 'Protection for the crew and the kit on every journey.', 'road'],
      ['Local intelligence for each location', 'Current information from our analysts and local contacts.', 'threat@58% 40%/2'],
      ['Experience in high threat areas', 'Including work with an international film crew in North East Nigeria.']]},
  'offices-and-estates': {ov: ['Workplaces, shops, hotels and homes need security that people can see, backed by systems that watch around the clock. We guard more than 70 locations across Nigeria.'],
    items: [['Vetted and supervised guards', 'Background checked, trained before posting and supervised at every post.', 'line'],
      ['Cameras and access control', 'CCTV, access control and alarms installed by our own technicians.', 'tech'],
      ['24 hour control room', 'Alarm monitoring, with armed response by subscription.', 'alarm'],
      ['Training for your team', 'Courses for your own security staff and drivers.', 'train']]}
};

export const STX = {
  'innovate-uk': [['Advanced Survey Report', 'Threat analysis and detailed risk assessments before the visit.', 'consult'], ['Every route inspected', 'Routes checked, with security agreed at hotels and venues.', 'alarm@72% 24%/2'], ['Airport meet and greet', 'Delegates met on arrival, with fast track immigration help.', 'greet'], ['Armed escorts', 'Secure transport for all delegates across Lagos and Ogun State.', 'road'], ['Briefing on arrival', 'A safety and security briefing for the whole group at their hotel.', 'delegation']],
  'film-crew': [['Journey planning', 'Secure journey planning and route selection.', 'alarm@72% 24%/2'], ['Armed escorts', 'Protection for the crew and its equipment.', 'road'], ['Close protection', 'Protection on location while the crew worked.', 'guard']],
  'corporate-travel': [['Airport meet and greet', 'Travellers met on arrival.', 'greet'], ['Secure transfers', 'Between airports, hotels, offices and meetings.', 'air'], ['Journey management', 'Across multiple states, with regular updates.', 'alarm@72% 24%/2']]
};

export const CAREERS = [['Background checks', 'Every new starter is checked before joining.', 'line@45% 48%/1.9'], ['Training before your first post', 'Then regular refresher courses.', 'train'], ['Support on every post', 'Patrol Supervisors and an Operations Manager are there to help.', 'guard'], ['Room to grow', 'One of our managers began as a Control Room Supervisor.', 'lead']];
export const RESP = [['Vetted people', 'Background checks and suitability assessments for every guard.', 'line'], ['Trained before deployment', 'With regular refreshers, including conflict management and incident reporting.', 'train'], ['Supervised posts', 'Patrol Supervisors and an Operations Manager oversee every post.', 'guard'], ['Lawful armed protection', 'Armed officers on our escorts belong to the Nigerian Mobile Police Force, used with the authorisation of the Inspector General of Police.', 'road@12% 42%/2.6']];
