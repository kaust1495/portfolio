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
        question: "What does Duolingo's free tier include?",
        options: [
          "All core learning content, with ads",
          "Only one language, then you pay",
          "A 7-day trial, then you pay",
          "Lessons only, no practice tools",
        ],
        answer: 0,
        why: "Duolingo lists learning content in the free tier; the paid Super tier removes ads and adds extras.",
        source: "https://www.duolingo.com/super",
      },
      {
        question: "Which of these is Duolingo's paid subscription?",
        options: ["Super", "Duolingo Plus Ultra", "Owl Premium", "Lingua Pro"],
        answer: 0,
        why: "The paid tier is called Super Duolingo.",
        source: "https://www.duolingo.com/super",
      },
    ],
    debate: {
      question: "Where should Duolingo's next growth come from?",
      positions: [
        {
          title: "New subjects beyond language",
          reasoning: "The streak-and-lesson loop already works for music, maths and chess; the same engine teaches anything bite-sized.",
          tradeoff: "Each new subject is shallower than a specialist app, and the brand stops meaning 'language'.",
        },
        {
          title: "Monetise language learners harder",
          reasoning: "The proven payers are already here; more of the free loop can be gated behind Super and Max.",
          tradeoff: "More friction in the free tier pushes casual learners out before they ever convert.",
        },
        {
          title: "Double down on learning outcomes",
          reasoning: "Certified, measurable progress builds a durable brand and justifies price rises.",
          tradeoff: "Harder, more serious content can break the playful loop that drives daily retention.",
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
        question: "What does Notion's Free plan cost per seat?",
        options: ["$0", "$5", "$8", "$12"],
        answer: 0,
        why: "Notion's pricing page lists the Free plan at $0 per seat per month.",
        source: "https://www.notion.com/pricing",
      },
      {
        question: "Which plan does Notion position for small teams, and at what price?",
        options: ["Plus at $10 per seat/month", "Team at $25 per seat/month", "Pro at $4 per seat/month", "Startup at $50 flat/month"],
        answer: 0,
        why: "The pricing page lists Plus at $10 per seat per month 'for small teams and professionals'.",
        source: "https://www.notion.com/pricing",
      },
    ],
    debate: {
      question: "What is Notion's strongest strategic move from here?",
      positions: [
        {
          title: "Swallow more of the stack",
          reasoning: "Calendar, mail, sites and forms pull more daily work into one subscription and raise switching costs.",
          tradeoff: "Every added tool competes with a specialist that does that one job better.",
        },
        {
          title: "Make AI the paid differentiator",
          reasoning: "AI features justify higher tiers and are the clearest reason to upgrade today.",
          tradeoff: "AI inference costs eat margin, and every rival ships the same bullet points.",
        },
        {
          title: "Push harder into enterprise",
          reasoning: "Larger contracts, security features and admin controls grow revenue per customer.",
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
        question: "What does Figma's Starter plan cost?",
        options: ["Free", "$3 per seat/month", "$12 per seat/month", "$15 per seat/month"],
        answer: 0,
        why: "Figma's pricing page lists the Starter plan as Free.",
        source: "https://www.figma.com/pricing/",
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
      question: "Where should Figma grow beyond its designer core?",
      positions: [
        {
          title: "Broaden to every knowledge worker",
          reasoning: "Slides, Buzz and Sites put Figma in front of people who never open a design file.",
          tradeoff: "Each general-audience product dilutes the focus that won designers in the first place.",
        },
        {
          title: "Deepen design-to-code",
          reasoning: "Dev Mode and specs tighten the designer-developer handoff, where teams already pay.",
          tradeoff: "A smaller, professional audience caps how big the story gets.",
        },
        {
          title: "Monetise AI add-ons",
          reasoning: "AI add-ons on all plans create a new revenue line on top of seats.",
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
        question: "What does Zerodha charge for intraday and F&O trades?",
        options: [
          "Flat ₹20 or 0.03% per executed order, whichever is lower",
          "1% of trade value",
          "₹500 per month, unlimited trades",
          "Nothing - all trading is free",
        ],
        answer: 0,
        why: "The pricing page lists flat ₹20 or 0.03% (whichever is lower) per executed order on intraday and futures; options are a flat ₹20.",
        source: "https://zerodha.com/pricing",
      },
    ],
    debate: {
      question: "What keeps Zerodha's zero-brokerage delivery model sustainable?",
      positions: [
        {
          title: "Active traders fund the free investors",
          reasoning: "Intraday and F&O fees from frequent traders pay for the platform that delivery investors use free.",
          tradeoff: "Revenue leans on trading volumes and on regulations that keep tightening around derivatives.",
        },
        {
          title: "Extreme cost discipline",
          reasoning: "No ad spend and no sales army keeps the cost base low enough that ₹0 delivery still works.",
          tradeoff: "Low marketing spend hands louder rivals the top of the funnel.",
        },
        {
          title: "The product ecosystem keeps users in",
          reasoning: "Kite, Coin and Console make leaving inconvenient once a portfolio lives there.",
          tradeoff: "Every adjacent product adds surface area to maintain and secure.",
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
        question: "What does Spotify's free tier cost the listener?",
        options: ["Nothing - it is ad-supported", "Half the Premium price", "Free for students only", "One rupee for the first year"],
        answer: 0,
        why: "Spotify's support pages: basic functions such as playing music are totally free; Premium is the paid upgrade.",
        source: "https://support.spotify.com/us/article/what-is-spotify/",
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
      question: "Streaming music has thin margins. What is Spotify's best margin fix?",
      positions: [
        {
          title: "Own more of the content",
          reasoning: "Podcasts and audiobooks Spotify owns don't pay out per-stream royalties to labels.",
          tradeoff: "Exclusive content is an expensive bet, and hits are unpredictable.",
        },
        {
          title: "Raise prices and sell bundles",
          reasoning: "Higher tiers and bundles lift average revenue per user without new products.",
          tradeoff: "Price rises risk churn, especially in price-sensitive markets.",
        },
        {
          title: "Become the artist marketplace",
          reasoning: "Tools and promotion for artists, taking a cut, monetise the supply side instead of listeners.",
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
        question: "How much message history does Slack's free plan keep?",
        options: ["90 days", "Unlimited", "10,000 messages", "One year"],
        answer: 0,
        why: "Slack's pricing page lists the free plan with 90 days of message history.",
        source: "https://slack.com/pricing",
      },
      {
        question: "How many apps can a free Slack workspace connect?",
        options: ["Up to 10", "Unlimited", "3", "None - integrations are paid only"],
        answer: 0,
        why: "The free plan includes up to 10 apps.",
        source: "https://slack.com/pricing",
      },
    ],
    debate: {
      question: "Is the 90-day history wall on Slack's free plan good strategy?",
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
      question: "Ten-minute delivery burns cash. What is Zepto's best path to profit?",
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
      question: "Food delivery growth is maturing. Where is Swiggy's next leg?",
      positions: [
        {
          title: "Quick commerce via Instamart",
          reasoning: "Groceries and essentials raise order frequency far beyond meals.",
          tradeoff: "Quick commerce burns cash against Zepto and Blinkit on every order.",
        },
        {
          title: "Dining out and experiences",
          reasoning: "Restaurant discovery and table bookings monetise demand without paying delivery fleets.",
          tradeoff: "It is a different business muscle than logistics.",
        },
        {
          title: "Profitability discipline",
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
