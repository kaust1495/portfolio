/* Approved words only. scripts/check-copy.mjs compares every sentence with the approved list, which is not in this repo. */
export const name = "Kaustubh Jain";
export const contact = {
  email: "kaustubhjain98@gmail.com",
  linkedin: "https://www.linkedin.com/in/connect-kaustubh-jain",
  github: "https://github.com/kaust1495",
  resume: "/kaustubh-jain-resume.pdf",
};

/* A headline is a list of lines, because the main page sizes each line on its own. */
export const opening = {
  lines: ["When", "work is", "stuck,", "I get it", "moving."],
  line: "Civil engineer, then a bank, now my own products.",
  proofs: [
    { to: "bank", name: "Bank of America", text: "2.5 hours a day saved for a team of 11" },
    { to: "firmquote", name: "FirmQuote", text: "fixed-price quotes, live" },
    { to: "shopkar", name: "Shopkar", text: "11 weeks, finished profitable" },
    { to: "results", name: "Sankalp 2026", text: "2nd Runner-up, 17,000+ registrations" },
  ],
};

export const bank = {
  name: "Bank of America",
  lines: ["2.5 hours", "a day saved", "for a team", "of 11."],
  text: "Manual deployments ate hours every day at Bank of America. I mapped them, ranked the fixes and automated them.",
  more: {
    title: "Two more from 3 years 4 months there",
    text: [
      "Failures came from servers that had drifted apart. I traced them and moved to OpenShift. About 40% less deployment lag, 50+ servers consolidated.",
      "1,000+ subpoena records had to change systems. I wrote the requirements. Released May 2025, on schedule.",
    ],
  },
  check: "Before one bank release I raised a failed check. The final call was not mine. The warning was.",
  helix: { name: "Helix", text: "An agent proposes a release, an engineer approves it, and there is a record and a way back.", label: "Proof of concept, never rolled out." },
};

export const firmquote = {
  name: "FirmQuote",
  lines: ["The client approves", "one price.", "Extra work", "gets its own."],
  text: "FirmQuote is live. I count it as working only when the client opens the quote.",
  link: { text: "Open FirmQuote", url: "https://firmquote.tech" },
};

export const feesathi = {
  name: "FeeSathi",
  lines: ["I spoke to", "10 tutors", "before I", "built it."],
  text: "FeeSathi tracks fees and writes the WhatsApp reminder. The tutor checks it and sends it. Live.",
  link: { text: "Open FeeSathi", url: "https://feesathi.tech" },
};

export const shopkar = {
  name: "Shopkar",
  lines: ["Nine people,", "eleven weeks,", "finished", "profitable."],
  text: "I chose suppliers from Delhi wholesaler quotes, worked out margins and watched the cash. Shopkar, Masters' Union challenge, 2026.",
};

export const leadloop = {
  name: "LeadLoop",
  lines: ["Weigh one", "battery", "three times."],
  text: "LeadLoop gives each dead e-rickshaw battery one QR code and three scans. The weights must agree within ±5%. I interviewed at least 5 drivers.",
  label: "Demo. No partner signed yet. I am still working out if it can be a business.",
  link: { text: "Open the demo", url: "https://robinhood-leadloop.vercel.app" },
};

export const results = {
  name: "Results",
  lines: ["1st place", "2nd Runner-up", "Silver, Bronze", "Core Member", "McKinsey.org"],
  full: [
    "1st place, Pecunia 9.0 national management quiz, IBS Hyderabad, 2026",
    "2nd Runner-up, Sankalp by SFL Climate Edition 2026, Student Track, 17,000+ registrations",
    "Bank of America: Silver, Bronze and 2 High Five awards",
    "Core Member, Masters' Union Investment Fund",
    "McKinsey.org Forward Program, 2026",
  ],
};

export const civil = {
  name: "Civil engineering",
  lines: ["Keep what", "stands,", "fix what", "does not."],
  text: "I studied civil engineering in Pune, 2017 to 2021. The paper I published asked how an existing campus could become a green building. I still work like that.",
};

export const software = {
  name: "Software",
  text: "With one small laptop you could build anything, from anywhere. I wanted in. C‑DAC Pune, 2022.",
  live: [
    { text: "FirstStep Legal AI", url: "https://firststeplegalai.lovable.app" },
    { text: "Job Finder", url: "https://job-finder-automation.vercel.app" },
  ],
};

export const ending = { lines: ["Something stuck", "on your side?", "Tell me", "what it is."] };
