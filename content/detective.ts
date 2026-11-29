/* ------------------------------------------------------------------ *
 * Product Detective — one real product per case.
 * Facts round: verifiable, each with a public source (only scored part).
 * Debate round: strategic judgment. Every position is a possible
 * approach with a trade-off; none is marked correct.
 * ------------------------------------------------------------------ */

export type DetectiveFact = {
  question: string;
  options: string[];
  answer: number;
  why: string;
  source: string;
};

export type DebatePosition = {
  title: string;
  reasoning: string;
  tradeoff: string;
};

export type DetectiveProduct = {
  id: string;
  name: string;
  category: string;
  color: string;
  hint: string;
  facts: DetectiveFact[];
  debate: {
    question: string;
    positions: DebatePosition[];
  };
};

export const detectiveCopy = {
  intro:
    "One real product per case. First check the facts - each one has a public source. Then take a position on the strategy. There is no single right answer to that part, only trade-offs.",
  coach: [
    "Read the case file.",
    "Answer two fact checks - sources shown after.",
    "Pick a strategy, then see the other sides.",
  ],
  end: {
    good: "Sharp eyes. The facts were sourced, the position was yours.",
    mid: "One fact slipped by - the sources are worth a look.",
    low: "The sources tell the story. The strategy part has no wrong answers.",
  },
};

