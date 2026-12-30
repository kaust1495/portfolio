/* Approved words only. scripts/check-copy.mjs compares every sentence with the approved list, which is not in this repo. */
export const name = "Kaustubh Jain";
export const contact = {
  email: "kaustubhjain98@gmail.com",
  linkedin: "https://www.linkedin.com/in/connect-kaustubh-jain",
  github: "https://github.com/kaust1495",
  resume: "/kaustubh-jain-resume.pdf",
};

/**
 * One line of a headline: the words, the font width in %, and how long the line is at that width, in letter sizes.
 * The page sizes each line from the last number, so every line fills its column and nothing is measured or moved while
 * someone reads. New words? Measure them once, in the browser, at 760 weight: width at 100 px, divided by 100.
 */
export type Line = [words: string, stretch: number, long: number];
export const say = (lines: Line[]) => lines.map(([words]) => words).join(" ");

export const opening = {
  lines: [["When work is", 93, 6.061], ["stuck, I get it", 101, 6.068], ["moving.", 111, 3.856]] as Line[],
  line: "Civil engineer, then a bank, now my own products.",
  proofs: [
    { to: "bank", big: "2.5 hours", text: "a day saved for a team of 11, Bank of America" },
    { to: "awards", big: "2nd Runner-up", text: "Sankalp 2026, 17,000+ registrations" },
    { to: "firmquote", big: "FirmQuote", text: "fixed-price quotes, live" },
    { to: "shopkar", big: "Profitable", text: "Shopkar, nine people, eleven weeks" },
  ],
};

export const bank = {
  name: "Bank of America",
  lines: [["2.5 hours", 94, 4.179], ["a day saved", 104, 5.548], ["for a team", 131, 5.557], ["of 11.", 151, 3.487]] as Line[],
  text: "Manual deployments ate hours every day at Bank of America. I mapped them, ranked the fixes and automated them.",
  servers: {
    lines: [["About 40%", 94, 4.774], ["less deployment lag.", 83, 8.674]] as Line[],
    text: "Failures came from servers that had drifted apart. I traced them and moved to OpenShift. 50+ servers consolidated.",
  },
  records: {
    lines: [["1,000+ records,", 79, 6.458], ["on schedule.", 80, 5.264]] as Line[],
    text: "1,000+ subpoena records had to change systems. I wrote the requirements. Released May 2025.",
  },
  check: "Before one bank release I raised a failed check. The final call was not mine. The warning was.",
  helix: { name: "Helix", text: "An agent proposes a release, an engineer approves it, and there is a record and a way back.", label: "Proof of concept, never rolled out." },
};

export const firmquote = {
  name: "FirmQuote",
  lines: [["The client approves", 64, 7.425], ["one price.", 100, 4.546], ["Extra work", 109, 5.255], ["gets its own.", 99, 5.88]] as Line[],
  text: "FirmQuote is live. I count it as working only when the client opens the quote.",
  link: { text: "Open FirmQuote", url: "https://firmquote.tech" },
};

export const feesathi = {
  name: "FeeSathi",
  lines: [["I spoke to", 139, 5.558], ["10 tutors", 100, 4.175], ["before I", 151, 4.606], ["built it.", 151, 4.1]] as Line[],
  text: "FeeSathi tracks fees and writes the WhatsApp reminder. The tutor checks it and sends it. Live.",
  link: { text: "Open FeeSathi", url: "https://feesathi.tech" },
};

export const shopkar = {
  name: "Shopkar",
  lines: [["Nine people,", 108, 5.871], ["eleven weeks,", 99, 6.467], ["finished", 151, 4.697], ["profitable.", 100, 4.761]] as Line[],
  text: "I chose suppliers from Delhi wholesaler quotes, worked out margins and watched the cash. Shopkar, Masters' Union challenge, 2026.",
};

export const leadloop = {
  name: "LeadLoop",
  lines: [["Weigh one battery", 90, 7.996], ["three times.", 80, 5.007]] as Line[],
  text: "LeadLoop gives each dead e-rickshaw battery one QR code and three scans. The weights must agree within ±5%. I interviewed at least 5 drivers.",
  label: "Demo. No partner signed yet. I am still working out if it can be a business.",
  link: { text: "Open the demo", url: "https://robinhood-leadloop.vercel.app" },
};

