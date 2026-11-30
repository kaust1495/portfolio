/* ------------------------------------------------------------------ *
 * Keep It Alive — run a small SaaS for twelve months.
 *
 * The economics are explicit and shared with scripts/sim-keepalive.mjs:
 * every cash movement appears as a labelled ledger line, every failure
 * names the decisions behind it, no single month kills a healthy run,
 * and no option is a trap (the sim checks each one wins somewhere).
 *
 * The scenario situations are original design material, not claims
 * about what real companies did. Choices are possible approaches with
 * trade-offs, not attributed opinions.
 *
 * Model assumptions (a simplified, deterministic teaching model - not a
 * forecast of any real business):
 *   - infrastructure costs $2 per customer per month, plus a base bill;
 *   - salaries are fixed; each teammate supports ~400 customers well,
 *     so support cost arrives as a hiring step, not a per-customer fee;
 *   - there is no single "unit cost": unit economics below are reported
 *     as marginal cost, fixed costs, contribution and break-even;
 *   - signups and churn are deterministic given the choices; no
 *     investors, no taxes, no surprises beyond the cards.
 * ------------------------------------------------------------------ */

export type BizEffect = {
  text: string; // the visible cause, shown in the ledger
  cash?: number; // one-time cash delta
  customers?: number; // one-time customer delta
  price?: number; // set the monthly price
  priceDelta?: number; // relative price change
  staff?: number; // team-size delta
  morale?: number; // morale delta (0-100)
  monthlyCash?: number; // persistent monthly cash delta (salary, marketing)
  monthlySignups?: number; // persistent monthly signup delta
  churnPct?: number; // persistent churn change, in percentage points
};

export type BizChoice = {
  id: string;
  label: string;
  pitch: string; // possible-approach reasoning, not an attributed view
  tags: string[]; // policy hooks: spend, hire, discount, below-cost, reckless, steady, fix, restore-morale, invest
  effects: BizEffect[];
};

export type Scenario = {
  id: string;
  title: string;
  short: string; // the founder's one-or-two-line version, spoken in the bubble
  situation: string;
  theme: "pricing" | "hiring" | "customers" | "cash" | "competitor" | "product" | "team";
  choices: BizChoice[];
};

export type BizModifier = {
  text: string;
  monthlyCash: number;
  monthlySignups: number;
  churnPct: number;
};

export type BizState = {
  cash: number;
  customers: number;
  price: number;
  staff: number;
  morale: number;
  mods: BizModifier[];
};

export type LedgerLine = { text: string; cash?: number };

export type DecisionRecord = {
  month: number;
  scenarioTitle: string;
  choiceLabel: string;
  netCash: number; // cash delta across the whole month, choice included
};

/* --- tuning constants --------------------------------------------- */

export const START = {
  cash: 55000,
  customers: 500,
  price: 25,
  staff: 2,
  morale: 70,
} as const;

export const SALARY = 4500; // per team member per month
export const SUPPORT_CAPACITY = 400; // customers one team member can support well
export const INFRA_BASE = 1200;
export const INFRA_PER_CUSTOMER = 2;
export const BASE_SIGNUPS = 30;
export const BASE_CHURN_PCT = 4;
export const OVERLOAD_CHURN = 3; // extra churn points when support is overloaded
export const OVERLOAD_MORALE = -4;
export const OVERFLOW_COST = 3; // $ per customer over support capacity, per month (contractors)
export const RUNWAY_SCARE_MORALE = -6; // when cash falls under one month of costs
export const MONTHS = 12;

/* --- the monthly focus allocation ------------------------------------
 * The player's direct manipulation: each month the team's attention is
 * split across growth, care (support) and craft (quality), summing to
 * 100. The allocation is the month's acquisition mechanism - it REPLACES
 * the flat base signups when provided - so a month with no growth focus
 * has no acquisition. tickMonth without an allocation keeps the legacy
 * flat base exactly, so every pre-allocation sim run is unchanged.
 */
export type Allocation = { growth: number; care: number; craft: number };

export const ALLOC_SIGNUPS_PER_POINT = 0.6; // 50 growth = the old base of 30; 100 = 60
export const ALLOC_CARE_CAPACITY_PER_POINT = 0.005; // 100 care = +50% support capacity
export const ALLOC_CRAFT_CHURN_PER_POINT = -0.02; // 100 craft = -2 churn points
export const DEFAULT_ALLOCATION: Allocation = { growth: 50, care: 25, craft: 25 };

// Clamp to [0,100] and force the sum to 100. All-zero input falls back
// to the default split. Pure; used by the slider UI and tested directly.
export function normalizeAllocation(a: Allocation): Allocation {
  const clamp = (v: number) => Math.min(100, Math.max(0, Math.round(v)));
  let g = clamp(a.growth);
  let c = clamp(a.care);
  let q = clamp(a.craft);
  const sum = g + c + q;
  if (sum === 0) return { ...DEFAULT_ALLOCATION };
  if (sum === 100) return { growth: g, care: c, craft: q };
  const scale = 100 / sum;
  g = Math.floor(g * scale);
  c = Math.floor(c * scale);
  q = Math.floor(q * scale);
  let remainder = 100 - (g + c + q);
  const parts: [keyof Allocation, number][] = [
    ["growth", g],
    ["care", c],
    ["craft", q],
  ];
  parts.sort((x, y) => y[1] - x[1]);
  const out: Allocation = { growth: g, care: c, craft: q };
  for (let i = 0; remainder > 0; i = (i + 1) % 3, remainder--) {
    out[parts[i][0]] += 1;
  }
  return out;
}

