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
  // Hospitality formulas
  ...([
    ['Occupancy rate', 'Rooms sold ÷ rooms available × 100. Ten rooms, 7 sold = 70%.', '7.4'],
    ['ADR (Average Daily Rate)', 'Room revenue ÷ rooms sold. NPR 84,000 from 7 rooms = NPR 12,000.', '7.4'],
    ['RevPAR', 'Room revenue ÷ rooms available, or ADR × occupancy. NPR 12,000 × 70% = NPR 8,400.', '7.4'],
    ['GOP (Gross Operating Profit)', 'Total revenue − operating costs (variable and fixed), before interest, tax and depreciation.', '7.4'],
    ['Break-even occupancy', 'Fixed costs ÷ (rooms available × contribution per occupied room-night).', '7.4'],
    ['Simple payback period', 'Initial investment ÷ annual cash profit. NPR 3 crore ÷ NPR 60 lakh = 5 years.', '7.4'],
    ['Food cost %', 'Cost of food used ÷ food revenue × 100; restaurants commonly target about 30–35%.', '7.4'],
    ['Contribution margin', 'Selling price − variable cost per unit; what each sale contributes to fixed costs and profit.', '7.4'],
  ] as const).map(([front, back, ref]) => ({ front, back, deck: 'Hospitality formulas', ref: `See ${ref}` })),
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
