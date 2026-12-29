import type { Card } from '../islands/Flashcards';

/** Hand-written decks; the chapter glossary decks are built from the textbook glossary. */
export const extraDecks: Card[] = [
  // Registration in Nepal (Section 6.8.3)
  ...([
    ['Step 1: Name reservation', 'Apply online to the Office of the Company Registrar (OCR) for approval of the company name; it must not be identical or similar to an existing name.'],
    ['Step 2: Documents', 'Prepare the Memorandum of Association (name, objectives, capital) and the Articles of Association (internal rules), with promoters’ documents.'],
    ['Step 3: Online application', 'Upload documents on the OCR portal and pay the registration fee, which depends on authorised capital.'],
    ['Step 4: Certificate of incorporation', 'OCR examines the documents and issues the certificate; the company becomes a separate legal entity.'],
    ['Step 5: PAN and VAT', 'Obtain a Permanent Account Number from the Inland Revenue Department and register for VAT where required (hotels and restaurants above the threshold).'],
    ['Step 6: Local and industry registration', 'Register with the municipality or rural municipality ward office (local taxes); tourism industries also deal with the Department of Industry or Department of Tourism.'],
    ['Step 7: Sector licences', 'Hospitality businesses need further licences, e.g. a Department of Tourism licence for tourist-standard hotels, food licence, and conservation-area or park approvals.'],
  ] as const).map(([front, back]) => ({ front, back, deck: 'Registration in Nepal', ref: 'Section 6.8' })),
  // Front Office KPIs (rooms division)
  ...([
    ['Occupancy rate', 'Rooms sold ÷ rooms available × 100. Ten rooms, 7 sold = 70%.', '7.4'],
    ['ADR (Average Daily Rate)', 'Room revenue ÷ rooms sold. NPR 84,000 from 7 rooms = NPR 12,000.', '7.4'],
    ['RevPAR (Revenue per Available Room)', 'Room revenue ÷ rooms available, or ADR × occupancy. NPR 12,000 × 70% = NPR 8,400.', '7.4'],
    ['TRevPAR', 'Total revenue (rooms, F&B, spa, other) ÷ rooms available. Shows how well the whole hotel earns from each room, not only room sales.', ''],
    ['GOP (Gross Operating Profit)', 'Total revenue − operating costs (variable and fixed), before interest, tax and depreciation.', '7.4'],
    ['GOPPAR', 'Gross operating profit ÷ rooms available. Unlike RevPAR it reflects costs, so it shows profitability per room.', ''],
    ['ALOS (Average Length of Stay)', 'Total room-nights ÷ number of bookings (or guests). 300 room-nights from 120 bookings = 2.5 nights.', ''],
    ['Double occupancy %', '(Guests − rooms occupied) ÷ rooms occupied × 100. Shows how many rooms hold more than one guest.', ''],
    ['No-show rate', 'No-show bookings ÷ total confirmed bookings × 100. Used to set a safe overbooking limit.', ''],
    ['Overbooking', 'Accepting more reservations than rooms available, based on expected no-shows and cancellations. If it fails, the guest must be "walked" to a comparable hotel at your cost.', ''],
    ['Yield (revenue) management', 'Selling the right room to the right guest at the right price and time: rates change with demand, season, lead time and length of stay.', ''],
    ['Rate parity', 'Keeping the same public room rate across your own website and OTAs; direct-booking perks (breakfast, late checkout) are used instead of lower prices.', ''],
  ] as const).map(([front, back, ref]) => ({ front, back, deck: 'Front Office KPIs', ref: ref ? `See ${ref}` : undefined })),
  // F&B ratios
  ...([
    ['Food cost %', 'Cost of food used ÷ food revenue × 100; restaurants commonly target about 30–35%.', '7.4'],
    ['Cost of food used', 'Opening stock + purchases − closing stock (minus staff meals and transfers).', ''],
    ['Beverage cost %', 'Cost of beverages used ÷ beverage revenue × 100. Usually lower than food cost; spirits by the glass have the lowest cost %.', ''],
    ['Labour cost %', 'Total payroll (wages, allowances, benefits) ÷ total revenue × 100.', ''],
    ['Prime cost', 'Cost of goods sold (food and beverage) + total labour cost. Often kept near 60–65% of sales in restaurants.', ''],
    ['Average check (spend per cover)', 'F&B revenue ÷ number of covers (guests served). NPR 90,000 from 120 covers = NPR 750.', ''],
    ['Table turnover', 'Number of parties served ÷ number of tables, for a meal period. Higher turnover means more covers from the same space.', ''],
    ['RevPASH', 'Revenue per available seat hour: revenue ÷ (seats × opening hours). The restaurant version of RevPAR.', ''],
    ['Standard recipe', 'A written recipe with exact ingredients, quantities, method, portion size and plate cost. The basis of cost control and consistent quality.', ''],
    ['Yield %', 'Usable weight after trimming and cooking ÷ purchased weight × 100. A chicken that yields 70% makes each usable kilo cost more than the purchase price.', ''],
    ['Menu engineering', 'Classifies dishes by popularity and contribution margin: Stars (high, high), Plowhorses (popular, low margin), Puzzles (high margin, unpopular), Dogs (low, low).', ''],
    ['Contribution margin (per dish)', 'Selling price − food cost of the dish: what each plate contributes to fixed costs and profit.', '7.4'],
  ] as const).map(([front, back, ref]) => ({ front, back, deck: 'F&B ratios', ref: ref ? `See ${ref}` : undefined })),
  // Hospitality entrepreneurship concepts
  ...([
    ['Break-even occupancy', 'Fixed costs ÷ (rooms available × contribution per occupied room-night).', '7.4'],
    ['Simple payback period', 'Initial investment ÷ annual cash profit. NPR 3 crore ÷ NPR 60 lakh = 5 years.', '7.4'],
    ['Cloud kitchen', 'A delivery-only kitchen with no dining room, selling through delivery apps and direct orders. Low set-up cost; depends on a focused menu and delivery margins.', ''],
    ['Homestay', 'Accommodation in a local family’s home, often run collectively by a community; guests pay for authentic culture and food. Registered with local or provincial authorities in Nepal.', '1.9'],
    ['Franchise', 'The franchisor licenses its brand, systems and support to a franchisee for fees and royalties. In Nepal it is governed by contract, trademark and (for foreign brands) technology-transfer rules.', '6.8'],
    ['Management contract', 'A hotel owner keeps the property but pays an operator (often an international brand) a fee to run it under the operator’s standards.', '5.6'],
    ['Allotment contract', 'A hotel commits a block of rooms to a tour operator at an agreed rate, with a release date after which unsold rooms return to the hotel.', ''],
    ['OTA (Online Travel Agency)', 'A booking platform that sells rooms for a commission. Brings reach, but heavy dependence raises distribution costs.', ''],
    ['Seasonality', 'Predictable swings in demand through the year (peak trekking seasons, monsoon, festivals). Managed with pricing, packages, domestic markets and cash reserves.', ''],
    ['Service recovery paradox', 'A guest whose problem is solved quickly and generously can end up more loyal than one who never had a problem.', ''],
    ['Moments of truth', 'Each contact where a guest forms an impression (booking, check-in, first meal, checkout). Hospitality businesses design and train for each one.', ''],
    ['Perishability', 'An unsold room-night or seat cannot be stored and sold later; revenue from it is lost for good. The reason for yield management.', ''],
  ] as const).map(([front, back, ref]) => ({ front, back, deck: 'Hospitality entrepreneurship', ref: ref ? `See ${ref}` : undefined })),
  // Theories and models
  ...([
    ['Hisrich’s entrepreneurial process', 'Four phases: identify and evaluate the opportunity; develop the business plan; determine the resources required; manage the enterprise.', '1.2'],
    ['Timmons model', 'Opportunity, resources and team kept in balance by the lead entrepreneur amid uncertainty.', '1.2'],
    ['Effectuation (Sarasvathy)', 'Start from means (who I am, what I know, whom I know), use affordable loss, build partnerships, leverage surprises.', '1.2'],
    ['Schumpeter’s entrepreneur', 'An innovator who carries out new combinations; creative destruction.', '1.1'],
    ['Danhof’s four types', 'Innovative, imitative (adoptive), Fabian (very cautious), and drone (refuses to change).', '1.1'],
    ['Drucker’s seven sources', 'Unexpected; incongruity; process need; industry and market change; demographics; changes in perception; new knowledge.', '4.3'],
    ['Porter’s generic strategies', 'Cost leadership, differentiation, focus (cost focus or differentiation focus).', '3.5'],
    ['VRIN resources', 'Valuable, Rare, Inimitable, Non-substitutable: the basis of sustainable advantage from a resource bundle.', '3.2'],
    ['Three stages of entrepreneurial strategy', 'Generation of new entry opportunity → entry strategy for exploitation → risk reduction strategy.', '3.1'],
    ['Stevenson’s managerial vs entrepreneurial', 'Strategic orientation, commitment to opportunity, commitment of resources, control of resources, management structure, reward philosophy.', '2.4'],
    ['Business Model Canvas', 'Nine blocks: segments, value proposition, channels, relationships, revenue streams, key resources, key activities, key partners, cost structure.', '7.6'],
  ] as const).map(([front, back, ref]) => ({ front, back, deck: 'Theories and models', ref: `See ${ref}` })),
];
