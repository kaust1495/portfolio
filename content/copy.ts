/* Approved words only. scripts/check-copy.mjs compares every sentence with the approved list, which is not in this repo. */
export const name = "Kaustubh Jain";
export const contact = {
  email: "kaustubhjain98@gmail.com",
  linkedin: "https://www.linkedin.com/in/connect-kaustubh-jain",
  github: "https://github.com/kaust1495",
  resume: "/kaustubh-jain-resume.pdf",
};
const mail = { subject: "Can we talk?", body: "Hi Kaustubh,\n\nI saw your website and wanted to talk about" };
export const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(mail.subject)}&body=${encodeURIComponent(mail.body)}`;

export const tabs = [
  { text: "Home", url: "/" },
  { text: "Projects", url: "/projects" },
  { text: "Games", url: "/games" },
  { text: "Summary", url: "/short" },
  { text: "Resume", url: contact.resume },
];

export const opening = {
  title: ["Hand me the problem.", "I’ll bring back the result."],
  line: "At Bank of America I coordinated 5 teams, traced why releases were failing and cut deployment lag by about 40%. I have also taken two products from idea to launch.",
  hint: "Pull one ball and the far one swings out. A problem goes in, a result comes out.",
  proofs: [
    { to: "bank", big: "2.5 hours a day", text: "saved for a team of 11 at Bank of America, by automating deployments" },
    { to: "awards", big: "2nd Runner-up", text: "at Sankalp 2026, a climate contest with 17,000+ registrations" },
    { to: "firmquote", big: "FirmQuote, FeeSathi", text: "two products I launched, for freelancers and for tutors" },
    { to: "shopkar", big: "Finished profitable", text: "Shopkar, a store nine of us ran for eleven weeks" },
  ],
} as const;

export const bank = {
  name: "What I did at Bank of America",
  text: "3 years 4 months in software, 2023 to 2026. From 2024 I was also Acting Product Owner.",
  list: [
    { art: "clock", title: "2.5 hours a day saved", text: "A team of 11 deployed software by hand. I mapped the steps, ranked the fixes and automated them." },
    { art: "rack", title: "About 40% less deployment lag", text: "Releases failed because the servers no longer matched. I found the cause and moved 50+ servers to one setup." },
    { art: "files", title: "1,000+ legal records moved", text: "Subpoena records had to change systems. I wrote what the new system had to do, and it was released on time in May 2025." },
    { art: "swap", title: "150+ servers, 3 upgrades", text: "Captiva, which reads scanned documents, went from version 16.6 to 23.4. Windows went to 2019." },
    { art: "calendar", title: "10 quarterly releases on time", text: "And 5 risk-control exercises, also on time." },
    { art: "hub", title: "5 teams, one contact", text: "I was the main contact between the vendor, OpenText, and 5 teams in the US and India." },
    { art: "badge", title: "9 trainings given", text: "On Agile, Jira, GitHub and app security. New joiners were releasing in under 2 weeks." },
    { art: "panel", title: "12 old workflows upgraded", text: "In 2023, my first year. Critical jobs stayed at 100% stability." },
  ],
  check: { title: "I raised a failed check", text: "Before one bank release, a check had failed. I raised it. Others made the final decision." },
  play: { title: "Try it yourself", text: "I made a one-minute game about finding the slow step.", link: { text: "Play it", url: "/games" } },
  helix: { title: "Helix, an idea for safer releases", text: "An AI agent suggests a release, an engineer approves it, and every step is recorded so it can be undone.", label: "Proof of concept, never rolled out." },
} as const;

/* Each product says who it is for, then what happens, step by step. The number of a step is also on the picture. */
export const firmquote = {
  name: "FirmQuote", status: "Live",
  title: "For freelancers who agree one price, then get asked for more work.",
  steps: [
    { title: "Write the quote", text: "What is included, what is not, and one fixed price." },
    { title: "The client accepts", text: "On one link, no account needed. That version is locked, with the date." },
    { title: "Extra work gets its own price", text: "A new request is a change order. The client accepts or declines it." },
  ],
  links: [{ text: "Open FirmQuote", url: "https://www.firmquote.tech" }, { text: "Product Hunt", url: "https://www.producthunt.com/products/firmquote" }],
} as const;

export const feesathi = {
  name: "FeeSathi", status: "Live",
  title: "For tutors who keep student fees in notebooks and Excel.",
  steps: [
    { title: "I asked 10 tutors first", text: "How do you know who has paid, and who to remind?" },
    { title: "One page shows who owes", text: "Fees due, part payments, lesson times and attendance." },
    { title: "The reminder is ready", text: "It writes the WhatsApp message. The tutor checks it and sends it." },
  ],
  links: [{ text: "Open FeeSathi", url: "https://www.feesathi.tech" }, { text: "Product Hunt", url: "https://www.producthunt.com/products/feesathi" }],
} as const;

export const shopkar = {
  name: "Shopkar",
  title: "A store nine of us ran for eleven weeks. It finished profitable.",
  steps: [
    { title: "Suppliers", text: "I compared quotes from Delhi wholesalers and chose who to buy from." },
    { title: "Margins", text: "I worked out what each product would earn before we listed it." },
    { title: "Cash", text: "I tracked what came in and what went out, every week in Excel." },
  ],
  text: "Part of the Masters' Union drop-shipping challenge, July to September 2026.",
} as const;

export const leadloop = {
  name: "LeadLoop", status: "Demo",
  title: "Follows a dead e-rickshaw battery from pickup to the recycler.",
  text: "Each battery gets a QR sticker. It is scanned and weighed at three points, and the weights must agree within ±5%, so a missing or swapped battery shows up. I interviewed at least 5 drivers first.",
  label: "No partner signed yet. I am still working out if it can be a business. The screens show sample data.",
  links: [{ text: "Open the demo", url: "https://robinhood-leadloop.vercel.app" }],
} as const;

export const awards = {
  name: "Awards",
  list: [
    { art: "sankalp", title: "2nd Runner-up, Sankalp 2026", text: "A climate contest by Satin Finserv with 17,000+ registrations. I entered the Student Track alone and presented LeadLoop.", link: { text: "About the contest", url: "https://satinfinserv.com/sankalp-by-sfl/" } },
    { art: "quiz", title: "1st place, Pecunia 9.0", text: "A national management quiz at IBS Hyderabad, November 2026.", link: { text: "See the post", url: "https://www.linkedin.com/posts/connect-kaustubh-jain_pecunia9-ibshyderabad-clubprayaas-ugcPost-7542512380979904512-gBdn/" } },
    { art: "silver", title: "Silver award", text: "From Bank of America, for the guide I wrote for the August 2024 release." },
    { art: "bronze", title: "Bronze award", text: "From Bank of America, for planning the deployments of 2024 to 2025." },
    { art: "fund", title: "Core Member, investment fund", text: "At the Masters' Union Investment Fund I research listed companies and present them to faculty.", link: { text: "Try my market game", url: "/games#market" } },
    { art: "hands", title: "2 High Five awards", text: "Two more awards for my work at Bank of America." },
    { art: "thanks", title: "10 thank-you cards", text: "From leaders and colleagues at the bank, one of them for the Captiva upgrade." },
  ],
} as const;

/* lo is how high each stage starts. It is a drawing, not a measurement. */
export const years = {
  title: "I follow the stock market, so here are my years as a chart.",
  text: "Each stage starts higher because of the one before it.",
  list: [
    { art: "site", year: "2017", lo: 0, title: "Civil engineering", when: "2017 to 2021", role: "B.E. Civil, First Class with Distinction", added: "Published a paper on turning an existing campus into a green building.", place: { text: "Savitribai Phule Pune University", url: "https://www.unipune.ac.in" } },
    { art: "lab", year: "2022", lo: .32, title: "Learning software", when: "2022", role: "PG Diploma in Advanced Computing", added: "With one small laptop you could build anything, from anywhere. I wanted in.", place: { text: "C-DAC, Pune", url: "https://www.cdac.in" } },
    { art: "aisle", year: "2023", lo: .64, title: "First bank role", when: "2023", role: "Senior Tech Associate, Bank of America", added: "Critical jobs at 100% stability, and 12 old workflows upgraded." },
    { art: "plan", year: "2024", lo: 1, title: "Owning releases", when: "2024 to 2026", role: "Software Engineer I B, Acting Product Owner, Bank of America", added: "2.5 hours a day saved, and 10 quarterly releases on time." },
    { art: "lean", year: "2026", lo: 1, title: "Building my own products", when: "2026 to 2027", role: "PGP in Technology and Business Management", added: "FirmQuote and FeeSathi launched, and Shopkar finished profitable.", place: { text: "Masters' Union, Gurugram", url: "https://mastersunion.org" } },
  ],
} as const;

/* Every skill stands next to a tool and the work that shows both. */
export const skills = {
  name: "Skills",
  line: "Each row pairs a skill with its tools, next to the work I used them for.",
  sides: ["Business", "Technical"],
  list: [
    { art: "rank", title: "MoSCoW prioritisation", tool: "Ansible, Jenkins, CI/CD", text: "2.5 hours a day saved for a team of 11" },
    { art: "match", title: "Root cause analysis", tool: "OpenShift, server consolidation", text: "About 40% less deployment lag, 50+ servers consolidated" },
    { art: "talk", title: "Customer interviews", tool: "TypeScript, Next.js", text: "10 tutors interviewed, then FeeSathi built for them" },
    { art: "gauge", title: "Product metrics and pricing", tool: "PostHog events, online billing", text: "FirmQuote counts a quote only when the client opens it" },
    { art: "call", title: "Vendor and stakeholder management", tool: "Jira, Agile, UAT", text: "5 teams in 2 countries, 10 quarterly releases on time" },
    { art: "write", title: "Writing business requirements", tool: "Captiva, data migration", text: "1,000+ legal records moved to a new system on time" },
    { art: "coins", title: "P&L, margins and supplier choice", tool: "Excel, weekly cash flow", text: "Shopkar finished profitable in 11 weeks" },
    { art: "press", title: "Risk controls and approvals", tool: "Audit trail, rollback design", text: "Helix, a proof of concept: an engineer approves each release" },
    { art: "team", title: "Training and release guides", tool: "GitHub, application security", text: "9 internal trainings, new joiners releasing in under 2 weeks" },
  ],
  more: "Also: C#, .NET 8, SQL, Python, REST APIs and Splunk.",
} as const;

export const certificates = {
  name: "Certificates",
  list: [
    { title: "Forward Program", by: "McKinsey.org", when: "June 2026", text: "Structured problem solving, communication and digital tools", url: "https://www.mckinsey.org/our-programs/forward/overview" },
    { title: "Gen AI Exchange Bootcamp", by: "Google Cloud and Hack2skill", when: "Attended in Ahmedabad, May 2025", text: "Generative AI use cases on Google Cloud", url: "https://hack2skill.com/event/genaiexchangeprogram" },
    { title: "GitHub Copilot and Prompting", by: "Bank of America courses", when: "May and December 2025", text: "Writing code with an AI assistant, and prompt design" },
    { title: "Secure App Development", by: "Bank of America courses", when: "April to July 2025", text: "With Threat Modeling and Cryptographic Standard" },
    { title: ".NET Core", by: "Bank of America course", when: "May 2024", text: "40 hours on services for large companies" },
    { title: "Kafka", by: "Bank of America course", when: "August 2024", text: "40 hours on sending live data between systems" },
  ],
  more: { name: "Case competitions I took part in", text: "IIM Ahmedabad: Armageddon and Product Wizards. ISB: Consulting Consortium 2026. XLRI Delhi: Prometheus X Next and XPitch." },
} as const;

/* The numbers are the ones in the published paper. */
export const civil = {
  name: "Education",
  title: "A research paper, explained in 15 seconds",
  text: "I can take something technical and make it clear to anyone. This is the paper I published with three classmates and our professor, on making an existing campus green. I used AI tools to turn it into a 3D model you can follow.",
  // the summary page
  study: {
    title: "My published paper: making an existing campus green without rebuilding it",
    text: "I studied civil engineering in Pune, 2017 to 2021. With three classmates and our professor I worked out what could be added to a campus that already stands.",
  },
  steps: [
    { title: "Solar panels", text: "60 kW on 5,000 sq ft of roof" },
    { title: "Rain tank", text: "Stores the rain that falls on the roofs" },
    { title: "Grey water filter", text: "Cleans used water for the gardens" },
    { title: "Biogas", text: "24 kg of food waste runs a stove for 2.5 hours" },
  ],
  link: { text: "Read the paper", url: "https://www.jetir.org/view?paper=JETIR2106108" },
} as const;

export const missing = { title: "There is no page at this address.", link: "Go to the first page" };

export const ending = {
  title: "Have a problem that needs an owner? Hand it to me.",
  traced: [
    ["Problem", "Releases were failing at Bank of America"],
    ["Root cause", "The servers no longer matched"],
    ["Fix", "I moved 50+ servers to one setup"],
    ["Result", "About 40% less deployment lag"],
  ],
  quote: {
    lines: ["Make it work,", "make it right,", "make it fast."],
    by: "Usually credited to Kent Beck, software engineer",
    from: "https://www.epicweb.dev/principles/craft/thinking-like-craftsperson/make-it-work-make-it-right-make-it-fast",
    mine: "How I do it",
    how: [
      ["Make it work", "FirmQuote is live: a client approves a fixed price on one link"],
      ["Make it right", "I traced failing releases to servers that no longer matched"],
      ["Make it fast", "About 40% less deployment lag, 50+ servers consolidated"],
    ],
  },
};

export const motion = { name: "This page moves as you scroll", keep: "Keep it moving", still: "Read it still" };

export const projects = {
  title: "Things I have built",
  text: "Products and demos I made myself, with AI assistants. Every screen here is the real one.",
  list: [
    { id: "firmquote", name: "FirmQuote", status: "Live", problem: firmquote.title, what: "You write a fixed-price quote and share one link. The client says yes to that exact version, with a date on it. A later request gets its own price.", part: "Launched on Product Hunt. I count it as used only when a client opens the quote.", links: [...firmquote.links, { text: "Read the code", url: "https://github.com/kaust1495/Firmquote" }] },
    { id: "feesathi", name: "FeeSathi", status: "Live", problem: feesathi.title, what: "One page shows who has paid and who has not. It writes the WhatsApp reminder, and the tutor checks it and sends it. Parents pay the tutor directly.", part: "I interviewed 10 tutors before I built it. Launched on Product Hunt.", links: feesathi.links },
    { id: "leadloop", name: "LeadLoop", status: "Demo", problem: leadloop.title, what: "One QR sticker, three scans, and three weights that must agree within ±5%.", part: "I interviewed at least 5 drivers and presented it at Sankalp. No partner signed yet.", links: leadloop.links },
    { id: "firststep", name: "FirstStep Legal AI", status: "Live", problem: "For anyone in India who has a legal problem and does not know where to start.", what: "It explains the law in plain words and names the Act and Section. It has 4 guided pathways and 3 document generators.", part: "Legal information, not advice. Not reviewed by a lawyer.", links: [{ text: "Open FirstStep", url: "https://firststeplegalai.lovable.app" }] },
    { id: "superr", name: "SupeRR Selector", status: "Demo", problem: "Which cricketers play well when the match can still go either way?", what: "It scores 196,528 IPL and T20I balls for pressure, then ranks the players on the balls that mattered.", part: "My own analysis, open to read.", links: [{ text: "Open the demo", url: "https://rrsuper-selector.vercel.app" }, { text: "Read the code", url: "https://github.com/kaust1495/superr-selector" }] },
  ],
  also: {
    title: "Also built",
    list: [
      { title: "Job Finder", text: "Searches 6 job boards and scores each job against a resume. My own tool, so it opens on a private sign-in page." },
      { title: "FoundKit", text: "A weekly search and AI-visibility report for small sites. Built, not public." },
      { title: "Surplus Saver", text: "A marketplace for surplus food. Prototype, not public." },
      { title: "Java exercises", text: "My C-DAC practice code from 2022.", url: "https://github.com/kaust1495/SDMPROGRAM" },
    ],
  },
  cases: {
    title: "Case work",
    list: [
      { title: "goSTOPS Alibaug", text: "My own entry. Result awaited." },
      { title: "HDFC Life, Suraksha Setu", text: "My own entry, made with AI help. Result awaited." },
      { title: "Tata Neu", text: "A teardown of the app, done on my own." },
    ],
  },
} as const;

export const games = {
  title: "Two short games",
  text: "One is about my work at the bank. The other is about the stock market, which I follow in my own time.",
  off: "To play them, turn JavaScript on in your browser.",
  line: {
    title: "Find the slow step",
    text: "You have four steps, two helpers and one minute. Work piles up in front of the slowest step. Tap that row to send help, then watch where the pile goes next.",
    bad: "A dark ball failed a check. Tap it before it is released, or everything stops for 4 seconds.",
    tool: "After every 9 releases you can automate one step for good, 3 times a day.",
    steps: ["Build", "Test", "Approve", "Release"],
    go: "Start the day", again: "Next day", left: "Seconds left", you: "You released", idle: "Nobody helping", robot: "Robot",
    automate: "Automate one step", pick: "Now tap a step", pull: "Pull out a dark ball", help: "Send help to",
    stop: "A failed check went out. Everything stops.",
    won: "You beat the robot, which always helps the longest pile.", lost: "The robot did better by always helping the longest pile. Try looking one step ahead.", same: "A tie with the robot, which always helps the longest pile.",
    why: "Help one step and the pile moves to the next one, so you have to keep looking. I did this for real at Bank of America: I mapped how a team of 11 deployed software, ranked the fixes and automated them. It saved 2.5 hours a day.",
    note: "The steps and speeds are made up.",
  },
  market: {
    title: "Can you beat doing nothing?",
    text: "You own shares worth ₹1,00,000. The next 120 days play out in half a minute. Sell when you think it will fall, buy back when you think it will rise. The white line is your money: it goes flat while you are out. Each trade costs 0.3%.",
    note: "The prices are made up. This is a game, not advice.",
    go: "Start", sell: "Sell", buy: "Buy back", again: "New market", day: "Day",
    you: "You", hold: "Doing nothing", miss: "Doing nothing, minus its 5 best days",
    won: "You beat doing nothing.", lost: "Doing nothing did better.", same: "You held all the way, so it is a tie.",
    score: "Markets beaten",
    why: "Every sale needs two right guesses: when to get out and when to get back in. Miss a few of the best days, pay for each trade, and holding is hard to beat.",
  },
} as const;