export const awards = {
  name: "Awards",
  list: [
    { art: "sankalp", title: "2nd Runner-up", text: "Sankalp by SFL Climate Edition 2026, Student Track. 17,000+ registrations. I presented LeadLoop." },
    { art: "quiz", title: "1st place", text: "Pecunia 9.0, national management quiz, IBS Hyderabad, 2026." },
    { art: "medals", title: "Silver and Bronze", text: "Bank of America: Silver for a release guide, Bronze for deployment plans, and 2 High Five awards." },
    { art: "fund", title: "Core Member", text: "Masters' Union Investment Fund. I research listed companies and present to faculty." },
  ],
} as const;

/* Every skill stands next to the work that shows it. A link that starts with # goes to that work on the main page. */
export const skills = {
  name: "Skills",
  line: "Each one, and where I used it.",
  list: [
    { art: "talk", title: "User research", text: "I spoke to 10 tutors before I built FeeSathi", url: "#feesathi" },
    { art: "clock", title: "Prioritising", text: "I ranked the fixes that saved 2.5 hours a day", url: "#bank" },
    { art: "records", title: "Writing requirements", text: "I wrote them for moving 1,000+ subpoena records", url: "#records" },
    { art: "quote", title: "Product metrics", text: "FirmQuote counts as working only when the client opens the quote", url: "#firmquote" },
    { art: "stall", title: "Margins and cash flow", text: "Shopkar finished profitable", url: "#shopkar" },
    { art: "teams", title: "Working across teams", text: "Main contact for the vendor OpenText, with 5 teams in the US and India" },
    { art: "servers", title: "Automation and releases", text: "Ansible, Jenkins and OpenShift at the bank, and 10 quarterly releases on schedule", url: "#servers" },
    { art: "agent", title: "AI agents, with a person deciding", text: "Helix: an agent proposes a release, an engineer approves it. Proof of concept, never rolled out" },
    { art: "law", title: "Building with AI models", text: "FirstStep Legal AI explains Indian law and names the Act and Section", url: "https://firststeplegalai.lovable.app" },
    { art: "jobs", title: "Search and matching", text: "Job Finder scores jobs from 6 boards against a resume", url: "https://job-finder-automation.vercel.app" },
  ],
  tools: { name: "Tools", text: "Jira, Splunk, Jenkins, Ansible, OpenShift, C#, .NET 8, SQL, Python, TypeScript, Next.js, REST APIs, Excel" },
} as const;

export const certificates = {
  name: "Certificates",
  list: [
    { title: "Forward Program", by: "McKinsey.org", when: "June 2026", text: "Structured problem solving, communication and digital tools" },
    { title: "Gen AI Exchange Bootcamp", by: "Google Cloud and Hack2skill", when: "Attended in Ahmedabad", text: "Generative AI use cases on Google Cloud" },
    { title: "GitHub Copilot and Introduction to Prompting", by: "Bank of America courses", when: "May and December 2025", text: "Development with an AI assistant, and prompt design" },
    { title: "Secure App Development", by: "Bank of America courses", when: "April to July 2025", text: "With Threat Modeling and Cryptographic Standard" },
    { title: ".NET Core", by: "Bank of America course", when: "May 2024", text: "40 hours, services for large companies" },
    { title: "Kafka", by: "Bank of America course", when: "August 2024", text: "40 hours, event streaming" },
  ],
  more: { name: "Case competitions I took part in", text: "IIM Ahmedabad: Armageddon and Product Wizards. ISB: Consulting Consortium 2026. XLRI Delhi: Prometheus X Next and XPitch." },
} as const;

export const civil = {
  name: "Education",
  lines: [["Keep what stands,", 81, 7.693], ["fix what does not.", 87, 7.685]] as Line[],
  text: "I studied civil engineering in Pune, 2017 to 2021. The paper I published asked how an existing campus could become a green building. I still work like that.",
  list: [
    { title: "Masters' Union, Gurugram", text: "PGP in Technology and Business Management", when: "2026 to 2027" },
    { title: "C-DAC, Pune", text: "PG Diploma in Advanced Computing", when: "2022" },
    { title: "Savitribai Phule Pune University", text: "B.E. Civil, First Class with Distinction", when: "2017 to 2021" },
  ],
};

export const software = {
  name: "Software",
  text: "With one small laptop you could build anything, from anywhere. I wanted in. C‑DAC Pune, 2022.",
  live: [
    { text: "FirstStep Legal AI", url: "https://firststeplegalai.lovable.app" },
    { text: "Job Finder", url: "https://job-finder-automation.vercel.app" },
  ],
};

export const ending = { lines: [["Something stuck", 71, 6.662], ["on your side?", 98, 6.07], ["Tell me", 139, 4.002], ["what it is.", 118, 4.994]] as Line[] };