/* --- derived numbers ---------------------------------------------- */

export function supportLoad(s: BizState): number {
  return s.customers / (s.staff * SUPPORT_CAPACITY);
}

// Costs as a positive number, including committed negative monthly modifiers.
export function monthlyBurn(s: BizState): number {
  const costs =
    s.staff * SALARY +
    INFRA_BASE +
    INFRA_PER_CUSTOMER * s.customers -
    s.mods.reduce((sum, m) => sum + Math.min(0, m.monthlyCash), 0);
  const revenue = s.customers * s.price + s.mods.reduce((sum, m) => sum + Math.max(0, m.monthlyCash), 0);
  return Math.max(0, costs - revenue);
}

// Marginal monthly cost of one more customer (infrastructure only;
// support arrives as a hiring step, not a per-customer fee).
export function marginalCost(): number {
  return INFRA_PER_CUSTOMER;
}

// Fixed monthly costs: salaries, base infrastructure, and committed
// monthly modifiers (marketing, deals). Does not scale with customers.
export function fixedMonthly(s: BizState): number {
  return (
    s.staff * SALARY +
    INFRA_BASE -
    s.mods.reduce((sum, m) => sum + Math.min(0, m.monthlyCash), 0)
  );
}

// What one customer contributes toward fixed costs each month.
export function contributionPerCustomer(s: BizState): number {
  return s.price - INFRA_PER_CUSTOMER;
}

// Customers needed for revenue to cover marginal + fixed costs.
export function breakEvenCustomers(s: BizState): number {
  const c = contributionPerCustomer(s);
  if (c <= 0) return Infinity;
  return Math.ceil(fixedMonthly(s) / c);
}

export function initialState(): BizState {
  return { cash: START.cash, customers: START.customers, price: START.price, staff: START.staff, morale: START.morale, mods: [] };
}

/* --- the deck ------------------------------------------------------ */

export const FIRST_SCENARIO: Scenario = {
  id: "competitor-launch",
  title: "The competitor launch",
  theme: "competitor",
  short: "A funded rival just launched at half our price. Users are asking: do we match them?",
  situation:
    "Month one. A funded competitor just launched at $12 a month - half your price. Users are asking whether you will match. Your fixed costs are almost all salaries; each extra customer costs only a little infrastructure to serve. The street and the numbers above are live, including the break-even point at your current price.",
  choices: [
    {
      id: "hold",
      label: "Hold at $25 and sharpen the pitch",
      pitch: "Possible approach: your users chose you at $25 - a price cut says the product was overpriced yesterday.",
      tags: ["steady"],
      effects: [{ text: "Held the price. No immediate change.", morale: 2 }],
    },
    {
      id: "match",
      label: "Match them at $12",
      pitch: "Possible approach: stop the bleeding now and win on volume.",
      tags: ["reckless", "discount", "below-cost"],
      effects: [
        { text: "Price cut to $12. Watch the break-even line jump: each customer now contributes far less toward fixed costs.", price: 12 },
        { text: "Switchers and deal-hunters arrive: +150 customers.", customers: 150 },
        { text: "The low price keeps pulling deal-hunters: +25 signups a month.", monthlySignups: 25 },
        { text: "The price war poaches wavering users: +1 churn point.", churnPct: 1 },
      ],
    },
    {
      id: "free-tier",
      label: "Add a free tier with limits",
      pitch: "Possible approach: let people start free and upgrade when they hit the limits, instead of cutting the paid price.",
      tags: ["invest", "growth"],
      effects: [
        { text: "Free tier brings a wider funnel: +45 signups a month.", monthlySignups: 45 },
        { text: "Free users still need support: +1 churn point.", churnPct: 1 },
        { text: "Extra infra for free users: -$800/month.", monthlyCash: -800 },
      ],
    },
  ],
};

export const LAST_SCENARIO: Scenario = {
  id: "year-end",
  title: "The year-end review",
  theme: "team",
  short: "Year one is done. The team is gathered - what do I tell them next year looks like?",
  situation:
    "Twelve months in. The team gathers to hear the plan for next year. Whatever you say, they will hold you to it.",
  choices: [
    {
      id: "core",
      label: "Double down on the core product",
      pitch: "Possible approach: the users who stayed did so for the core workflow - make it undeniable.",
      tags: ["steady"],
      effects: [{ text: "A clear, narrow plan. The team knows what Monday looks like.", morale: 5 }],
    },
    {
      id: "expand",
      label: "Expand into a new segment",
      pitch: "Possible approach: the core is stable enough to fund a second act.",
      tags: ["reckless", "invest", "growth"],
      effects: [
        { text: "New-segment push: -$3,000/month in marketing.", monthlyCash: -3000 },
        { text: "New segment starts converting: +40 signups a month.", monthlySignups: 40 },
      ],
    },
    {
      id: "foundations",
      label: "Slow down and fix the foundations",
      pitch: "Possible approach: a year of growth leaves cracks - churn compounds faster than features ship.",
      tags: ["fix"],
      effects: [
        { text: "A quarter of maintenance: -1 churn point.", churnPct: -1 },
        { text: "The team gets to breathe: +4 morale.", morale: 4 },
      ],
    },
  ],
};

