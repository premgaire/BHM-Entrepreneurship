/**
 * Static, server-rendered guides shown under each interactive tool (rendered by ToolGuide.astro).
 * Every guide has: who it is for, how to use it, a worked Nepali hospitality example,
 * common mistakes and a short FAQ (also emitted as FAQPage structured data).
 * Links use [text](/site-path/) and are passed through url() for the base path.
 */
export interface ToolGuideContent {
  title: string;
  intro: string;
  who: string[];
  steps: string[];
  example: { h: string; p: string[] };
  mistakes: string[];
  faqs: { q: string; a: string }[];
}

export const GUIDES_REVIEWED = '2026-12-29';

export const TOOL_GUIDES = {
  casedeck: {
    title: 'How to use the Hospitality CaseDeck',
    intro:
      'The Hospitality CaseDeck turns the operating problems of hotels and restaurants into two-minute decision drills. Each case gives you a short brief, three key facts and three decisions. After every choice you see whether it was best practice, defensible or poor, and why. The aim is not to memorise answers but to build the judgement a duty manager, F&B manager or owner-entrepreneur needs when there is no time to look things up.',
    who: [
      'Pokhara University BHM students preparing for MGT 312 case questions, internships and viva examinations, where examiners ask "what would you do if…".',
      'Hospitality trainees and new supervisors who want to rehearse front office, F&B, compliance and guest-relations decisions before facing them on shift.',
      'Teachers who want a ten-minute class starter: project one case, let groups vote on each decision, then reveal the feedback and discuss.',
    ],
    steps: [
      'Choose a case card. The tag (Front Office, F&B, Compliance, Guest Relations, Revenue or People) tells you which department it tests.',
      'Read the brief and the three facts. The facts matter: they are the clues that separate the best answer from a merely reasonable one.',
      'Pick one option for each decision. The options are shuffled every time, so you cannot rely on position.',
      'Read the feedback before moving on. If your choice was not the best, the stronger answer and its reason are shown.',
      'Finish within two minutes if you can. The timer is a guide, not a penalty: real managers decide under pressure, so practise that.',
      'Replay cases where you scored below full marks. Your best score per case is saved in your own browser only.',
    ],
    example: {
      h: 'Worked example: overbooking in Thamel',
      p: [
        'A 40-room boutique hotel in Thamel is full on a Friday in October, Kathmandu\u2019s peak season. Two late OTA bookings have oversold the house, and a honeymoon couple with a prepaid direct booking arrives at 9 pm. The first decision asks what you do with them. The best answer is to apologise, take responsibility and tell them you have already arranged a comparable room nearby at your cost. This is called "walking" a guest, and it works only when the hotel owns the problem and pays for the alternative room, transport and a call to check they arrived safely.',
        'The second decision asks which guest should normally be walked. Standard practice protects direct, repeat and long-stay guests and moves a one-night guest on a discounted rate. Here the couple is direct, prepaid and celebrating: the last guests you should move. The third decision asks how to prevent a repeat. The best-practice answer is a controlled overbooking limit based on your own no-show history, with OTA inventory synchronised through a channel manager. Banning OTAs scores zero, because in Thamel they bring a large share of international demand. Scoring 6/6 on this case means you understand both service recovery and revenue control, two ideas that also appear in the [Front Office KPI flashcards](/tools/flashcards/).',
      ],
    },
    mistakes: [
      'Explaining or blaming before listening. In guest-relations cases, the best first step is almost always to acknowledge the problem and take ownership.',
      'Choosing the cheapest short-term option. A choice that saves a little money today but costs reviews, staff or a licence tomorrow is rarely best practice.',
      'Ignoring the facts line. The facts often reveal who the guest is, what the target ratio is or what the law requires.',
      'Fixing the symptom only. The third decision in each case usually asks for a system change (a checklist, a policy, a recipe card), not a one-off fix.',
    ],
    faqs: [
      { q: 'Is the CaseDeck based on real businesses?', a: 'The hotels and restaurants are illustrative, but the places, authorities and practices are real. The situations (overbooking, food-cost spikes, hygiene inspections, festival staffing) happen in Nepali hospitality every season.' },
      { q: 'How is my score calculated?', a: 'Each decision scores 2 for best practice, 1 for a defensible but weaker choice and 0 for a poor one. A three-decision case is out of 6. Your best score is kept in your browser\u2019s local storage and never sent anywhere.' },
      { q: 'What happens when the two-minute timer runs out?', a: 'Nothing is locked. The timer simply shows that time is up so you can judge your speed. Finish the case and compare your time on the next attempt.' },
      { q: 'How does this help in the MGT 312 exam?', a: 'Case questions in PU papers ask you to analyse a situation and recommend action with reasons. The feedback in each case models that structure: decision, reason and concept. Pair it with the [past papers](/past-papers/) for practice.' },
      { q: 'Where can I practise longer, branching situations?', a: 'Try the [Scenario Drills](/tools/scenario-drills/), where each choice changes what happens next, or the [decision simulator](/tools/pitch-simulator/) for investor and crisis scenarios.' },
    ],
  },
  drills: {
    title: 'How to use the Scenario Drills',
    intro:
      'Scenario Drills are short branching stories about running and growing a hospitality business in Nepal. Unlike a quiz, there is not always one right answer: every choice moves three meters (guest satisfaction, profit and team morale) and changes the next decision you face. That is how management works. A choice that pleases guests can hurt cash, and a choice that saves money can exhaust the team. The drills train you to see those trade-offs quickly.',
    who: [
      'BHM students who want to connect textbook concepts (channels, pricing, registration, franchising, social enterprise) to decisions a real owner makes.',
      'Students planning their own hospitality venture, such as a cloud kitchen, café or homestay, who want to test their instincts before risking money.',
      'Teachers running a class debate: split the class into two groups, let each choose a different branch, then compare the debriefs.',
    ],
    steps: [
      'Pick a drill. The theme label (SME & Cloud Kitchens, Nepali Hospitality, Operations & Crisis) matches the groups in the Cases menu.',
      'Read the situation and choose. All three meters start at 50.',
      'Read the consequence box. It shows how each meter moved and names the concept behind the result.',
      'Notice that your first choice changes the second situation. Replay the drill and take the other branch to see a different story.',
      'Read the manager\u2019s debrief at the end. It gives an overall score and names your weakest area.',
      'Follow the reading link at the end to the textbook section or tool that explains the concepts on your path.',
    ],
    example: {
      h: 'Worked example: a cloud kitchen in Baneshwor',
      p: [
        'You have NPR 12 lakh and a delivery-only kitchen in Baneshwor, Kathmandu, selling a family Thakali thali. The first decision is the sales channel. Listing on food-delivery apps brings customers fast but costs a large commission on every order; taking orders only by phone and Instagram keeps the margin but grows slowly; doing both, with a small discount for direct reorders, is the balanced choice. That last option raises guest satisfaction and profit together, which is why it scores well.',
        'If you chose the apps, the next problem is cold food and 70-minute lunch waits. Cutting the menu from 22 items to 8 that travel well, with components prepared before the rush, lifts all three meters, because a focused menu is the main advantage of a cloud kitchen. If you chose direct orders only, the next problem is slow growth, and the strongest move is a pivot to daily lunch-box contracts with nearby offices. Either path ends with a real-world test: a reminder that a delivery-only kitchen still needs registration, a food licence and hygiene records. Completing them before you grow is the right call, as Section 6.8 on [business registration in Nepal](/chapter-6/business-registration-process-in-nepal/) explains.',
      ],
    },
    mistakes: [
      'Maximising one meter. Choices that push profit up while guests or team drop below 40 usually lead to a weak debrief.',
      'Saying yes to every growth offer. Several drills reward a staged deal over taking everything at once (overtrading).',
      'Treating compliance as optional. Registration, licences and hygiene records appear in more than one drill because they cause real closures.',
      'Playing each drill once. The learning comes from comparing branches, so replay and choose differently.',
    ],
    faqs: [
      { q: 'How are Scenario Drills different from the CaseDeck?', a: 'The [CaseDeck](/tools/casedeck/) scores each decision against best practice in a fixed sequence. Scenario Drills branch: your earlier choices change later situations, and the result is a balance of three meters rather than a right-or-wrong score.' },
      { q: 'What do the three meters mean?', a: 'Guests is guest satisfaction and reputation, Profit is the financial effect, and Team is staff morale and capacity. Each starts at 50 and ranges from 0 to 100.' },
      { q: 'Is my progress saved?', a: 'Your best overall score for each drill is saved in your browser\u2019s local storage. Nothing is sent to a server, and clearing browser data resets it.' },
      { q: 'Are the businesses real?', a: 'No. The cloud kitchen, homestay programme, café and hotel are illustrative, but the places, channels, contracts and rules they deal with are real features of Nepali hospitality.' },
    ],
  },
  flashcards: {
    title: 'How to study with the Hospitality Flashcards',
    intro:
      'The Hospitality Flashcards collect the terms, ratios and models that MGT 312 students most often need to define, calculate or apply. Decks cover chapter key terms from the textbook glossary, Front Office KPIs such as occupancy, ADR and RevPAR, F&B ratios such as food cost and prime cost, hospitality entrepreneurship concepts, the business registration steps in Nepal, and the main theories of entrepreneurship. Every card is short enough to recall in a few seconds, which is how active recall builds memory.',
    who: [
      'BHM students revising for PU internal and final examinations, especially the short-answer and numerical questions.',
      'Students on internship who want a quick refresher on rooms-division and F&B performance measures before a shift or interview.',
      'Anyone starting a hospitality business who needs the vocabulary of hotel and restaurant finance.',
    ],
    steps: [
      'Choose a deck from the list. Start with the deck for the chapter you are studying, or with Front Office KPIs before a numerical question.',
      'Read the front and say the answer aloud, or write it, before you flip. Recall first, then check.',
      'Tap the card or press Space to flip. Use the arrow keys or Prev/Next to move.',
      'Mark each card "I know this" or "Still learning". Tick "Hide cards I know" to focus on the cards you missed.',
      'Shuffle once you know the order, so you are not recalling by position.',
      'Come back the next day and the day after. Short, spaced sessions beat one long session.',
    ],
    example: {
      h: 'Worked example: a 20-room hotel in Pokhara',
      p: [
        'A 20-room lakeside hotel in Pokhara sells 15 rooms on a November night for total room revenue of NPR 1,20,000. Occupancy is 15 ÷ 20 = 75%. ADR is NPR 1,20,000 ÷ 15 = NPR 8,000. RevPAR is NPR 1,20,000 ÷ 20 = NPR 6,000, which you can check as ADR × occupancy: 8,000 × 0.75 = 6,000. If the restaurant adds NPR 60,000 of revenue that night, TRevPAR is NPR 1,80,000 ÷ 20 = NPR 9,000.',
        'Now the kitchen. The restaurant used food costing NPR 21,000 to earn NPR 60,000 of food sales, so food cost is 35%, at the top of the usual 30–35% range. If kitchen and service wages for the night are NPR 15,000, prime cost is 21,000 + 15,000 = NPR 36,000, or 60% of F&B sales. Each of these terms has its own card in the Front Office KPIs and F&B ratios decks. Revising them as cards, then applying them in the [feasibility calculator](/tools/feasibility-calculator/), is the quickest way to handle numerical questions in the exam.',
      ],
    },
    mistakes: [
      'Flipping before trying to recall. Reading the back without recalling first feels productive but builds little memory.',
      'Confusing ADR and RevPAR. ADR divides by rooms sold; RevPAR divides by rooms available, so it falls when occupancy falls.',
      'Marking a card known after one correct answer. Keep it in the deck until you get it right on two separate days.',
      'Memorising formulas without units. In the exam, write the formula, substitute the numbers and state the unit (NPR, %, nights).',
    ],
    faqs: [
      { q: 'How many flashcards are there?', a: 'Several hundred, in decks for each chapter\u2019s key terms plus Front Office KPIs, F&B ratios, hospitality entrepreneurship, registration in Nepal, and theories and models. The exact count is shown above the deck selector.' },
      { q: 'Does my progress sync between phone and laptop?', a: 'No. Cards you mark as known are stored in your browser\u2019s local storage on that device only. There are no accounts and nothing is sent to a server.' },
      { q: 'What is the difference between RevPAR and ADR?', a: 'ADR is room revenue divided by rooms sold, the average price paid. RevPAR is room revenue divided by rooms available, so it combines price and occupancy. A hotel can raise ADR but lower RevPAR if occupancy falls.' },
      { q: 'Can I use the flashcards offline?', a: 'Yes. Once you have opened this page, the site\u2019s offline support keeps it available without internet, and your marked cards stay on your device.' },
      { q: 'Where can I test myself after revising?', a: 'Take a [chapter quiz](/quizzes/) in exam mode, or try the two-minute [Hospitality CaseDeck](/tools/casedeck/) to apply the terms to real situations.' },
    ],
  },
} satisfies Record<string, ToolGuideContent>;

export type ToolGuideId = keyof typeof TOOL_GUIDES;
