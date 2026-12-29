/**
 * Scenario Drills: short branching hospitality management and entrepreneurship choices.
 *
 * Each drill is three decisions deep, and the second and third decisions depend on the first
 * (true branching, not a fixed list). Every choice moves three meters (guest satisfaction,
 * profit, team morale) and gives immediate feedback naming the concept behind it.
 * Ventures and people are illustrative; places and market conditions are real.
 */
export interface DrillEffect { guest: number; profit: number; team: number }
export interface DrillChoice { label: string; next?: string; effect: DrillEffect; feedback: string; concept: string }
export interface DrillNode { text: string; choices: DrillChoice[] }
export interface Drill {
  id: string;
  title: string;
  venture: string;
  theme: 'SME & Cloud Kitchens' | 'Nepali Hospitality' | 'Operations & Crisis';
  start: string;
  nodes: Record<string, DrillNode>;
  readMore: { href: string; label: string };
}

export const DRILLS: Drill[] = [
  {
    id: 'cloud-kitchen',
    title: 'Launching a cloud kitchen in Kathmandu',
    venture: 'Thakali Box: a delivery-only kitchen in Baneshwor',
    theme: 'SME & Cloud Kitchens',
    start: 'a',
    nodes: {
      a: {
        text: 'You have NPR 12 lakh, a rented kitchen and a Thakali thali recipe your family is proud of. There is no dining room: every order is delivered. How do you get your first customers?',
        choices: [
          { label: 'List on the main food-delivery apps and accept their commission (often around a fifth of each order)', next: 'b1', effect: { guest: 10, profit: -5, team: 0 }, feedback: 'You reach thousands of app users from day one, but commission eats your margin. Price for it.', concept: 'Channels and cost structure (Business Model Canvas)' },
          { label: 'Take orders only by phone, Instagram and Viber, with your own two riders', next: 'b2', effect: { guest: -5, profit: 5, team: 5 }, feedback: 'You keep the full margin and own the customer data, but growth is slow and depends on your marketing.', concept: 'Direct channels and customer relationships' },
          { label: 'Do both: apps for discovery, a direct-order discount for repeat customers', next: 'b1', effect: { guest: 10, profit: 5, team: 0 }, feedback: 'A common, sensible mix: apps bring new customers, direct orders keep the regulars profitable.', concept: 'Channel mix' },
        ],
      },
      b1: {
        text: 'Orders grow to 60 a day. App ratings mention cold food and a 70-minute wait at lunch. What do you change?',
        choices: [
          { label: 'Cut the menu from 22 items to 8 that travel well, and prepare components before the lunch peak', next: 'c1', effect: { guest: 15, profit: 10, team: 10 }, feedback: 'A focused menu is the core advantage of a cloud kitchen: faster, more consistent and less waste.', concept: 'Focus strategy and process design' },
          { label: 'Add more items to attract new customers', next: 'c1', effect: { guest: -10, profit: -10, team: -10 }, feedback: 'More items slow the kitchen further and raise waste. Ratings drop again.', concept: 'Operational complexity' },
          { label: 'Hire two more cooks without changing the process', next: 'c1', effect: { guest: 5, profit: -10, team: 5 }, feedback: 'Speed improves a little, but the real bottleneck (menu and preparation) remains and payroll rises.', concept: 'Bottlenecks' },
        ],
      },
      b2: {
        text: 'After a month you sell 15 orders a day, mostly to friends and office contacts. Cash is running down. What next?',
        choices: [
          { label: 'Sign lunch-box contracts with three offices nearby, delivered daily at a fixed time', next: 'c2', effect: { guest: 10, profit: 15, team: 5 }, feedback: 'Predictable B2B volume lets you plan purchasing and staff. A smart pivot for a small kitchen.', concept: 'Pivot and target segment' },
          { label: 'Spend NPR 3 lakh on social-media ads', next: 'c2', effect: { guest: 5, profit: -10, team: 0 }, feedback: 'Some new customers try you, but without a reason to reorder, many do not come back.', concept: 'Customer acquisition cost' },
          { label: 'Join one delivery app after all', next: 'c1', effect: { guest: 10, profit: 0, team: 0 }, feedback: 'Reasonable: you add discovery while keeping your direct customers.', concept: 'Channel mix' },
        ],
      },
      c1: {
        text: 'The food-safety office reminds you that a delivery-only kitchen still needs proper registration, a food licence and hygiene records. You are not fully compliant yet.',
        choices: [
          { label: 'Complete registration, the food licence and a daily hygiene checklist now, before growing further', effect: { guest: 5, profit: -5, team: 5 }, feedback: 'Compliance costs a little now, but it protects you from fines or closure, and it is needed for bank loans and partners.', concept: 'Business registration and licences (6.8)' },
          { label: 'Ignore it until an inspector visits', effect: { guest: -5, profit: -15, team: -5 }, feedback: 'A complaint triggers an inspection; a temporary closure costs far more than compliance would have.', concept: 'Legal risk' },
        ],
      },
      c2: {
        text: 'One office client asks for 120 boxes a day, double your capacity, if you cut the price by 15%.',
        choices: [
          { label: 'Accept 80 boxes at a 5% discount, and grow to 120 only after you can deliver reliably', effect: { guest: 10, profit: 10, team: 5 }, feedback: 'Negotiating a staged deal protects quality and margin. Over-promising is the faster way to lose a client.', concept: 'Capacity planning and negotiation' },
          { label: 'Accept everything: big clients are rare', effect: { guest: -10, profit: -5, team: -15 }, feedback: 'Late, rushed boxes damage the relationship and exhaust the team.', concept: 'Overtrading' },
          { label: 'Decline: you are happy at your current size', effect: { guest: 0, profit: 0, team: 5 }, feedback: 'A safe choice that keeps quality, but you miss a chance to grow carefully.', concept: 'Growth choices' },
        ],
      },
    },
    readMore: { href: '/chapter-7/business-model-canvas/', label: '7.6 Business Model Canvas' },
  },
  {
    id: 'homestay',
    title: 'Pricing a community homestay',
    venture: 'A community homestay programme in a Gurung hill village (Kaski)',
    theme: 'Nepali Hospitality',
    start: 'a',
    nodes: {
      a: {
        text: 'Twelve households run homestays together under a community committee. A Kathmandu tour operator offers a year-round contract at NPR 1,800 per guest-night, below your current NPR 2,500 rate, for guaranteed groups.',
        choices: [
          { label: 'Accept for low-season months only, keeping peak-season rooms at your own rate', next: 'b1', effect: { guest: 5, profit: 10, team: 10 }, feedback: 'An allotment for the low season fills empty rooms without giving away peak revenue.', concept: 'Seasonal pricing and allotment contracts' },
          { label: 'Accept for the whole year', next: 'b2', effect: { guest: 5, profit: -5, team: -5 }, feedback: 'Guaranteed volume, but you lose income in peak months when rooms would sell for more.', concept: 'Opportunity cost' },
          { label: 'Reject it and rely on walk-in and online guests', next: 'b1', effect: { guest: 0, profit: -5, team: 0 }, feedback: 'You keep full prices, but low-season occupancy stays weak.', concept: 'Demand risk' },
        ],
      },
      b1: {
        text: 'Two households want to leave the committee and list privately on booking sites at a lower price.',
        choices: [
          { label: 'Agree a shared minimum rate and quality standard, and help every household get its own online listing under the community brand', next: 'c1', effect: { guest: 10, profit: 5, team: 15 }, feedback: 'Shared standards keep the community brand strong while giving households the online reach they want.', concept: 'Social enterprise and collective action' },
          { label: 'Expel them from the programme', next: 'c1', effect: { guest: -5, profit: -5, team: -15 }, feedback: 'Conflict splits the village and guests notice the tension.', concept: 'Stakeholder management' },
        ],
      },
      b2: {
        text: 'In October the operator\u2019s groups fill every room. Trekkers who would pay NPR 3,000 are turned away, and households complain about income.',
        choices: [
          { label: 'Renegotiate: a higher rate for peak months, or a release clause for unsold rooms', next: 'c1', effect: { guest: 0, profit: 10, team: 10 }, feedback: 'Contracts can be renegotiated with evidence. A release clause is standard in allotment contracts.', concept: 'Contract terms' },
          { label: 'Quietly overbook and move some groups to neighbours\u2019 houses', next: 'c1', effect: { guest: -15, profit: 5, team: -10 }, feedback: 'Breaking the contract damages trust with your largest customer.', concept: 'Ethics (1.3)' },
        ],
      },
      c1: {
        text: 'A guest review praises the food but says toilets and hot water were poor in some houses. What do you invest in first?',
        choices: [
          { label: 'A shared fund for clean toilets and solar water heaters in every house, paid from a small per-night levy', effect: { guest: 15, profit: 0, team: 10 }, feedback: 'Basic comfort is the most common complaint in homestays. A shared levy spreads the cost fairly.', concept: 'Green entrepreneurship (1.10)' },
          { label: 'A new sign and brochure', effect: { guest: 0, profit: -5, team: 0 }, feedback: 'Marketing cannot fix a product problem guests have already reported.', concept: 'Product before promotion' },
        ],
      },
    },
    readMore: { href: '/chapter-1/', label: 'Chapter 1: social and rural entrepreneurship' },
  },
  {
    id: 'cafe-expansion',
    title: 'Second outlet or catering?',
    venture: 'A specialty café on Lakeside, Pokhara',
    theme: 'SME & Cloud Kitchens',
    start: 'a',
    nodes: {
      a: {
        text: 'Your café makes a steady profit. You have NPR 25 lakh saved. A mall in Kathmandu offers you a space; a resort in Sarangkot asks you to run its coffee and breakfast service. Which do you explore?',
        choices: [
          { label: 'Test the resort contract first: low capital, uses your existing skills', next: 'b1', effect: { guest: 5, profit: 10, team: 5 }, feedback: 'A low-capital step lets you learn to run two sites before risking a lease.', concept: 'Affordable loss (effectuation)' },
          { label: 'Sign the mall lease: Kathmandu is the bigger market', next: 'b2', effect: { guest: 5, profit: -10, team: -5 }, feedback: 'A big market, but mall rent is high and you cannot be in two cities at once.', concept: 'Resource commitment' },
        ],
      },
      b1: {
        text: 'The resort service goes well, but your Lakeside café quality slips while you are away.',
        choices: [
          { label: 'Promote your best barista to café manager with a profit-share, and write down standard recipes and opening checklists', next: 'c1', effect: { guest: 10, profit: 5, team: 15 }, feedback: 'Systems and a trusted manager are what let a small business grow beyond the founder.', concept: 'Delegation and standard operating procedures' },
          { label: 'Work 16-hour days to cover both', next: 'c1', effect: { guest: 0, profit: 0, team: -10 }, feedback: 'Founder burnout is a real risk. This does not scale.', concept: 'Entrepreneurial stress' },
        ],
      },
      b2: {
        text: 'Three months in, the mall outlet covers only 60% of its costs. Footfall is lower than the mall promised.',
        choices: [
          { label: 'Negotiate lower rent tied to footfall data and add office-delivery orders', next: 'c1', effect: { guest: 5, profit: 10, team: 5 }, feedback: 'Using data to renegotiate and adding a second revenue stream can rescue a weak site.', concept: 'Revenue streams' },
          { label: 'Keep going and use Pokhara profits to cover the losses', next: 'c1', effect: { guest: 0, profit: -15, team: -5 }, feedback: 'Cross-subsidising a weak outlet can drain the healthy one. Set a deadline and an exit rule.', concept: 'Sunk cost' },
        ],
      },
      c1: {
        text: 'A franchise consultant offers to sell your brand to other cities for an upfront fee and a 5% royalty.',
        choices: [
          { label: 'Not yet: first register your trademark and document your systems, then franchise one trusted partner as a pilot', effect: { guest: 5, profit: 5, team: 5 }, feedback: 'Franchising needs a protected brand and proven, written systems. A pilot reduces the risk.', concept: 'Trademarks and franchising (6.8.8)' },
          { label: 'Sign with the consultant now', effect: { guest: -10, profit: 5, team: -5 }, feedback: 'Without written standards, franchisees run the brand their own way and reviews suffer.', concept: 'Brand control' },
        ],
      },
    },
    readMore: { href: '/chapter-6/business-registration-process-in-nepal/', label: '6.8 Registration and franchising' },
  },
  {
    id: 'ota-dependence',
    title: 'Too dependent on booking sites',
    venture: 'A 25-room hotel in Bhaktapur',
    theme: 'Operations & Crisis',
    start: 'a',
    nodes: {
      a: {
        text: 'Eighty per cent of your bookings come through two online travel agencies, and commission is your second-largest cost after salaries. The owner wants more direct bookings.',
        choices: [
          { label: 'Improve your own website with a simple booking engine and offer direct guests a small perk (breakfast or late checkout)', next: 'b1', effect: { guest: 10, profit: 10, team: 5 }, feedback: 'A perk rather than a lower price keeps rate parity with the OTAs and gives guests a reason to book direct.', concept: 'Direct channels and rate parity' },
          { label: 'Remove the hotel from one OTA immediately', next: 'b2', effect: { guest: -5, profit: -10, team: 0 }, feedback: 'Bookings fall at once; direct demand takes months to build.', concept: 'Channel risk' },
        ],
      },
      b1: {
        text: 'Direct bookings rise to 30%. Returning guests ask for a loyalty benefit.',
        choices: [
          { label: 'Collect guest emails with consent and send a simple seasonal offer to past guests', next: 'c1', effect: { guest: 10, profit: 10, team: 0 }, feedback: 'Your past guests are your cheapest marketing channel, as long as you respect their consent.', concept: 'Customer relationships' },
          { label: 'Give every returning guest 30% off', next: 'c1', effect: { guest: 10, profit: -10, team: 0 }, feedback: 'Guests are happy, but a deep blanket discount costs more than the OTA commission you saved.', concept: 'Pricing discipline' },
        ],
      },
      b2: {
        text: 'Occupancy drops from 72% to 55% in the first month.',
        choices: [
          { label: 'Relist on the OTA and build direct bookings gradually instead', next: 'c1', effect: { guest: 5, profit: 10, team: 5 }, feedback: 'Admitting a mistake quickly limits the damage. Use OTAs for discovery while direct bookings grow.', concept: 'Learning from failure' },
          { label: 'Wait: guests will find the website eventually', next: 'c1', effect: { guest: -5, profit: -15, team: -5 }, feedback: 'Every empty room-night is revenue lost for good: hotel rooms cannot be stored.', concept: 'Perishability of hotel rooms' },
        ],
      },
      c1: {
        text: 'A guest writes a long negative review about street noise from a festival procession.',
        choices: [
          { label: 'Reply politely, explain the festival, and add festival dates and earplugs to your pre-arrival message', effect: { guest: 10, profit: 0, team: 5 }, feedback: 'You turn a local tradition into useful information, and future guests may enjoy the festival instead.', concept: 'Managing guest expectations' },
          { label: 'Reply that the guest should have researched the area', effect: { guest: -15, profit: -5, team: 0 }, feedback: 'Defensive replies put off future guests more than the review itself.', concept: 'Online reputation' },
        ],
      },
    },
    readMore: { href: '/tools/casedeck/', label: 'Hospitality CaseDeck' },
  },
];