// The middle deck. Each run draws a seeded subset, so the order - and
// some of the situations - change between games.
export const SCENARIO_POOL: Scenario[] = [
  {
    id: "support-surge",
    title: "The support queue",
    theme: "hiring",
    short: "Tickets doubled overnight. Users wait two days for an answer.",
    situation:
      "Support tickets doubled. Users wait two days for answers, and the replies they do get are rushed. One team member supports about 400 customers well.",
    choices: [
      {
        id: "hire-support",
        label: "Hire a support teammate",
        pitch: "Possible approach: unanswered users churn; a hire is cheaper than replacing them.",
        tags: ["hire", "reckless", "spend"],
        effects: [
          { text: "New teammate: -$4,500/month in salary.", staff: 1, monthlyCash: -4500 },
          { text: "Users get real answers again: +3 morale.", morale: 3 },
        ],
      },
      {
        id: "macros",
        label: "Write better help docs and macros",
        pitch: "Possible approach: most tickets repeat - answer the top ten once, publicly.",
        tags: ["steady", "fix"],
        effects: [
          { text: "A week of writing: -$1,000 in contractor help.", cash: -1000 },
          { text: "Fewer repeat tickets: -1 churn point.", churnPct: -1 },
        ],
      },
      {
        id: "ignore-queue",
        label: "Let the queue grow",
        pitch: "Possible approach: survive the month and catch up later - if users wait that long.",
        tags: ["defer"],
        effects: [{ text: "Silence in the inbox: -5 morale, and users notice.", morale: -5, churnPct: 2 }],
      },
    ],
  },
  {
    id: "growth-consultant",
    title: "The growth consultant",
    theme: "cash",
    short: "A consultant promises 90 signups a month for $5,000 a month. Sign the contract?",
    situation:
      "A consultant promises 90 signups a month for $5,000 a month, paid ads on lookalike audiences. You would be committed for at least a quarter.",
    choices: [
      {
        id: "sign-ads",
        label: "Sign the contract",
        pitch: "Possible approach: growth now compounds - every month you wait, the funnel starts smaller.",
        tags: ["reckless", "invest", "spend", "growth"],
        effects: [
          { text: "Paid acquisition: -$5,000/month.", monthlyCash: -5000 },
          { text: "The ads deliver: +90 signups a month.", monthlySignups: 90 },
        ],
      },
      {
        id: "experiment",
        label: "Run a $2,000 one-month experiment",
        pitch: "Possible approach: test the channel before committing the runway.",
        tags: ["steady", "invest"],
        effects: [
          { text: "One month of test ads: -$2,000.", cash: -2000 },
          { text: "The test converts: +40 customers this month.", customers: 40 },
        ],
      },
      {
        id: "decline-ads",
        label: "Pass, and improve activation instead",
        pitch: "Possible approach: paid signups into a leaky funnel are rented, not grown.",
        tags: ["fix"],
        effects: [
          { text: "Onboarding polish instead: -$1,500.", cash: -1500 },
          { text: "More trials finish setup: +12 signups a month.", monthlySignups: 12 },
        ],
      },
    ],
  },
  {
    id: "export-bug",
    title: "The export bug",
    theme: "product",
    short: "A bug corrupted exports for 30 customers. Three posted about it - loudly, and rightly.",
    situation:
      "A bug corrupted report exports for 30 customers. Three of them posted about it. They are loud, and they are right.",
    choices: [
      {
        id: "fix-now",
        label: "Drop everything and fix it today",
        pitch: "Possible approach: trust is the product - a same-day fix turns angry users into witnesses for you.",
        tags: ["fix", "steady"],
        effects: [
          { text: "Emergency fix and verification: -$3,000 in contract help.", cash: -3000 },
          { text: "Users see you own it: -2 churn points.", churnPct: -2 },
          { text: "The team pulls together: +3 morale.", morale: 3 },
        ],
      },
      {
        id: "free-month",
        label: "Apologise with a free month for everyone",
        pitch: "Possible approach: a gesture buys goodwill while you schedule the fix.",
        tags: ["reckless", "discount", "spend"],
        effects: [
          { text: "A free month for all: -$12,500 in credits.", cash: -12500 },
          { text: "The bug ships next sprint anyway: +1 churn point meanwhile.", churnPct: 1 },
        ],
      },
      {
        id: "quiet-patch",
        label: "Patch it quietly next sprint",
        pitch: "Possible approach: the roadmap was already set; one more sprint is not a scandal.",
        tags: ["defer"],
        effects: [{ text: "Thirty customers wait a month: +2 churn points.", churnPct: 2, morale: -2 }],
      },
    ],
  },
  {
    id: "anchor-discount",
    title: "The anchor customer",
    theme: "cash",
    short: "Our $2,000-a-month customer wants 40% off to renew.",
    situation:
      "One of your largest customers pays $2,000 a month. Their renewal is due, and procurement wants 40% off.",
    choices: [
      {
        id: "give-discount",
        label: "Give them 40% off",
        pitch: "Possible approach: a discounted renewal beats a churned logo.",
        tags: ["reckless", "discount"],
        effects: [
          { text: "Renewal at 40% off: revenue from them drops to $1,200/month.", monthlyCash: -800 },
          { text: "Word gets around that discounts are available: +1 churn point.", churnPct: 1 },
        ],
      },
      {
        id: "hold-price",
        label: "Hold the price and risk the churn",
        pitch: "Possible approach: a business this size cannot let one customer set its prices.",
        tags: ["steady"],
        effects: [
          { text: "They churn: -$2,000/month in revenue.", monthlyCash: -2000 },
          { text: "Pricing integrity holds: +2 morale.", morale: 2 },
        ],
      },
      {
        id: "annual-prepay",
        label: "Offer annual prepay at 15% off",
        pitch: "Possible approach: trade a smaller discount for cash up front and a year of commitment.",
        tags: ["invest"],
        effects: [
          { text: "They prepay a year at 15% off: +$20,400 cash now.", cash: 20400 },
          { text: "The discount costs $300/month in recognised revenue.", monthlyCash: -300 },
        ],
      },
    ],
  },
  {
    id: "infra-bill",
    title: "The infrastructure bill",
    theme: "cash",
    short: "Next month's infra bill doubles. Usage outgrew the queries.",
    situation:
      "Your provider warns that next month's bill will double - usage grew faster than your queries were written for.",
    choices: [
      {
        id: "optimise",
        label: "Spend a sprint optimising queries",
        pitch: "Possible approach: the bill is a symptom; the queries are the disease.",
        tags: ["fix", "steady"],
        effects: [{ text: "A sprint of optimisation: -$4,000 in engineering time.", cash: -4000 }],
      },
      {
        id: "pay-bill",
        label: "Just pay it",
        pitch: "Possible approach: engineering time is for features, not plumbing.",
        tags: ["reckless", "spend"],
        effects: [{ text: "The doubled bill becomes permanent: -$1,500/month.", monthlyCash: -1500 }],
      },
      {
        id: "migrate",
        label: "Migrate to a cheaper provider",
        pitch: "Possible approach: same workload, half the price - if the migration goes cleanly.",
        tags: ["defer"],
        effects: [
          { text: "Migration weekend: -$2,000 and some downtime.", cash: -2000, churnPct: 1 },
          { text: "The new provider is cheaper: +$600/month saved.", monthlyCash: 600 },
        ],
      },
    ],
  },
  {
    id: "onboarding-churn",
    title: "The leaky onboarding",
    theme: "customers",
    short: "40% of new users never finish setup. Power users want an API. Engineering can build one thing.",
    situation:
      "Signups are steady, but 40% of new users never finish setup. Meanwhile, your power users keep asking for API access. Engineering can do one thing next.",
    choices: [
      {
        id: "fix-onboarding",
        label: "Fix the onboarding first",
        pitch: "Possible approach: users who never start never pay - the leak is upstream of everything.",
        tags: ["fix", "steady"],
        effects: [
          { text: "Setup flow rebuilt: -$3,000.", cash: -3000 },
          { text: "More new users reach the aha moment: +15 signups a month, -1.5 churn points.", monthlySignups: 15, churnPct: -1.5 },
        ],
      },
      {
        id: "build-api",
        label: "Build the API for power users",
        pitch: "Possible approach: power users pay the most and churn the least - feed them first.",
        tags: ["invest", "growth"],
        effects: [
          { text: "API shipped: -$5,000.", cash: -5000 },
          { text: "Integrations bring a new segment: +35 signups a month.", monthlySignups: 35 },
          { text: "Onboarding still leaks: +0.5 churn points.", churnPct: 0.5 },
        ],
      },
      {
        id: "both-slowly",
        label: "Do both, slowly",
        pitch: "Possible approach: half-speed on two fronts beats a hard no to either group.",
        tags: ["reckless", "spend"],
        effects: [
          { text: "Two parallel projects: -$6,000.", cash: -6000 },
          { text: "Slow progress on both: +8 signups a month, -0.5 churn points.", monthlySignups: 8, churnPct: -0.5 },
          { text: "Context-switching wears the team: -3 morale.", morale: -3 },
        ],
      },
    ],
  },
  {
    id: "ai-feature",
    title: "The AI question",
    theme: "competitor",
    short: "Three rivals shipped AI features. Users keep asking where ours is.",
    situation:
      "Three competitors shipped AI features this quarter. Users are asking where yours is. You are not sure the product needs one.",
    choices: [
      {
        id: "ship-ai",
        label: "Ship an AI assistant",
        pitch: "Possible approach: the market has decided AI is table stakes - meet it before the story writes itself.",
        tags: ["reckless", "spend", "growth"],
        effects: [
          { text: "Build and launch: -$7,000.", cash: -7000 },
          { text: "Model costs: -$800/month.", monthlyCash: -800 },
          { text: "Launch coverage: +40 signups a month.", monthlySignups: 40 },
        ],
      },
      {
        id: "interview-churned",
        label: "Interview churned users first",
        pitch: "Possible approach: build what leaving users actually left for, not what competitors announced.",
        tags: ["fix", "steady"],
        effects: [
          { text: "Ten interviews and a targeted fix: -$500.", cash: -500 },
          { text: "You fix the real complaint: -2 churn points.", churnPct: -2 },
        ],
      },
      {
        id: "polish-core",
        label: "Polish the core workflow",
        pitch: "Possible approach: a faster core beats a gimmick - your users open this app every day.",
        tags: ["steady"],
        effects: [
          { text: "Performance and polish: -$2,000.", cash: -2000 },
          { text: "Daily users feel the difference: -1 churn point.", churnPct: -1 },
          { text: "Pride in the craft: +2 morale.", morale: 2 },
        ],
      },
    ],
  },
  {
    id: "price-raise",
    title: "The pricing page",
    theme: "pricing",
    short: "Costs outgrew the price we set a year ago. Finance is nervous.",
    situation:
      "Costs are up and you have not touched pricing in a year. Finance says the current price no longer covers where costs are heading.",
    choices: [
      {
        id: "raise-all",
        label: "Raise to $30 for everyone",
        pitch: "Possible approach: honest pricing funds the product your customers rely on.",
        tags: ["invest"],
        effects: [
          { text: "Price rises to $30.", price: 30 },
          { text: "A few customers balk at the email: +1 churn point.", churnPct: 1 },
        ],
      },
      {
        id: "leave-price",
        label: "Leave pricing alone",
        pitch: "Possible approach: stability is a feature while competitors churn their users with changes.",
        tags: ["steady"],
        effects: [{ text: "No pricing email. Users notice the calm: +1 morale.", morale: 1 }],
      },
      {
        id: "cut-price",
        label: "Cut $5 off the price to accelerate growth",
        pitch: "Possible approach: cheaper is an easier yes - make it up on volume.",
        tags: ["reckless", "discount"],
        effects: [
          { text: "Price cut by $5.", priceDelta: -5 },
          { text: "A burst of signups: +60 customers.", customers: 60 },
        ],
      },
    ],
  },
  {
    id: "senior-hire",
    title: "The engineering hire",
    theme: "hiring",
    short: "One senior engineer at $8k, or two juniors at $3k each? Shipping is the bottleneck.",
    situation:
      "A senior engineer is available at $8,000 a month. Two junior engineers would cost $3,000 each. Shipping speed is your bottleneck.",
    choices: [
      {
        id: "hire-senior",
        label: "Hire the senior engineer",
        pitch: "Possible approach: one senior ships what three juniors plan.",
        tags: ["reckless", "hire", "spend", "invest"],
        effects: [
          { text: "Senior salary: -$8,000/month.", staff: 1, monthlyCash: -8000 },
          { text: "Velocity jumps: +20 signups a month from faster shipping.", monthlySignups: 20 },
          { text: "The team levels up: +3 morale.", morale: 3 },
        ],
      },
      {
        id: "hire-juniors",
        label: "Hire two juniors",
        pitch: "Possible approach: two sets of hands, and you grow your own seniors.",
        tags: ["hire", "invest"],
        effects: [
          { text: "Two salaries: -$6,000/month.", staff: 2, monthlyCash: -6000 },
          { text: "More hands, slower start: +10 signups a month.", monthlySignups: 10 },
          { text: "Mentoring load: -2 morale.", morale: -2 },
        ],
      },
      {
        id: "stay-lean",
        label: "Stay lean",
        pitch: "Possible approach: headcount is the hardest cost to unwind.",
        tags: ["steady"],
        effects: [{ text: "No new payroll. The roadmap stays honest: +1 morale.", morale: 1 }],
      },
    ],
  },
  {
    id: "burnout",
    title: "The quiet standups",
    theme: "team",
    short: "Two months of crunch. Cameras stay off. One engineer is interviewing elsewhere.",
    situation:
      "Two months of crunch. Cameras stay off in standups. One engineer has started interviewing elsewhere, and others can tell.",
    choices: [
      {
        id: "week-off",
        label: "Give everyone a week off",
        pitch: "Possible approach: tired people write bugs; a rested team ships faster next month.",
        tags: ["restore-morale", "fix"],
        effects: [
          { text: "Contractors cover the week: -$2,000.", cash: -2000 },
          { text: "The team comes back human: +12 morale.", morale: 12 },
        ],
      },
      {
        id: "bonus",
        label: "Pay a bonus instead",
        pitch: "Possible approach: cash recognises the grind without stopping the roadmap.",
        tags: ["reckless", "spend", "restore-morale"],
        effects: [
          { text: "Bonuses paid: -$6,000.", cash: -6000 },
          { text: "Appreciated, briefly: +6 morale.", morale: 6 },
        ],
      },
      {
        id: "push-through",
        label: "Push through to the launch",
        pitch: "Possible approach: the launch is close; rest after it ships.",
        tags: ["defer"],
        effects: [
          { text: "The launch ships: +30 customers this month.", customers: 30 },
          { text: "The team pays for it: -15 morale.", morale: -15 },
        ],
      },
    ],
  },
  {
    id: "enterprise-deal",
    title: "The enterprise deal",
    theme: "cash",
    short: "An enterprise prospect offers $3,000 a month - once we're SOC 2. That's $10k and two months.",
    situation:
      "An enterprise prospect offers $3,000 a month, but needs SOC 2 compliance first: about $10,000 and two months of engineering attention.",
    choices: [
      {
        id: "take-deal",
        label: "Take the deal and buy SOC 2",
        pitch: "Possible approach: one enterprise logo derisks the whole revenue base.",
        tags: ["reckless", "invest", "spend"],
        effects: [
          { text: "SOC 2 audit and tooling: -$10,000.", cash: -10000 },
          { text: "The contract starts: +$3,000/month.", monthlyCash: 3000 },
          { text: "Compliance work displaces features: -2 morale.", morale: -2 },
        ],
      },
      {
        id: "stay-selfserve",
        label: "Decline and stay self-serve",
        pitch: "Possible approach: enterprise processes change a product's priorities; yours are working.",
        tags: ["steady"],
        effects: [{ text: "Focus kept: +1 morale.", morale: 1 }],
      },
      {
        id: "prepay-deal",
        label: "Ask for annual prepay to fund the audit",
        pitch: "Possible approach: if they want compliance, their cash can pay for it.",
        tags: ["invest"],
        effects: [
          { text: "They prepay $26,000; the audit takes $10,000 of it.", cash: 16000 },
          { text: "The contract starts: +$3,000/month.", monthlyCash: 3000 },
          { text: "Compliance work displaces features: -2 morale.", morale: -2 },
        ],
      },
    ],
  },
  {
    id: "viral-complaint",
    title: "The viral complaint",
    theme: "customers",
    short: "A post calling our support slow hit the front page. Signups dipped overnight.",
    situation:
      "A post calling your support slow just hit the front page of a forum your customers read. Signups dipped overnight.",
    choices: [
      {
        id: "public-response",
        label: "Respond publicly and fix the backlog",
        pitch: "Possible approach: the audience watching the complaint is the audience watching the reply.",
        tags: ["fix", "invest"],
        effects: [
          { text: "Overtime and a public response: -$2,500.", cash: -2500 },
          { text: "The response lands: -1 churn point, +10 signups a month.", churnPct: -1, monthlySignups: 10 },
        ],
      },
      {
        id: "quiet-backlog",
        label: "Fix the backlog quietly",
        pitch: "Possible approach: forums move on in a day; a fixed queue is permanent.",
        tags: ["steady", "fix"],
        effects: [
          { text: "Overtime: -$1,000.", cash: -1000 },
          { text: "The queue empties: -0.5 churn points.", churnPct: -0.5 },
        ],
      },
      {
        id: "ignore-post",
        label: "Ignore it",
        pitch: "Possible approach: feeding a thread keeps it alive.",
        tags: ["defer", "reckless"],
        effects: [{ text: "The screenshot keeps circulating: -15 signups a month.", monthlySignups: -15 }],
      },
    ],
  },
  {
    id: "channel-partner",
    title: "The marketplace offer",
    theme: "cash",
    short: "A big marketplace will feature us - for 25% of referred revenue, forever.",
    situation:
      "A big marketplace will feature your app for 25% of the revenue from every user it refers, forever.",
    choices: [
      {
        id: "accept-partner",
        label: "Accept the 25% rev-share",
        pitch: "Possible approach: distribution you cannot build yourself is worth a margin.",
        tags: ["reckless", "growth"],
        effects: [
          { text: "Referred users arrive: +50 signups a month.", monthlySignups: 50 },
          { text: "The marketplace takes its cut: -$600/month and growing.", monthlyCash: -600 },
        ],
      },
      {
        id: "decline-partner",
        label: "Decline",
        pitch: "Possible approach: 25% forever is a tax on your own growth.",
        tags: ["steady"],
        effects: [{ text: "Full margin kept on every user: +1 morale.", morale: 1 }],
      },
      {
        id: "negotiate-partner",
        label: "Negotiate to 15%, first year only",
        pitch: "Possible approach: take the distribution, cap the tax.",
        tags: ["invest"],
        effects: [
          { text: "Legal fees for the custom terms: -$4,000.", cash: -4000 },
          { text: "Referred users arrive: +50 signups a month.", monthlySignups: 50 },
          { text: "The smaller cut: -$350/month.", monthlyCash: -350 },
        ],
      },
    ],
  },
  {
    id: "annual-plan",
    title: "The annual plan",
    theme: "pricing",
    short: "Half our customers would prepay a year for a discount.",
    situation:
      "Half your customers say they would prepay a year for a discount. Prepay pulls cash forward but locks the price in.",
    choices: [
      {
        id: "annual-2free",
        label: "Launch annual billing at two months free",
        pitch: "Possible approach: cash now funds the year; committed users churn less.",
        tags: ["invest"],
        effects: [
          { text: "50 customers prepay a year: +$12,500 cash now.", cash: 12500 },
          { text: "The discount costs $1,000/month in recognised revenue.", monthlyCash: -1000 },
          { text: "Annual users stay longer: -1 churn point.", churnPct: -1 },
        ],
      },
      {
        id: "stay-monthly",
        label: "Stay monthly",
        pitch: "Possible approach: monthly pricing keeps every future price change available.",
        tags: ["steady"],
        effects: [{ text: "No discount given away: +1 morale.", morale: 1 }],
      },
      {
        id: "annual-40",
        label: "Offer 40% off annual to maximise uptake",
        pitch: "Possible approach: a big cash pile now beats margin later.",
        tags: ["reckless", "discount"],
        effects: [
          { text: "90 customers prepay at 40% off: +$16,200 cash now.", cash: 16200 },
          { text: "The deep discount costs $1,800/month in recognised revenue.", monthlyCash: -1800 },
        ],
      },
    ],
  },
  {
    id: "free-credits",
    title: "The credit request",
    theme: "customers",
    short: "A creator with 200k followers hit a rough edge and wants a free account before reviewing us.",
    situation:
      "A popular creator with 200k followers tried the app, hit a rough edge, and asked for a free account before posting a review.",
    choices: [
      {
        id: "fix-edge",
        label: "Fix the rough edge first, then invite them back",
        pitch: "Possible approach: the review you want is of the product you meant to ship.",
        tags: ["fix", "steady"],
        effects: [
          { text: "Polish the flow: -$1,500.", cash: -1500 },
          { text: "The review is honest and warm: +25 customers.", customers: 25 },
        ],
      },
      {
        id: "comp-account",
        label: "Comp the account immediately",
        pitch: "Possible approach: a post to 200k followers is worth more than $25.",
        tags: ["reckless", "discount"],
        effects: [
          { text: "The post goes out with the rough edge in it: +20 customers, +1 churn point.", customers: 20, churnPct: 1 },
        ],
      },
      {
        id: "decline-creator",
        label: "Decline politely",
        pitch: "Possible approach: the product speaks for itself, and free-for-posts is a precedent.",
        tags: ["defer"],
        effects: [{ text: "No post. The team agrees with the call: +1 morale.", morale: 1 }],
      },
    ],
  },
];

