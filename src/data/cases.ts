/**
 * "Exotic Tourism in Nepal" case architecture.
 *
 * Every venture here is ILLUSTRATIVE: the businesses, people and figures are
 * invented for teaching, while the locations, permit authorities and market
 * conditions are real. Capital figures are rough planning estimates (2026 NPR)
 * for classroom analysis, not quotations. Permit lists name the authorities
 * a founder would deal with; fees and procedures change, so students should
 * verify them with the office concerned.
 */
export type Zone = 'Himalayan' | 'Hilly' | 'Terai';

export interface CaseSite {
  name: string;
  lat: number;
  lon: number;
  elevation: string;
}

export interface CaseLink {
  code: string; // syllabus subunit code
  angle: string; // what the case illustrates there
}

export interface NepalCase {
  slug: string;
  title: string;
  venture: string;
  tagline: string;
  zone: Zone;
  sites: CaseSite[];
  climate: string;
  guests: string;
  capitalNPR: number; // estimated start-up capital
  capitalNote: string;
  permits: string[];
  swot: { s: string[]; w: string[]; o: string[]; t: string[] };
  story: string[]; // paragraphs
  links: CaseLink[];
  questions: string[];
  preset?: 'glamping' | 'ski' | 'hobbit' | 'treehouse';
}

export const CASE_DISCLAIMER =
  'Illustrative case: the venture, people and numbers are fictional and written for teaching. Locations, permit authorities and market conditions are real but should be verified before use in a real plan.';