export const detectiveProducts: DetectiveProduct[] = [
  {
    id: "duolingo",
    name: "Duolingo",
    category: "Consumer app · Global",
    color: "#58a700",
    hint: "Language-learning app built around streaks and gamified lessons.",
    facts: [
      {
        question: "How does Duolingo pitch the way you learn?",
        options: [
          "Quick, bite-sized, game-like lessons",
          "Semester-long structured courses",
          "Live video classes with teachers",
          "Vocabulary lists, nothing else",
        ],
        answer: 0,
        why: "Duolingo's homepage: free, fun, effective - 'quick, bite-sized lessons' with game-like features, challenges and reminders.",
        source: "https://www.duolingo.com/",
      },
      {
        question: "Besides languages, what has Duolingo started teaching?",
        options: ["Chess", "Cooking", "Computer programming", "Driving theory"],
        answer: 0,
        why: "Duolingo's homepage pitches 'the most fun way to learn languages, chess, and more'.",
        source: "https://www.duolingo.com/",
      },
    ],
    debate: {
      question: "Duolingo can fund one big bet next. Which learner problem should it solve first?",
      positions: [
        {
          title: "Casual learners stall after the basics",
          reasoning: "The streak loop is great at starting habits but weaker at deep skill; new subjects and harder paths keep people growing.",
          tradeoff: "Depth breaks the light, playful loop that drives daily retention.",
        },
        {
          title: "Free learners never pay",
          reasoning: "The huge free base is the asset; smarter paywalls and Super features turn usage into revenue.",
          tradeoff: "More gates in the free tier push casual learners away before they ever convert.",
        },
        {
          title: "Serious learners outgrow the app",
          reasoning: "Certified, measurable progress keeps advanced learners and justifies higher prices.",
          tradeoff: "Serious content narrows the fun-first brand.",
        },
      ],
    },
  },
  {
    id: "notion",
    name: "Notion",
    category: "Productivity SaaS · Global",
    color: "#45413e",
    hint: "All-in-one workspace: docs, databases, projects and wikis.",
    facts: [
      {
        question: "What does Notion pitch itself as?",
        options: [
          "A shared brain for your team - docs, projects, meetings and tools together",
          "A design tool for interfaces",
          "A video-call app for remote teams",
          "A payroll and HR system",
        ],
        answer: 0,
        why: "Notion's homepage: 'A shared brain for your team and agents' - docs, projects, meetings and tools together.",
        source: "https://www.notion.com/",
      },
      {
        question: "Who is Notion's Free plan positioned for?",
        options: [
          "Individuals organizing personal projects and life",
          "Large enterprises",
          "Schools and universities only",
          "Government agencies",
        ],
        answer: 0,
        why: "The pricing page describes the Free plan as 'for individuals to organize personal projects and life'.",
        source: "https://www.notion.com/pricing",
      },
    ],
    debate: {
      question: "Which user problem should Notion prioritise next?",
      positions: [
        {
          title: "Teams drown in scattered tools",
          reasoning: "Calendar, mail, sites and forms pull more daily work into one subscription and raise switching costs.",
          tradeoff: "Every added tool competes with a specialist that does that one job better.",
        },
        {
          title: "Knowledge is useless if AI can't use it",
          reasoning: "Turning docs and meetings into agent context makes Notion the input layer for AI work.",
          tradeoff: "AI inference costs eat margin, and every rival ships the same bullet points.",
        },
        {
          title: "Big companies need control",
          reasoning: "Security, admin and compliance features unlock enterprise contracts.",
          tradeoff: "Long sales cycles sit awkwardly on a product-led, bottoms-up motion.",
        },
      ],
    },
  },
  {
    id: "figma",
    name: "Figma",
    category: "Design tooling · Global",
    color: "#a259ff",
    hint: "Collaborative interface-design tool that runs in the browser.",
    facts: [
      {
        question: "What is Figma's core pitch?",
        options: [
          "A collaborative canvas where teammates design together",
          "A plugin marketplace for Photoshop",
          "A stock-image library",
          "A font-hosting service",
        ],
        answer: 0,
        why: "Figma's homepage: 'The collaborative canvas for design, code, and AI' - teammates work in the same space, together.",
        source: "https://www.figma.com/",
      },
      {
        question: "What does the free Starter plan limit you to?",
        options: [
          "One folder, holding 3 files per product type",
          "View-only access to other people's files",
          "A watermark on every export",
          "Seven days of editing, then read-only",
        ],
        answer: 0,
        why: "Figma's help centre: Starter teams get one folder, holding up to 3 Figma Design, 3 FigJam and 3 Slides files. Drafts outside the folder stay unlimited.",
        source: "https://help.figma.com/hc/en-us/articles/13838684089751-Starter-plan-overview",
      },
    ],
    debate: {
      question: "Which user should Figma serve next?",
      positions: [
        {
          title: "Every knowledge worker",
          reasoning: "Slides, Buzz and Sites put Figma in front of people who never open a design file.",
          tradeoff: "Each general-audience product dilutes the focus that won designers in the first place.",
        },
        {
          title: "The developers designers already work with",
          reasoning: "Dev Mode and specs tighten the designer-developer handoff, where teams already pay.",
          tradeoff: "A smaller, professional audience caps how big the story gets.",
        },
        {
          title: "The AI-assisted solo creator",
          reasoning: "AI add-ons let one person ship what used to take a small team.",
          tradeoff: "Per-seat AI pricing invites pushback when every tool charges for the same models.",
        },
      ],
    },
  },
  {
    id: "zerodha",
    name: "Zerodha",
    category: "Fintech · India",
    color: "#387ed1",
    hint: "Indian discount stockbroker known for flat, transparent pricing.",
    facts: [
      {
        question: "What brokerage does Zerodha charge on equity delivery investments?",
        options: ["₹0", "₹20 per order", "0.1% of trade value", "₹99 per month"],
        answer: 0,
        why: "Zerodha's pricing page: all equity delivery investments are absolutely free, ₹0 brokerage.",
        source: "https://zerodha.com/pricing",
      },
      {
        question: "What did Zerodha set out to break for Indian traders?",
        options: [
          "The cost, support and technology barriers",
          "The language barrier to English markets",
          "The paperwork for foreign accounts",
          "The tax on long-term investing",
        ],
        answer: 0,
        why: "Zerodha's about page: started on 15 August 2010 with the goal of breaking all barriers that traders and investors face in India - cost, support and technology.",
        source: "https://zerodha.com/about/",
      },
    ],
    debate: {
      question: "Zerodha's free investors and paying traders want different things. Who should it build for?",
      positions: [
        {
          title: "First-time investors",
          reasoning: "Education and safety features grow the next decade's base; Zerodha already runs open learning initiatives.",
          tradeoff: "Education does not pay today; revenue still comes from traders.",
        },
        {
          title: "The active traders who fund it",
          reasoning: "Intraday and F&O fees from frequent traders pay for the platform that delivery investors use free.",
          tradeoff: "Revenue leans on trading volumes and on regulations that keep tightening around derivatives.",
        },
        {
          title: "Neither - keep costs low for everyone",
          reasoning: "No ad spend and no sales army keeps the cost base low enough that ₹0 delivery still works.",
          tradeoff: "Low marketing spend hands louder rivals the top of the funnel.",
        },
      ],
    },
  },
  {
    id: "spotify",
    name: "Spotify",
    category: "Consumer streaming · Global",
    color: "#1db954",
    hint: "Music and podcast streaming with a free ad-supported tier.",
    facts: [
      {
        question: "What do Spotify's free listeners trade for free music?",
        options: [
          "They listen with ads",
          "They can only play 10 songs a day",
          "They pay with their playlists",
          "Nothing at all - there is no catch",
        ],
        answer: 0,
        why: "The basic version of Spotify is free and ad-supported: ads are the trade for free listening (per Android Authority's Spotify explainer).",
        source: "https://www.androidauthority.com/what-is-spotify-1129032/",
      },
      {
        question: "If free listeners don't pay Spotify, who does?",
        options: ["Advertisers", "The artists", "Phone manufacturers", "Governments, via cultural grants"],
        answer: 0,
        why: "Spotify's basic tier is ad-supported and entirely free; advertisers fund free listening (per Android Authority's Spotify explainer).",
        source: "https://www.androidauthority.com/what-is-spotify-1129032/",
      },
    ],
    debate: {
      question: "Streaming margins are thin. Which listener problem should Spotify spend on?",
      positions: [
        {
          title: "Free listeners drown in ads before they upgrade",
          reasoning: "A better free experience grows the funnel that Premium converts from.",
          tradeoff: "Free users are the ad inventory; making free nicer cuts both ways.",
        },
        {
          title: "Fans want more than the catalogue",
          reasoning: "Podcasts, audiobooks and exclusives give reasons to stay that labels can't tax per stream.",
          tradeoff: "Exclusive content is an expensive bet, and hits are unpredictable.",
        },
        {
          title: "Artists want tools and audiences",
          reasoning: "Serving artists monetises the supply side instead of squeezing listeners.",
          tradeoff: "Charging artists strains the relationships the catalogue depends on.",
        },
      ],
    },
  },
  {
    id: "slack",
    name: "Slack",
    category: "Workplace SaaS · Global",
    color: "#4a154b",
    hint: "Channel-based workplace messaging owned by Salesforce.",
    facts: [
      {
        question: "How does Slack organise a team's communication?",
        options: [
          "In channels",
          "In private inboxes",
          "In daily email digests",
          "In spreadsheet threads",
        ],
        answer: 0,
        why: "Slack's homepage: teams build together in channels - 'all your people and AI agents working together'.",
        source: "https://www.slack.com/",
      },
      {
        question: "What happens to a free workspace's older messages?",
        options: [
          "Only 90 days of history is kept",
          "They are deleted after a week",
          "They are emailed as a monthly archive",
          "Nothing - history is unlimited on every plan",
        ],
        answer: 0,
        why: "Slack's pricing page lists the free plan with 90 days of message history - older messages pass the limit.",
        source: "https://slack.com/pricing",
      },
    ],
    debate: {
      question: "Free teams hit Slack's 90-day history wall. Is the wall good strategy?",
      positions: [
        {
          title: "Yes - it converts at the moment of pain",
          reasoning: "Teams upgrade exactly when losing history starts to hurt, which is when the product is already embedded.",
          tradeoff: "It feels punitive and pushes casual communities to Discord or WhatsApp before they ever embed.",
        },
        {
          title: "No - free should win hearts",
          reasoning: "Generous free tiers win the small teams that later become big customers.",
          tradeoff: "Without a hard limit, the clearest upgrade trigger disappears.",
        },
        {
          title: "Sell something better than history",
          reasoning: "AI recaps and search give a positive reason to upgrade instead of a hostage one.",
          tradeoff: "Willingness to pay for AI summaries is still unproven.",
        },
      ],
    },
  },
  {
    id: "cred",
    name: "CRED",
    category: "Fintech · India",
    color: "#1a1a1a",
    hint: "Members-only Indian app that rewards credit card bill payments.",
    facts: [
      {
        question: "What kind of club does CRED describe itself as?",
        options: [
          "A members-only club for the creditworthy",
          "A free coupon app for everyone",
          "A bank for students",
          "A cashback shopping portal",
        ],
        answer: 0,
        why: "CRED calls itself a members-only club that rewards trustworthy individuals for sound financial decisions.",
        source: "https://cred.club/",
      },
      {
        question: "What credit score is widely reported as CRED's membership bar?",
        options: ["750 or above", "600 or above", "Any score works", "Only scores below 500"],
        answer: 0,
        why: "Reported membership requirement: a credit score over 750 (media coverage of CRED's own onboarding).",
        source: "https://www.gadgets360.com/apps/features/indian-tech-startups-1010-founder-cred-kunal-shah-all-you-need-to-know-2354809",
      },
    ],
    debate: {
      question: "Should CRED stay exclusive or open the gates?",
      positions: [
        {
          title: "Stay exclusive",
          reasoning: "A verified affluent base is exactly what premium brands and lenders pay to reach.",
          tradeoff: "The 750+ bar caps the total addressable market in a country where many lack credit history.",
        },
        {
          title: "Open up with tiers",
          reasoning: "Tiered access grows the funnel while keeping premium perks for top scores.",
          tradeoff: "Loosening the door dilutes the status that made membership desirable.",
        },
        {
          title: "Deepen financial products for members",
          reasoning: "Lending and investments monetise the existing base far beyond bill-payment rewards.",
          tradeoff: "Credit products carry regulatory weight and real default risk.",
        },
      ],
    },
  },
  {
    id: "zepto",
    name: "Zepto",
    category: "Quick commerce · India",
    color: "#7b2ff7",
    hint: "Indian quick-commerce app delivering groceries and essentials in minutes.",
    facts: [
      {
        question: "What is Zepto built to deliver, and how fast?",
        options: [
          "Groceries and essentials in minutes",
          "Restaurant meals in an hour",
          "Electronics in two days",
          "Furniture in a week",
        ],
        answer: 0,
        why: "Zepto describes itself as delivering groceries and everything else to your doorstep in minutes.",
        source: "https://play.google.com/store/apps/details?hl=en_US&id=com.zeptoconsumerapp",
      },
      {
        question: "Roughly how many products does Zepto's app listing say it delivers?",
        options: ["2,00,000+", "5,000", "50", "10 million"],
        answer: 0,
        why: "Zepto's Play Store listing says it delivers 2,00,000+ products.",
        source: "https://play.google.com/store/apps/details?hl=en_US&id=com.zeptoconsumerapp",
      },
    ],
    debate: {
      question: "Ten-minute delivery burns cash. What should Zepto prioritise?",
      positions: [
        {
          title: "Expand beyond groceries",
          reasoning: "Electronics and apparel raise basket size on the same delivery network.",
          tradeoff: "High-value inventory complicates dark-store economics and returns.",
        },
        {
          title: "Ads and private labels",
          reasoning: "Brand advertising and own-label products carry far higher margins than staples.",
          tradeoff: "Too many sponsored slots clutter the experience users came for.",
        },
        {
          title: "Density before geography",
          reasoning: "More orders per dark store in existing areas fixes unit economics directly.",
          tradeoff: "Slower city expansion cedes new markets to rivals.",
        },
      ],
    },
  },
  {
    id: "swiggy",
    name: "Swiggy",
    category: "Food delivery · India",
    color: "#fc8019",
    hint: "Indian food-delivery giant that also runs quick-commerce groceries.",
    facts: [
      {
        question: "What can you order on Swiggy today, per its own homepage?",
        options: [
          "Food and groceries",
          "Only restaurant food",
          "Only groceries",
          "Flights and hotels",
        ],
        answer: 0,
        why: "Swiggy's homepage pitch: 'Order Food & Groceries. Discover the best restaurants.'",
        source: "https://www.swiggy.com/",
      },
      {
        question: "What is Swiggy's quick-commerce grocery arm called?",
        options: ["Instamart", "Swiggy Fresh", "Bolt", "Genie"],
        answer: 0,
        why: "Instamart is Swiggy's grocery service, advertising delivery in minutes (its own page shows '11 MINS delivery').",
        source: "https://www.swiggy.com/instamart/",
      },
    ],
    debate: {
      question: "Food delivery is maturing. What should a Swiggy session become?",
      positions: [
        {
          title: "An everything store",
          reasoning: "Instamart groceries and essentials raise order frequency far beyond meals.",
          tradeoff: "Quick commerce burns cash against Zepto and Blinkit on every order.",
        },
        {
          title: "A going-out companion",
          reasoning: "Restaurant discovery and table bookings monetise demand without paying delivery fleets.",
          tradeoff: "It is a different business muscle than logistics.",
        },
        {
          title: "A profitable utility",
          reasoning: "Tighter costs on the core business prove the model to public markets.",
          tradeoff: "Slower investment hands the growth story to competitors.",
        },
      ],
    },
  },
  {
    id: "nykaa",
    name: "Nykaa",
    category: "Beauty retail · India",
    color: "#e80071",
    hint: "Indian beauty and personal-care retailer, online and in stores.",
    facts: [
      {
        question: "What category is Nykaa built on?",
        options: [
          "Beauty and personal care",
          "Consumer electronics",
          "Grocery staples",
          "Sportswear",
        ],
        answer: 0,
        why: "Nykaa describes itself as India's leading beauty and lifestyle company, carrying 4,000+ genuine brands.",
        source: "https://www.nykaa.com/who_are_we",
      },
      {
        question: "How does Nykaa describe its channel strategy?",
        options: [
          "Omnichannel - online plus physical stores",
          "Online only, forever",
          "Offline only after 2020",
          "Wholesale to salons only",
        ],
        answer: 0,
        why: "Nykaa's own page describes a seamless blend of online experiences and 276+ offline beauty destinations.",
        source: "https://www.nykaa.com/who_are_we",
      },
    ],
    debate: {
      question: "Quick-commerce apps now deliver lipstick in 10 minutes. What is Nykaa's moat?",
      positions: [
        {
          title: "Curation and content",
          reasoning: "Authentic brands, advice and discovery are things a 10-minute app cannot copy quickly.",
          tradeoff: "Content-led shopping is slower than a convenience purchase and hard to defend on price.",
        },
        {
          title: "Own brands",
          reasoning: "Nykaa's house brands carry better margins than retailing other people's products.",
          tradeoff: "Building brands takes capital, inventory risk and time.",
        },
        {
          title: "Physical stores",
          reasoning: "Try-before-you-buy keeps high-consideration beauty purchases with Nykaa.",
          tradeoff: "Real estate is a fixed cost that ecommerce economics never planned for.",
        },
      ],
    },
  },
];