/* --- deck dealing (seeded) ----------------------------------------- */

// mulberry32: small deterministic PRNG so a game, and the sim, can share a seed.
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function dealDeck(seed: number): Scenario[] {
  const rand = mulberry32(seed);
  const pool = [...SCENARIO_POOL];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return [FIRST_SCENARIO, ...pool.slice(0, MONTHS - 2), LAST_SCENARIO];
}

/* --- the monthly turn ---------------------------------------------- */

export type MonthResult = {
  state: BizState;
  lines: LedgerLine[];
  failed: "cash" | "morale" | null;
};

export function applyChoice(s: BizState, choice: BizChoice): { state: BizState; lines: LedgerLine[] } {
  const next: BizState = { ...s, mods: [...s.mods] };
  const lines: LedgerLine[] = [];
  for (const fx of choice.effects) {
    if (fx.cash) next.cash += fx.cash;
    if (fx.customers) next.customers = Math.max(0, next.customers + fx.customers);
    if (fx.price) next.price = fx.price;
    if (fx.priceDelta) next.price = Math.max(1, next.price + fx.priceDelta);
    if (fx.staff) next.staff = Math.max(1, next.staff + fx.staff);
    if (fx.morale) next.morale = Math.min(100, Math.max(0, next.morale + fx.morale));
    if (fx.monthlyCash || fx.monthlySignups || fx.churnPct) {
      next.mods.push({
        text: fx.text,
        monthlyCash: fx.monthlyCash ?? 0,
        monthlySignups: fx.monthlySignups ?? 0,
        churnPct: fx.churnPct ?? 0,
      });
    }
    lines.push({ text: fx.text, cash: fx.cash });
  }
  return { state: next, lines };
}

