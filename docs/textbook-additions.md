# Textbook additions to merge into the Word manuscript

The portal shows these sections at the end of the matching subunit page, after the text converted from the manuscript. They exist only in `src/content/additions/`; running `npm run book` never overwrites them.

Once a section has been added to the Word manuscript, delete its file here and rerun `npm run book`, or it will appear twice.

- **Unit 8 merge:** content from the former Unit 8 (Emerging Issues) moved into Chapter 1 without duplicating what Chapter 1 already covered.
- **Exam gap:** topics asked in Pokhara University papers that the manuscript did not cover, or covered too briefly.

| Subunit | Title | Reason | Asked in | New headings | File |
|---|---|---|---|---|---|
| 1.3 | Emerging Issues: Entrepreneurs Judged Beyond Profit | Unit 8 merge | – | 1.3.7 Emerging Issues in Entrepreneurship | `src/content/additions/1.3-emerging-issues.md` |
| 1.5 | More Social Entrepreneurship Models and Nepali Social Enterprises | Unit 8 merge | – | 1.5.9 More Social Entrepreneurship Models in Hospitality; 1.5.10 Social Enterprises in Nepal and Their Link to Hospitality | `src/content/additions/1.5-social-enterprises-in-nepal.md` |
| 1.6 | Workplace and Family Measures for Women Entrepreneurs | Unit 8 merge | – | 1.6.5 Support at Home and at Work | `src/content/additions/1.6-supporting-women.md` |
| 1.7 | Defining Minority Enterprises and Why They Matter | Unit 8 merge | – | 1.7.4 Working Definition and Importance | `src/content/additions/1.7-minority-definition-importance.md` |
| 1.10 | Eco-efficiency and Ecopreneurship | Unit 8 merge | PU Fall 2024 Q10, PU Spring 2025 Q3, PU Fall 2025 Q10 | 1.10.6 Environmental Issues in Hospitality; 1.10.7 Eco-efficiency; 1.10.8 Ecopreneurship | `src/content/additions/1.10-eco-efficiency.md` |
| 3.1 | The Three Stages of Entrepreneurial Strategy | Exam gap | PU Fall 2025 Q2 | 3.1.4 The Three Stages of Entrepreneurial Strategy | `src/content/additions/3.1-three-stages.md` |
| 4.3 | Internal and External Sources of Ideas | Exam gap | PU Fall 2024 Q3, PU Fall 2025 Q1 | 4.3.8 Internal and External Sources | `src/content/additions/4.3-internal-external.md` |
| 4.5 | Delphi Technique and Nominal Group Technique | Exam gap | PU Fall 2025 Q5 | 4.5.15 Delphi Technique; 4.5.16 Nominal Group Technique | `src/content/additions/4.5-delphi.md` |
| 5.5 | The Socio-cultural Environment and the Dynamics of Culture | Exam gap | PU Fall 2025 Q12 | 5.5.4 The Socio-cultural Environment; 5.5.5 Dynamics of Culture | `src/content/additions/5.5-socio-cultural.md` |
| 7.2 | Environmental Scanning and Sources of Information for Start-ups in Nepal | Exam gap | PU Spring 2024 Q8, PU Fall 2025 Q6 | 7.2.5 Environmental Scanning; 7.2.6 Sources of Information for Start-ups in Nepal | `src/content/additions/7.2-scanning-and-information.md` |

## Other content written for the portal (not in the manuscript)

- Seven illustrative "Exotic Tourism in Nepal" venture cases in `src/data/cases.ts`. They are also added to each chapter's case-brief PDF.
- Answer outlines for 103 PU past questions in `src/data/past-questions.json`.
- 250 hand-written MCQs in `src/data/quizzes/authored/chapter-N.json` (the rest are generated from the glossary and tables).