export const cases: NepalCase[] = [
  {
    slug: 'manang-high-altitude-ski-lodge',
    title: 'Snowline Manang: A High-Altitude Boutique Ski Lodge',
    venture: 'Snowline Manang Alpine Lodge',
    tagline: 'Alpine snow tourism, seasonal hedging and heavy up-front capital at 3,500 metres.',
    zone: 'Himalayan',
    sites: [
      { name: 'Manang village (base lodge)', lat: 28.666, lon: 84.017, elevation: '≈3,520 m' },
      { name: 'Muktinath slopes (heli-ski drop zone, Mustang)', lat: 28.817, lon: 83.871, elevation: '≈3,700 m' },
    ],
    climate: 'Cold, dry rain-shadow climate; reliable snow from late December to early March, trekking seasons in spring and autumn.',
    guests: 'Indian and East Asian first-time skiers, Kathmandu-based expatriates, international heli-skiers, and spring/autumn Annapurna Circuit trekkers.',
    capitalNPR: 160_000_000,
    capitalNote: '15-room insulated lodge (≈NPR 9 crore), two surface lifts and a snow groomer (≈NPR 4.5 crore), rental fleet, wellness spa and working capital.',
    permits: [
      'Company registration at the Office of the Company Registrar (OCR), with PAN/VAT at the Inland Revenue Department',
      'Tourist-standard accommodation licence from the Department of Tourism',
      'ACAP (Annapurna Conservation Area Project) construction approval and entry permits for guests',
      'Initial Environmental Examination (IEE) or EIA under the Environment Protection Act and Rules',
      'Recommendation and local business registration with Manang Ngisyang Rural Municipality',
      'Restricted-area permits for any Upper Mustang excursions; CAAN and Department of Tourism approval for helicopter operations through a licensed operator',
    ],
    swot: {
      s: ['First mover: no commercial ski resort operates in Nepal', 'Dramatic Annapurna scenery and existing Circuit trekker traffic', 'Après-ski wellness differentiates from Indian ski hubs'],
      w: ['Very high CAPEX and long payback', 'Short ski season (≈10 weeks)', 'Road access disrupted by winter snow and monsoon landslides'],
      o: ['Indian outbound winter travel growth', 'Heli-skiing for high-spending niche guests', 'Year-round use: spring and autumn trekking, summer high-altitude training camps'],
      t: ['Climate change shortening snow cover', 'Avalanche and rescue liability', 'Competition from Gulmarg and Auli in India'],
    },
    story: [
      'Tsering Gurung grew up in Manang and spent six winters working as a ski instructor in Gulmarg, Kashmir. Every season he met Indian families who had never seen snow and Korean groups asking why Nepal, with the highest mountains on Earth, had nowhere to ski. Back home, the gentle north-facing slopes above Manang held snow from late December until early March, exactly when the trekking lodges in the village stood empty.',
      'His plan was a 15-room boutique lodge with insulated rammed-earth walls, two surface lifts, a rental shop and a small wellness spa for après-ski. The first problem was money: lifts, a snow groomer and a building at 3,500 metres pushed the estimate past NPR 16 crore. The second was seasonality. A ski lodge that earns for ten weeks cannot carry the interest on that capital for a whole year.',
      'Tsering redesigned the venture around three seasons rather than one. Winter would sell skiing and heli-skiing drops near Muktinath through a licensed helicopter operator. Spring and autumn would sell premium rooms to Annapurna Circuit trekkers. Summer would host altitude-training camps for runners and mountaineers. He brought in an Austrian lift manufacturer as a minority partner, which supplied equipment in exchange for equity, and signed allotment contracts with two Kathmandu tour operators for guaranteed winter occupancy.',
      'Investors still worried about avalanche risk, the road from Besisahar, and whether Indian skiers would choose Manang over Gulmarg. Tsering answered with a staged plan: open the lodge and a beginners’ rope tow first, prove demand for two winters, and only then add the second lift.',
    ],
    links: [
      { code: '3.1', angle: 'A new product (skiing) in a new market: a textbook case of new entry.' },
      { code: '3.3', angle: 'First-mover advantages and the risks of being the pioneer of snow tourism in Nepal.' },
      { code: '3.4', angle: 'Seasonal hedging, staged commitment and allotment contracts as risk reduction.' },
      { code: '5.6', angle: 'An equity alliance with a foreign lift manufacturer as an entry and financing route.' },
      { code: '7.4', angle: 'Why the financial plan must model three seasons, not one.' },
      { code: '2.1', angle: 'Pull factors and a returnee’s decision to change his lifestyle.' },
    ],
    questions: [
      'Is Snowline Manang a first mover or a pioneer in a market that does not yet exist? What difference does that make to its risks?',
      'Evaluate the three-season model as a risk reduction strategy. Which season carries the most risk?',
      'What are the advantages and dangers of giving equity to a foreign equipment supplier?',
      'List every permit Tsering needs and arrange them in the order he should obtain them.',
    ],
    preset: 'ski',
  },
  {
    slug: 'rara-kalinchowk-geodesic-glamping',
    title: 'Sky Domes: Luxury Geodesic Glamping at Rara Lake and Kalinchowk',
    venture: 'Sky Domes Nepal',
    tagline: 'Eco-luxury dome camps, off-grid solar heating and Instagram-led demand.',
    zone: 'Himalayan',
    sites: [
      { name: 'Rara Lake, Mugu (outside the park boundary)', lat: 29.527, lon: 82.088, elevation: '≈2,990 m' },
      { name: 'Kalinchowk, Dolakha', lat: 27.78, lon: 86.08, elevation: '≈3,800 m' },
    ],
    climate: 'Cool summers and snowy winters; clear night skies October–April; monsoon cloud June–September.',
    guests: 'Kathmandu professionals on long weekends, honeymooners, photographers and premium international slow-travellers.',
    capitalNPR: 35_000_000,
    capitalNote: '10 insulated domes with decks (≈NPR 1.8 crore), solar-thermal and battery system, a central dining dome, and launch marketing.',
    permits: [
      'Company registration (OCR) and PAN/VAT',
      'Department of Tourism licence for tourist accommodation (resort/camp category)',
      'Land lease from private owners or the municipality; structures must stay outside Rara National Park, with park office consultation',
      'Kalinchowk Rural Municipality and Chhayanath Rara Municipality business registration',
      'Environmental screening (IEE where required) for sites near protected areas',
    ],
    swot: {
      s: ['Distinctive photogenic product', 'Low CAPEX per unit compared with a hotel', 'Off-grid design suits remote sites'],
      w: ['Rara is far from Kathmandu (flight to Talcha plus walk/drive)', 'Weather-dependent operations', 'Reliance on social media'],
      o: ['Rapid growth in domestic leisure travel', 'Star-gazing and wellness niches', 'Kalinchowk cable car improving access'],
      t: ['Copycat glamping sites', 'Monsoon closures', 'Rules on construction near protected areas'],
    },
    story: [
      'Anisha Shrestha and Bibek Rai met as BHM interns at a Pokhara resort. In 2024 a short reel of a transparent dome under the Milky Way at a Kalinchowk homestay went viral, and their phones filled with friends asking where to book. No one in Nepal offered a well-designed, heated, private dome with proper service.',
      'They chose two contrasting sites. Kalinchowk is a weekend market: four hours from Kathmandu, newly reachable by cable car, busy with snow-seeking domestic tourists. Rara is the aspirational one: Nepal’s largest lake, remote, pristine and almost unknown abroad. Each dome would have double-skin insulation, a pellet stove backed by solar-thermal panels, and a private deck.',
      'Their first test was cheap: three rented tents for a Dashain weekend at Kalinchowk, sold through Instagram at NPR 9,000 a night. All three sold out in a day. The second test was harder. At Rara, the national park would not allow structures inside its boundary, so they leased private land outside it and agreed to buy vegetables and hire porters from the local community.',
      'Their business model canvas showed the risk clearly. Almost every booking came from one channel, Instagram, and almost every guest from one segment, young Kathmandu couples. They began talks with two international adventure travel agencies to reach overseas guests in the shoulder seasons.',
    ],
    links: [
      { code: '4.3', angle: 'Social media trends and consumer behaviour as sources of a new venture idea.' },
      { code: '4.8', angle: 'Recognising an opportunity in an unmet need: comfortable camping.' },
      { code: '4.9', angle: 'An Instagram-first, e-commerce sales model and its dependence risk.' },
      { code: '1.10', angle: 'Off-grid solar heating and low-impact structures as green entrepreneurship.' },
      { code: '7.6', angle: 'Reading risk from the Business Model Canvas: one channel, one segment.' },
      { code: '5.5', angle: 'Choosing foreign source markets for the shoulder seasons.' },
    ],
    questions: [
      'Trace the idea from the viral reel to the first booking. Which source of new venture ideas is at work?',
      'Prepare a Business Model Canvas for Sky Domes and identify the two weakest blocks.',
      'How should the founders choose which foreign markets to target for October–November?',
      'What would make this venture "green" rather than merely "in nature"?',
    ],
    preset: 'glamping',
  },
  {
    slug: 'langtang-everest-thermal-igloo-village',
    title: 'Ice Haven: A Thermal Igloo Village in Langtang and Khumbu',
    venture: 'Ice Haven Igloo Village',
    tagline: 'Seasonal snow architecture, cold-chain logistics and an adventure niche.',
    zone: 'Himalayan',
    sites: [
      { name: 'Kyanjin Gompa, Langtang', lat: 28.211, lon: 85.563, elevation: '≈3,870 m' },
      { name: 'Dingboche, Khumbu', lat: 27.893, lon: 86.831, elevation: '≈4,410 m' },
    ],
    climate: 'Snowpack January–March; severe cold (−15 °C nights); trekking traffic peaks in spring and autumn.',
    guests: 'Adventure travellers, winter trekkers, photographers and expedition teams acclimatising.',
    capitalNPR: 12_000_000,
    capitalNote: 'Heated base hut, snow-block moulds and tools, thermal sleeping systems, safety and rescue equipment, and three seasons of operating cash.',
    permits: [
      'Langtang National Park and Sagarmatha National Park approval for temporary structures; park entry permits for guests',
      'Khumbu Pasang Lhamu Rural Municipality permit and fees in the Everest region',
      'Department of Tourism licence through a registered trekking or tourism company',
      'Company registration (OCR) and PAN/VAT',
      'Waste-carry-out commitments agreed with the park and local pollution-control committees',
    ],
    swot: {
      s: ['Unique experience with no direct competitor', 'Low fixed assets: igloos are rebuilt each season', 'Story value for media and influencers'],
      w: ['Only operable for about ten weeks', 'Harsh working conditions for staff', 'Altitude-sickness and cold-injury risk'],
      o: ['Winter tourism in Nepal’s quiet season', 'Partnerships with lodges that close in winter', 'Science and climate-education groups'],
      t: ['Warmer winters and poor snow years', 'Park rules on structures', 'One accident could end the brand'],
    },
    story: [
      'Pasang Sherpa had guided Everest expeditions for twelve years. Each January he watched the lodges of Dingboche and Kyanjin Gompa board up while a few hardy trekkers struggled to find a warm bed. In Finland, on a guide exchange, he had slept in a glass igloo and in a traditional snow igloo built by a Sami guide, and he could not stop thinking about it.',
      'His idea used the problem, extreme cold and deep snow, as the product. Each winter a team would build eight snow igloos insulated with reindeer-free synthetic fleece and thermal sleep systems, set around a heated base hut with a dining room, hot showers and an oxygen-equipped first-aid corner. Guests would stay two nights as part of a winter trekking package.',
      'Pasang protected his downside. The igloos cost little to rebuild, so most of the capital went into the base hut, which he leased from a lodge owner who otherwise closed for winter. He kept the business inside his existing trekking company rather than creating a new firm, and he tested the concept with a single igloo and twelve guests before investing.',
      'The hardest part was logistics: food, fuel and medicine had to be carried up before the passes closed, and every gram of waste carried down. He worked out a cold-chain calendar with porters and yak herders, and agreed a carry-out waste plan with the park.',
    ],
    links: [
      { code: '4.1', angle: 'Creativity as combining a foreign idea with a local constraint.' },
      { code: '4.5', angle: 'Reverse brainstorming: turning the problem (cold, snow) into the product.' },
      { code: '4.7', angle: 'Ordinary versus breakthrough innovation in hospitality.' },
      { code: '3.4', angle: 'Leasing, piloting and low fixed assets as risk reduction.' },
      { code: '2.5', angle: 'Launching a new venture inside an existing trekking company.' },
    ],
    questions: [
      'Which stage of the creativity process does Pasang’s Finland trip represent?',
      'Explain how Pasang reduced the liability of newness.',
      'Is Ice Haven a breakthrough, technological or ordinary innovation? Justify.',
      'What ethical duties does Pasang owe to porters and the park?',
    ],
  },
  {
    slug: 'ghandruk-ilam-earth-sheltered-eco-lodge',
    title: 'Earthhouse: Earth-Sheltered "Hobbit House" Eco-Lodges in Ghandruk and Ilam',
    venture: 'Earthhouse Eco-Lodges',
    tagline: 'Biophilic hillside architecture, low visual impact and agri-tourism.',
    zone: 'Hilly',
    sites: [
      { name: 'Ghandruk, Kaski', lat: 28.375, lon: 83.807, elevation: '≈1,940 m' },
      { name: 'Ilam tea hills', lat: 26.91, lon: 87.93, elevation: '≈1,200–1,700 m' },
    ],
    climate: 'Mild subtropical-to-temperate hills; monsoon June–September; clear views October–April.',
    guests: 'European and Asian eco-travellers, families, wellness and tea tourists, domestic weekenders from Pokhara and Biratnagar.',
    capitalNPR: 60_000_000,
    capitalNote: '8 earth-sheltered units cut into terraces (≈NPR 4 crore), green roofs and drainage, kitchen and dining, farm plots and design fees.',
    permits: [
      'ACAP construction approval for Ghandruk; Ilam Municipality building permit for Ilam',
      'Department of Tourism licence for tourist accommodation',
      'Company registration (OCR), PAN/VAT; Department of Industry registration of the industrial design for the unit',
      'Trademark registration for "Earthhouse" (Department of Industry)',
      'Lease agreements with terrace landowners and tea estates',
    ],
    swot: {
      s: ['Distinctive, low-impact design that blends into the hillside', 'Natural insulation lowers heating and cooling costs', 'Farm-to-table and tea experiences'],
      w: ['Specialised construction skills', 'Moisture and drainage risk in the monsoon', 'Higher cost per room than a standard lodge'],
      o: ['Growing demand for sustainable travel', 'Agri-tourism with Gurung and tea-growing communities', 'Licensing the design to other lodges'],
      t: ['Landslides on steep terraces', 'Copycats imitating the look without the engineering', 'Approval delays inside a conservation area'],
    },
    story: [
      'Architect Sujata Gurung returned to Ghandruk after studying sustainable design in Copenhagen. The village had a problem everyone could see: new concrete lodges were blocking the famous view of Annapurna South and Machhapuchhre, and conservation officials were worried. Sujata’s answer was to build into the hill rather than on top of it.',
      'Her units are cut into old terraces, roofed with soil and grass, and fronted with round timber doors and deep windows facing the mountains. The earth keeps rooms warm in winter and cool in summer, so energy costs fall. Guests pick vegetables from the lodge farm, cook with Gurung families, and in the Ilam branch walk the tea gardens with the pickers.',
      'The design attracted attention quickly, and two lodge owners copied the round doors within a year. Sujata registered the unit design and the "Earthhouse" brand with the Department of Industry and began to offer a licence package: drawings, engineering support and the brand, for a fee and a royalty.',
      'Her partner in Ilam is a tea cooperative that leases land and supplies staff. The arrangement keeps income in the community, but it also means decisions take longer.',
    ],
    links: [
      { code: '1.10', angle: 'Green entrepreneurship through energy-saving, low-impact design.' },
      { code: '1.9', angle: 'Rural entrepreneurship and agri-tourism linkages.' },
      { code: '6.2', angle: 'Which type of IP protects a building design, a brand and a farm recipe?' },
      { code: '6.3', angle: 'Industrial design registration and its term in Nepal.' },
      { code: '6.4', angle: 'Registering the Earthhouse trademark before licensing.' },
      { code: '1.8', angle: 'Social innovation through a cooperative partnership in Ilam.' },
    ],
    questions: [
      'Which forms of intellectual property can Earthhouse use, and which one matters most for licensing?',
      'Is the Ilam cooperative partnership a social enterprise arrangement? Explain.',
      'How does the design reduce operating costs, and how would you show this in the financial plan?',
      'Suggest a risk reduction strategy for landslide and drainage risk.',
    ],
    preset: 'hobbit',
  },
  {
    slug: 'chitwan-bardia-canopy-treehouse-retreat',
    title: 'Canopy Nest: A Treehouse and Jungle Wellness Retreat in Chitwan and Bardia',
    venture: 'Canopy Nest Retreat',
    tagline: 'Community forestry partnerships and conservation hospitality.',
    zone: 'Terai',
    sites: [
      { name: 'Sauraha buffer zone, Chitwan', lat: 27.58, lon: 84.5, elevation: '≈150 m' },
      { name: 'Thakurdwara, Bardia', lat: 28.48, lon: 81.24, elevation: '≈180 m' },
    ],
    climate: 'Hot, humid Terai; best season October–March; very hot pre-monsoon and wet monsoon.',
    guests: 'Wildlife enthusiasts, yoga and wellness travellers, families and school groups.',
    capitalNPR: 50_000_000,
    capitalNote: '10 treehouse suites on engineered platforms, a wellness pavilion, a naturalist centre, and the community revenue-share fund.',
    permits: [
      'Lease or partnership agreement with a community forest user group (CFUG) and the buffer zone user committee',
      'Chitwan National Park or Bardia National Park office consultation; park entry and activity permits for guests',
      'Department of Tourism licence; company registration (OCR) and PAN/VAT',
      'Initial Environmental Examination for construction in a buffer zone',
      'Municipality building approval and structural safety certification for elevated platforms',
    ],
    swot: {
      s: ['Strong conservation story', 'Community ownership builds goodwill and security', 'Wellness diversifies beyond safari'],
      w: ['Shared decision-making with the community', 'Maintenance of timber platforms in the humid climate', 'Long hot season with low demand'],
      o: ['High-value wildlife tourism in Bardia', 'Tharu cultural experiences', 'Corporate retreats and school programmes'],
      t: ['Human–wildlife conflict', 'Overcrowding in Sauraha', 'Floods and heat waves'],
    },
    story: [
      'Rita Chaudhary, a Tharu woman from Bardia, worked for eight years as a naturalist at a Chitwan lodge. She noticed that most profits from wildlife tourism went to Kathmandu owners while the communities who lived with tigers, rhinos and crop-raiding elephants received little.',
      'Canopy Nest was designed as a partnership. A community forest user group in the Chitwan buffer zone leased forest-edge land for 25 years and receives 12% of room revenue, which funds a school, an electric fence, and compensation for crop damage. Rooms are treehouse suites on engineered platforms; the morning programme combines birdwatching with yoga and Tharu breakfasts.',
      'Rita expanded to Bardia, her home district, where tiger sightings were drawing a new kind of high-value guest. She hired and trained Tharu and Sonaha youth as naturalists and housekeepers. The contract with each forest group spelled out revenue share, employment quotas, waste management and what happens if the lodge closes.',
      'Not every decision was easy. When a wild elephant damaged a platform, the community wanted the lodge to pay for repairs and the crops lost the same night. Rita realised that the contract had not anticipated this, and she renegotiated it.',
    ],
    links: [
      { code: '1.5', angle: 'A profitable venture with a built-in social mission.' },
      { code: '1.7', angle: 'Tharu and Sonaha employment as minority entrepreneurship in tourism.' },
      { code: '1.6', angle: 'A woman founder from Bardia moving from employee to owner.' },
      { code: '1.3', angle: 'Ethical duties to the community and to wildlife.' },
      { code: '6.7', angle: 'What a community lease and revenue-share contract must contain.' },
    ],
    questions: [
      'Is Canopy Nest a social enterprise or a commercial business with CSR? Use the spectrum.',
      'Draft five essential clauses for the community forest contract.',
      'Which challenges for women entrepreneurs did Rita overcome, and how?',
      'How should Canopy Nest handle human–wildlife conflict ethically?',
    ],
    preset: 'treehouse',
  },
  {
    slug: 'bandipur-heritage-boutique-hotel',
    title: 'Newari Courtyard: A Heritage Boutique Hotel in Bandipur',
    venture: 'Newari Courtyard Heritage Hotel',
    tagline: 'Restoring a traditional house, competing on experience rather than price.',
    zone: 'Hilly',
    sites: [{ name: 'Bandipur bazaar, Tanahun', lat: 27.94, lon: 84.41, elevation: '≈1,030 m' }],
    climate: 'Pleasant hill climate year-round; clear Himalayan views in autumn and winter; monsoon mist June–September.',
    guests: 'Culture-focused international travellers, domestic couples, writers and small corporate retreats.',
    capitalNPR: 30_000_000,
    capitalNote: 'Long lease and restoration of a three-storey Newari house into 10 rooms (≈NPR 2 crore), furnishing, kitchen and pre-opening costs.',
    permits: [
      'Company registration (OCR), PAN/VAT and Department of Tourism licence',
      'Bandipur Rural Municipality building permit following local heritage conservation guidelines',
      'Long-term lease registered with the Land Revenue Office',
      'Food licence and hygiene compliance (Department of Food Technology and Quality Control)',
      'Employer registration with the Social Security Fund',
    ],
    swot: {
      s: ['Authentic heritage building', 'Pedestrian bazaar with strong character', 'Small size allows personal service'],
      w: ['Restoration costs and hidden structural problems', 'Few rooms limit revenue', 'Seasonal demand'],
      o: ['Experience-based differentiation', 'Cooking classes, Newari heritage walks and paragliding partnerships', 'Weddings and writers’ retreats'],
      t: ['Many guest houses competing on price', 'Earthquake risk in old buildings', 'Over-commercialisation of the bazaar'],
    },
    story: [
      'This case continues the Bandipur strategy exercise from Chapter 3. Sita Pradhan and her partners chose Option B: a ten-room heritage hotel in a restored Newari house rather than a 30-room mid-range hotel or a café franchise.',
      'They signed a 20-year lease with the owner’s family, who live in Kathmandu, and restored the building with local craftsmen using traditional timber windows and brick, reinforced with discreet earthquake-resistant steel frames. Each room is named after a Bandipur trade family.',
      'Sita’s co-founder Arjun previously worked as food and beverage manager for a Kathmandu hotel group. He wanted the group to invest, but the group’s board thought a ten-room property was too small to matter. Arjun left to join Sita, and later persuaded his former employer to send its corporate retreats to Bandipur, a relationship that now fills the hotel on weekday nights.',
      'Registering the business took longer than restoring the first floor: company registration, tax registration, the tourism licence, the municipality’s heritage approval and the lease registration each needed documents from the others.',
    ],
    links: [
      { code: '3.5', angle: 'Differentiation and focus strategy for a small heritage hotel.' },
      { code: '2.5', angle: 'Why the corporate group did not intrapreneur the idea, and what it lost.' },
      { code: '6.8', angle: 'The sequence of registrations for a new hotel in Nepal.' },
      { code: '7.2', angle: 'Business planning when costs are uncertain (restoration surprises).' },
      { code: '7.5', angle: 'Which reasons for plan failure threaten a heritage restoration?' },
    ],
    questions: [
      'Classify Newari Courtyard’s strategy using Porter’s generic strategies.',
      'Map the registration process Sita followed. Where could it be shortened?',
      'Why might a large hotel group reject a good idea? Link to corporate entrepreneurship.',
      'Which risks in the restoration should the business plan highlight for the bank?',
    ],
  },
  {
    slug: 'pokhara-paragliding-lakeside-microbrewery',
    title: 'Thermal & Hops: Paragliding and a Lakeside Micro-Brewery in Pokhara',
    venture: 'Thermal & Hops',
    tagline: 'Adventure sport plus craft beer: bundling, branding and going global.',
    zone: 'Hilly',
    sites: [
      { name: 'Lakeside, Pokhara (brewpub)', lat: 28.21, lon: 83.96, elevation: '≈800 m' },
      { name: 'Sarangkot launch site', lat: 28.244, lon: 83.947, elevation: '≈1,600 m' },
    ],
    climate: 'Subtropical; flying season October–May with best thermals in autumn and spring; heavy monsoon rain.',
    guests: 'Backpackers and adventure tourists, Indian leisure groups, domestic youth, and expatriates.',
    capitalNPR: 45_000_000,
    capitalNote: 'Tandem gliders and safety gear, a 500-litre brewhouse and fermenters, the Lakeside taproom fit-out, and licences.',
    permits: [
      'Department of Tourism licence for the paragliding operator and certified tandem pilots; airspace coordination with the Civil Aviation Authority of Nepal (CAAN)',
      'Industry registration for the brewery (Department of Industry) and excise licence (Inland Revenue Department)',
      'Company registration (OCR), PAN/VAT; Pokhara Metropolitan City business licence',
      'Trademark registration for the "Thermal & Hops" name and labels',
      'Food and hygiene compliance (DFTQC); insurance for adventure activities',
    ],
    swot: {
      s: ['A bundled experience (fly in the morning, taste in the evening)', 'Strong brand story', 'Two revenue streams with different seasons'],
      w: ['Two complex, regulated businesses under one roof', 'Safety record must be perfect', 'Brewing requires scarce skills'],
      o: ['Export of the brand to India and the Gulf diaspora', 'Brewery tours and festivals', 'Pokhara International Airport bringing more visitors'],
      t: ['Accidents and weather', 'Copying of the beer recipe by departing brewers', 'Tax and excise changes'],
    },
    story: [
      'Kiran Thapa worked in Dubai for nine years, first in construction and then in a hotel bar. His savings, and those of two friends from the same Syangja village, became the seed capital for a business that joined their passions: paragliding over Phewa Lake and craft beer.',
      'The concept is a bundle. Guests fly tandem from Sarangkot in the morning and receive a voucher for a tasting flight at the Lakeside brewpub in the evening. Beer sales are steady in the monsoon, when flying stops, so the two businesses balance each other’s seasons.',
      'The beers became popular quickly, especially a ginger-lemongrass ale. When their first head brewer left to join a competitor, Kiran realised that the recipe was the most valuable thing the company owned and that nothing protected it. They now use non-disclosure agreements and split the recipe between two staff members.',
      'Two years in, an investor from the Nepali community in Doha proposed opening a Thermal & Hops taproom in Qatar under licence. Kiran must decide whether to license the brand, form a joint venture, or simply export bottled beer, and which market to try first: the Gulf diaspora, India or Australia.',
    ],
    links: [
      { code: '2.2', angle: 'Returnee migrants and the intentions that turn savings into ventures.' },
      { code: '5.3', angle: 'Motivations to go global: diaspora demand and brand growth.' },
      { code: '5.6', angle: 'Licensing vs joint venture vs exporting for a hospitality brand.' },
      { code: '5.7', angle: 'Barriers to alcohol and hospitality trade in the Gulf.' },
      { code: '6.6', angle: 'Protecting a beer recipe as a trade secret.' },
      { code: '6.4', angle: 'Registering the brand before licensing it abroad.' },
    ],
    questions: [
      'Which entry strategy would you recommend for Qatar, and why?',
      'Should the ginger-lemongrass recipe be patented or kept as a trade secret?',
      'How does the bundle reduce seasonal risk? Show it with rough monthly numbers.',
      'What barriers to international trade would Thermal & Hops face in the Gulf?',
    ],
  },
];

export function getCase(slug: string): NepalCase | undefined {
  return cases.find((c) => c.slug === slug);
}

export function casesForSubunit(code: string): Array<NepalCase & { angle: string }> {
  return cases.flatMap((c) => c.links.filter((l) => l.code === code).map((l) => ({ ...c, angle: l.angle })));
}

export function casesForChapter(n: number): NepalCase[] {
  return cases.filter((c) => c.links.some((l) => l.code.startsWith(`${n}.`)));
}

export function formatNPR(n: number): string {
  if (n >= 10_000_000) return `NPR ${(n / 10_000_000).toFixed(n % 10_000_000 ? 1 : 0)} crore`;
  if (n >= 100_000) return `NPR ${(n / 100_000).toFixed(0)} lakh`;
  return `NPR ${n.toLocaleString('en-IN')}`;
}