// The deterministic month, computed once and shared by tickMonth (which
// builds state + ledger from it) and forecastMonth (which shows it to the
// player before the month runs). Pure: never mutates its input.
export type MonthProjection = {
  signups: number;
  churnPct: number;
  churned: number;
  customersAfter: number;
  overloaded: boolean;
  overflowCost: number;
  careAbsorbedOverload: boolean;
  revenue: number;
  infra: number;
  salaries: number;
  modsCash: number;
  cashDelta: number;
  runwayScare: boolean;
  moraleDelta: number;
  failed: "cash" | "morale" | null;
};

export function projectMonth(s: BizState, allocation?: Allocation): MonthProjection {
  const capacity = s.staff * SUPPORT_CAPACITY * (allocation ? 1 + allocation.care * ALLOC_CARE_CAPACITY_PER_POINT : 1);
  const overloaded = s.customers > capacity;
  const careAbsorbedOverload = !!allocation && s.customers > s.staff * SUPPORT_CAPACITY && !overloaded;
  const churnFromMods = s.mods.reduce((sum, m) => sum + m.churnPct, 0);
  let churnPct = BASE_CHURN_PCT + churnFromMods + (allocation ? allocation.craft * ALLOC_CRAFT_CHURN_PER_POINT : 0);
  let overflowCost = 0;
  let moraleDelta = 0;
  if (overloaded) {
    churnPct += OVERLOAD_CHURN;
    moraleDelta += OVERLOAD_MORALE;
    overflowCost = Math.round((s.customers - capacity) * OVERFLOW_COST);
  }
  churnPct = Math.max(0.5, churnPct);

  const signups = Math.max(
    0,
    (allocation ? Math.round(allocation.growth * ALLOC_SIGNUPS_PER_POINT) : BASE_SIGNUPS) +
      s.mods.reduce((sum, m) => sum + m.monthlySignups, 0),
  );
  const churned = Math.min(s.customers, Math.round((s.customers * churnPct) / 100));
  const customersAfter = s.customers + signups - churned;

  const revenue = customersAfter * s.price;
  const infra = INFRA_BASE + INFRA_PER_CUSTOMER * customersAfter;
  const salaries = s.staff * SALARY;
  const modsCash = s.mods.reduce((sum, m) => sum + m.monthlyCash, 0);
  const cashDelta = revenue - infra - salaries - overflowCost + modsCash;

  const cashAfter = s.cash + cashDelta;
  const monthCosts = infra + salaries - s.mods.reduce((sum, m) => sum + Math.min(0, m.monthlyCash), 0);
  const runwayScare = cashAfter >= 0 && cashAfter < monthCosts;
  if (runwayScare) moraleDelta += RUNWAY_SCARE_MORALE;
  const moraleAfter = Math.max(0, s.morale + moraleDelta);

  const failed = cashAfter < 0 ? "cash" : moraleAfter <= 0 ? "morale" : null;
  return {
    signups,
    churnPct,
    churned,
    customersAfter,
    overloaded,
    overflowCost,
    careAbsorbedOverload,
    revenue,
    infra,
    salaries,
    modsCash,
    cashDelta,
    runwayScare,
    moraleDelta,
    failed,
  };

}

