/**
 * Hospitality CaseDeck: two-minute case-decision drills.
 *
 * Each case is a short operating crisis at a Nepali hotel, restaurant or lodge, with three
 * decisions. Every option is scored 2 (best practice), 1 (defensible but weaker) or 0 (poor),
 * and carries the reason, so feedback teaches as well as grades. Businesses and people are
 * illustrative; places, authorities and practices are real.
 */
export interface DeckOption { t: string; score: 0 | 1 | 2; why: string }
export interface DeckQuestion { q: string; options: DeckOption[] }
export interface DeckCase {
  id: string;
  title: string;
  tag: 'Front Office' | 'F&B' | 'Compliance' | 'Guest Relations' | 'Revenue' | 'People';
  setting: string;
  brief: string;
  facts: string[];
  questions: DeckQuestion[];
  concept: string;
  /** Textbook or tool page for follow-up reading (site-relative). */
  readMore: { href: string; label: string };
}

export const DECK_CASES: DeckCase[] = [
  {
    id: 'overbooking-thamel',
    title: 'Overbooked on a Friday night',
    tag: 'Front Office',
    setting: '40-room boutique hotel, Thamel, Kathmandu',
    brief: 'It is 9 pm in October peak season. Two OTA bookings arrived after the last room was sold, and a couple with a confirmed, prepaid reservation is at the desk. You have no room for them.',
    facts: ['Occupancy tonight: 100% plus 2 rooms oversold', 'The couple booked direct and are on their honeymoon', 'A similar hotel 400 m away has rooms at NPR 9,500'],
    questions: [
      {
        q: 'What do you do first with the couple at the desk?',
        options: [
          { t: 'Apologise, take responsibility, and explain that you have already arranged a comparable room nearby at your cost', score: 2, why: 'This is "walking" a guest correctly: own the problem, arrange an equal or better room, and pay for it before the guest has to ask.' },
          { t: 'Tell them the OTA made a mistake and ask them to wait in the lobby while you sort it out', score: 0, why: 'Blaming a third party and making a tired guest wait turns an operating error into a service failure and a one-star review.' },
          { t: 'Offer a 20% discount if they accept a smaller room in your annexe that is being repainted', score: 1, why: 'Keeping them on property helps, but a sub-standard room plus a discount still breaks the promise they paid for.' },
        ],
      },
      {
        q: 'Which guest should normally be walked when you must move someone?',
        options: [
          { t: 'A one-night guest on a discounted OTA rate, not a direct, long-stay or repeat guest', score: 2, why: 'Standard practice protects direct, loyal and long-stay guests, who are worth most over time, and walks the guest least affected by a move.' },
          { t: 'Whoever arrives last, regardless of who they are', score: 1, why: 'Simple and fair-sounding, but it can walk your most valuable guest. A clear walk policy is better.' },
          { t: 'The honeymoon couple, because they are already at the desk', score: 0, why: 'They are direct, prepaid and celebrating: the guests you should protect most.' },
        ],
      },
      {
        q: 'What change prevents this happening again?',
        options: [
          { t: 'Set an overbooking limit from no-show history and sync OTA inventory through a channel manager', score: 2, why: 'Controlled overbooking based on data is normal revenue management; uncontrolled overbooking comes from inventory not being synchronised.' },
          { t: 'Stop accepting OTA bookings altogether', score: 0, why: 'OTAs bring a large share of international demand to Thamel. Fix the process, not the channel.' },
          { t: 'Never overbook, even if 8% of guests are no-shows in peak season', score: 1, why: 'Safe, but you lose room revenue every night. The answer is a limit based on your no-show rate.' },
        ],
      },
    ],
    concept: 'Overbooking, walk policy and inventory control',
    readMore: { href: '/tools/feasibility-calculator/', label: 'Feasibility calculator (occupancy and RevPAR)' },
  },
  {
    id: 'food-cost-pokhara',
    title: 'Food cost jumps from 31% to 42%',
    tag: 'F&B',
    setting: 'Lakeside restaurant, Pokhara',
    brief: 'Your monthly report shows food cost at 42% of food sales, up from 31%. Tomato, onion and chicken prices at the wholesale market have risen sharply after heavy rain. The owner wants it fixed this month.',
    facts: ['Target food cost: 30–33%', 'Best-selling item: chicken momo (35% of covers)', 'No standard recipe cards in the kitchen'],
    questions: [
      {
        q: 'What should you check before changing any prices?',
        options: [
          { t: 'Whether the rise is all market prices, or also waste, over-portioning and theft, by comparing actual usage with sales', score: 2, why: 'A food cost spike is rarely only prices. Compare what should have been used (sales × recipe) with what was used.' },
          { t: 'Nothing: the cause is obviously the vegetable prices', score: 0, why: 'Assuming the cause hides kitchen problems that will remain when prices fall.' },
          { t: 'Ask the chef what went wrong', score: 1, why: 'The chef is a useful source, but you need numbers: recipe costs, stock counts and waste logs.' },
        ],
      },
      {
        q: 'The kitchen has no standard recipes. What is the most useful quick fix?',
        options: [
          { t: 'Write standard recipe cards with portion weights for the top 10 sellers, and cost each one at current prices', score: 2, why: 'Standard recipes control portions and show the true cost per plate, so you know which items lose money.' },
          { t: 'Tell cooks to use less of everything', score: 0, why: 'Vague cuts make quality inconsistent and guests notice smaller plates.' },
          { t: 'Switch to the cheapest supplier for every ingredient', score: 1, why: 'Price matters, but quality and reliability matter too. Negotiate with two or three suppliers rather than chasing the cheapest.' },
        ],
      },
      {
        q: 'How should you handle the menu?',
        options: [
          { t: 'Use menu engineering: keep high-margin popular items prominent, re-price or re-recipe low-margin bestsellers, and add a seasonal special', score: 2, why: 'Menu engineering balances popularity and contribution margin instead of raising every price at once.' },
          { t: 'Raise every price by 25% immediately', score: 0, why: 'Blanket increases drive away price-sensitive local guests and ignore which items actually lost margin.' },
          { t: 'Remove chicken momo from the menu until prices fall', score: 1, why: 'It stops the loss but removes your bestseller. A small re-pricing or portion change usually works better.' },
        ],
      },
    ],
    concept: 'Food cost %, standard recipes and menu engineering',
    readMore: { href: '/tools/flashcards/', label: 'F&B ratio flashcards' },
  },
  {
    id: 'hygiene-inspection',
    title: 'Surprise hygiene inspection',
    tag: 'Compliance',
    setting: 'Busy restaurant and bar, Durbarmarg, Kathmandu',
    brief: 'Food inspectors arrive during lunch service for a market-monitoring visit. In the walk-in fridge they find raw chicken stored above ready-to-eat salads and two unlabelled containers.',
    facts: ['Inspection by government food-safety and market-monitoring officials', 'Fine and possible temporary closure for serious breaches', 'Lunch service is half full'],
    questions: [
      {
        q: 'How do you respond while the inspectors are on site?',
        options: [
          { t: 'Co-operate fully, accompany them, correct what can be corrected at once, and note every finding', score: 2, why: 'Co-operation and immediate correction show good faith and help you understand exactly what must change.' },
          { t: 'Argue that the fridge was being reorganised and ask them to come back later', score: 0, why: 'Obstructing an inspection makes penalties more likely and damages the relationship with the authority.' },
          { t: 'Let the chef handle it while you keep serving guests', score: 1, why: 'Service matters, but the manager is accountable for compliance and should be present.' },
        ],
      },
      {
        q: 'What is wrong with raw chicken above salads?',
        options: [
          { t: 'Juices from raw meat can drip onto ready-to-eat food and cause cross-contamination', score: 2, why: 'Store ready-to-eat and cooked food at the top, and raw meat and poultry at the bottom.' },
          { t: 'Nothing, as long as the fridge is cold enough', score: 0, why: 'Temperature does not stop drips. Cross-contamination is a separate hazard.' },
          { t: 'It wastes fridge space', score: 0, why: 'The issue is food safety, not space.' },
        ],
      },
      {
        q: 'What system change do you make after the visit?',
        options: [
          { t: 'Introduce a simple HACCP-style plan: storage order, labels with dates, temperature logs and a daily checklist signed by the shift leader', score: 2, why: 'A written system with records turns hygiene from a one-off clean-up into daily routine, and gives evidence at the next inspection.' },
          { t: 'Do a deep clean before the next visit', score: 1, why: 'Cleaning helps, but without labels, logs and checklists the same problems return.' },
          { t: 'Fire the kitchen staff on duty', score: 0, why: 'The failure is a missing system and training, not only individuals.' },
        ],
      },
    ],
    concept: 'Food safety, cross-contamination and HACCP-style controls',
    readMore: { href: '/chapter-6/business-registration-process-in-nepal/', label: '6.8 Licences and permits for hospitality' },
  },
  {
    id: 'angry-guest-nagarkot',
    title: 'Angry guest at checkout',
    tag: 'Guest Relations',
    setting: 'Hill resort, Nagarkot',
    brief: 'A guest at checkout is shouting in the lobby: no hot water last night, the promised sunrise-view room faced the car park, and they have been charged for a minibar they did not use.',
    facts: ['Guest booked the "Himalayan View" category', 'The boiler failed for 3 hours overnight', 'Other guests are watching'],
    questions: [
      {
        q: 'What do you do in the first minute?',
        options: [
          { t: 'Move the guest somewhere quieter, listen without interrupting, and acknowledge the problems', score: 2, why: 'Listening and empathy come first (LEARN or HEARD models). A quieter place protects the guest and other guests.' },
          { t: 'Explain that the boiler problem was beyond your control', score: 0, why: 'Explaining before listening sounds like an excuse and raises the temperature.' },
          { t: 'Remove the minibar charge at once and say goodbye', score: 1, why: 'Fixing the bill is right, but it ignores the bigger failures: the room category and the hot water.' },
        ],
      },
      {
        q: 'Which recovery offer fits this case?',
        options: [
          { t: 'Remove the minibar charge, refund the difference for the wrong room category, and offer a complimentary future night in a view room', score: 2, why: 'Recovery should match each failure: correct the bill, give back what was promised but not delivered, and invite them back.' },
          { t: 'A free drink voucher for the bar', score: 0, why: 'A token gesture after three failures feels dismissive.' },
          { t: 'A 10% discount on the whole stay', score: 1, why: 'Better than nothing, but not tied to what went wrong.' },
        ],
      },
      {
        q: 'What should happen after the guest leaves?',
        options: [
          { t: 'Log the complaint, fix the room-allocation and boiler problems, and send a personal follow-up message', score: 2, why: 'Handled well, recovery can leave the guest more loyal than before (the service recovery paradox), but only if the root causes are fixed.' },
          { t: 'Nothing: the guest has gone', score: 0, why: 'The same failures will hit the next guest and the next review.' },
          { t: 'Reply to their online review if they post one', score: 1, why: 'Replying publicly is good practice, but prevention and personal follow-up come first.' },
        ],
      },
    ],
    concept: 'Service recovery and complaint handling',
    readMore: { href: '/tools/scenario-drills/', label: 'Scenario drills' },
  },
  {
    id: 'monsoon-cancellations',
    title: 'Monsoon cancellations at a trekking lodge',
    tag: 'Revenue',
    setting: 'Family-run lodge, Annapurna region',
    brief: 'Flights to Pokhara are delayed and a landslide has closed the road for a week. Seven of ten July bookings cancel, and your fixed costs keep running.',
    facts: ['Fixed costs: NPR 3.2 lakh a month', 'Cancellation policy: free cancellation up to 24 hours before arrival', 'Domestic tourism peaks during school holidays'],
    questions: [
      {
        q: 'What is the best immediate step with the cancelling guests?',
        options: [
          { t: 'Offer free date changes to the autumn season, with a small upgrade, before processing refunds', score: 2, why: 'Moving bookings keeps revenue in the business and gives guests a reason to come back.' },
          { t: 'Refuse refunds despite the stated policy', score: 0, why: 'Breaking your own policy invites disputes, chargebacks and damaging reviews.' },
          { t: 'Refund everyone immediately', score: 1, why: 'Honest and simple, but you lose revenue you might have kept with a date change.' },
        ],
      },
      {
        q: 'How do you fill rooms for the rest of the monsoon?',
        options: [
          { t: 'Target domestic guests from Pokhara and Kathmandu with a monsoon package priced for families', score: 2, why: 'Domestic demand is less affected by international flights and peaks in school holidays.' },
          { t: 'Cut the room rate by 60% on every OTA', score: 1, why: 'Cutting price can fill rooms, but deep cuts damage your rate positioning for the next season.' },
          { t: 'Close until September and let staff go', score: 0, why: 'Closing may be necessary in the end, but losing trained staff makes the autumn season harder.' },
        ],
      },
      {
        q: 'Which change reduces next year\u2019s monsoon risk most?',
        options: [
          { t: 'Build a cash reserve, look at business-interruption insurance, and plan seasonal pricing and packages in advance', score: 2, why: 'Seasonality is predictable. Planning cash, cover and offers ahead turns a crisis into a managed low season.' },
          { t: 'Hope next year is better', score: 0, why: 'Hope is not a risk-reduction strategy.' },
          { t: 'Make all bookings non-refundable', score: 1, why: 'It protects cash but scares away guests booking in an uncertain season.' },
        ],
      },
    ],
    concept: 'Seasonality, cancellation policy and risk reduction',
    readMore: { href: '/tools/pitch-simulator/', label: 'Decision simulator (landslide scenario)' },
  },
  {
    id: 'dashain-staffing',
    title: 'Half the kitchen goes home for Dashain',
    tag: 'People',
    setting: 'City hotel with banquet hall, Lalitpur',
    brief: 'Six of twelve kitchen staff have asked for leave for Dashain, the same week you have two large wedding banquets booked.',
    facts: ['Banquet revenue that week: NPR 18 lakh', 'Staff travel home to districts far from the valley', 'Last year two staff did not return after the festival'],
    questions: [
      {
        q: 'How do you handle the leave requests?',
        options: [
          { t: 'Agree a fair rota early: split leave between Dashain and Tihar, with festival allowance for those who work', score: 2, why: 'Festivals matter to staff. Planning early and rewarding those who work protects both morale and service.' },
          { t: 'Cancel all leave during banquet weeks', score: 0, why: 'Refusing festival leave damages morale and makes staff more likely to quit.' },
          { t: 'Approve all leave and hope the remaining staff cope', score: 1, why: 'Kind, but it puts the banquets and the remaining staff under heavy pressure.' },
        ],
      },
      {
        q: 'How do you cover the banquets?',
        options: [
          { t: 'Hire trained casual cooks through a hotel-school network, and simplify the banquet menu with the clients\u2019 agreement', score: 2, why: 'Casual staff from hospitality schools have basic training, and a simpler menu reduces risk.' },
          { t: 'Use untrained helpers from the neighbourhood', score: 0, why: 'Untrained staff in a banquet kitchen create food-safety and quality risks.' },
          { t: 'Ask the remaining staff to work double shifts all week', score: 1, why: 'Possible for a day or two, but a week of double shifts leads to mistakes and burnout.' },
        ],
      },
      {
        q: 'How do you make sure staff return after the festival?',
        options: [
          { t: 'Pay the festival bonus (Dashain allowance) on time and pay a return bonus to those back on the agreed date', score: 2, why: 'A timely legal festival allowance plus a return incentive addresses the root cause of post-festival turnover.' },
          { t: 'Keep their final salary until they come back', score: 0, why: 'Withholding wages is unfair and may break labour law.' },
          { t: 'Call them during the festival to remind them to return', score: 1, why: 'A reminder helps a little, but incentives work better.' },
        ],
      },
    ],
    concept: 'Workforce planning, festival rotas and retention',
    readMore: { href: '/chapter-2/', label: 'Chapter 2: Entrepreneurial Intentions' },
  },
];