// What the slider UI shows as the player drags: the exact month that
// will run, given the state after the event choice and this focus.
export function forecastMonth(s: BizState, allocation: Allocation): MonthProjection {
  return projectMonth(s, allocation);
}

export function tickMonth(s: BizState, allocation?: Allocation): MonthResult {
  const p = projectMonth(s, allocation);
  const next: BizState = { ...s, mods: [...s.mods] };
  const lines: LedgerLine[] = [];

  if (p.overloaded) {
    next.morale = Math.max(0, next.morale + OVERLOAD_MORALE);
    lines.push({ text: `+${OVERLOAD_CHURN} churn points: the support queue is overloaded.` });
    lines.push({ text: `-$${p.overflowCost.toLocaleString()} overflow contractors: more customers than the team can support.`, cash: -p.overflowCost });
  } else if (p.careAbsorbedOverload) {
    lines.push({ text: "Care focus absorbed the support queue: no overload this month." });
  }

  next.customers = p.customersAfter;
  lines.push({ text: `+${p.signups} new customers${allocation ? ` (${allocation.growth}% growth focus)` : ""}.` });
  lines.push({ text: `-${p.churned} churned (${p.churnPct.toFixed(1)}%).` });

  lines.push({ text: `+$${p.revenue.toLocaleString()} revenue (${next.customers} customers at $${next.price}).`, cash: p.revenue });

  lines.push({ text: `-$${p.infra.toLocaleString()} infrastructure.`, cash: -p.infra });

  lines.push({ text: `-$${p.salaries.toLocaleString()} team salaries (${next.staff} people).`, cash: -p.salaries });

  for (const m of next.mods) {
    if (m.monthlyCash) lines.push({ text: `${m.monthlyCash > 0 ? "+" : "-"}$${Math.abs(m.monthlyCash).toLocaleString()} ${m.text}`, cash: m.monthlyCash });
  }

  next.cash += p.cashDelta;

  if (p.runwayScare) {
    next.morale = Math.max(0, next.morale + RUNWAY_SCARE_MORALE);
    lines.push({ text: `${RUNWAY_SCARE_MORALE} morale: the team can see the runway shrinking.` });
  }

  return { state: next, lines, failed: p.failed };
}

export type Ending = {
  kind: "fail" | "pivot" | "survive";
  title: string;
  detail: string;
};

export function endingFor(state: BizState, failed: "cash" | "morale" | null, decisions: DecisionRecord[]): Ending {
  if (failed === "cash") {
    const worst = [...decisions].sort((a, b) => a.netCash - b.netCash).slice(0, 3);
    const named = worst.map((d) => `Month ${d.month}, "${d.choiceLabel}" (${d.netCash < 0 ? "-" : "+"}$${Math.abs(d.netCash).toLocaleString()})`).join("; ");
    return {
      kind: "fail",
      title: "Out of cash",
      detail: `The account hit zero. The months that hurt most: ${named}.`,
    };
  }
  if (failed === "morale") {
    const worst = [...decisions].sort((a, b) => a.netCash - b.netCash).slice(0, 2);
    const named = worst.map((d) => `Month ${d.month}, "${d.choiceLabel}"`).join("; ");
    return {
      kind: "fail",
      title: "The team quit",
      detail: `Morale reached zero. The months that wore them down: ${named}.`,
    };
  }
  if (state.cash < START.cash) {
    return {
      kind: "pivot",
      title: "Still standing, but leaner",
      detail: `You ended the year with $${state.cash.toLocaleString()} - less than the $${START.cash.toLocaleString()} you started with. Something has to change, and now you know what.`,
    };
  }
  return {
    kind: "survive",
    title: "Kept it alive",
    detail: `Twelve months, $${state.cash.toLocaleString()} in the bank, ${state.customers} customers, and a team that stayed. That is the whole job.`,
  };
}

// Short human-readable forecast of a choice's declared effects, shown on
// the card before the player commits. Only restates declared effects -
// the monthly tick's consequences stay for the player to reason about.
export function forecastChoice(choice: BizChoice): string[] {
  const out: string[] = [];
  for (const fx of choice.effects) {
    const parts: string[] = [];
    if (fx.cash) parts.push(`${fx.cash > 0 ? "+" : "-"}$${Math.abs(fx.cash).toLocaleString()} now`);
    if (fx.monthlyCash) parts.push(`${fx.monthlyCash > 0 ? "+" : "-"}$${Math.abs(fx.monthlyCash).toLocaleString()}/month`);
    if (fx.customers) parts.push(`${fx.customers > 0 ? "+" : ""}${fx.customers} customers`);
    if (fx.price) parts.push(`price becomes $${fx.price}`);
    if (fx.priceDelta) parts.push(`price ${fx.priceDelta > 0 ? "+" : "-"}$${Math.abs(fx.priceDelta)}`);
    if (fx.staff) parts.push(`${fx.staff > 0 ? "+" : ""}${fx.staff} teammate${fx.staff === 1 ? "" : "s"}`);
    if (fx.morale) parts.push(`morale ${fx.morale > 0 ? "+" : ""}${fx.morale}`);
    if (fx.monthlySignups) parts.push(`${fx.monthlySignups > 0 ? "+" : ""}${fx.monthlySignups} signups/mo`);
    if (fx.churnPct) parts.push(`churn ${fx.churnPct > 0 ? "+" : ""}${fx.churnPct} pts`);
    if (parts.length) out.push(parts.join(", "));
  }
  return out;
}

export const keepAliveCopy = {
  intro:
    "Twelve months of running a small SaaS, on one street. Every month an event lands: pick a response, then set the team's focus with the sliders and watch the month play out in front of you. There is no single right answer - only consequences you can trace.",
  coach: [
    "Answer the month's event - each response shows its trade-offs.",
    "Set the focus: growth brings signups, care holds the queue, craft keeps churn down.",
    "Cash below zero or morale at zero ends the run.",
  ],
  assumptions:
    "A simplified, deterministic teaching model: $2 infrastructure per customer, each teammate supports about 400 customers, signups and churn follow fixed rules. Not a forecast of any real business.",
};
