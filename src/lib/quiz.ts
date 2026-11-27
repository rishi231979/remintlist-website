export type ProductId =
  | "contractors"
  | "eor"
  | "payroll"
  | "hris"
  | "it"
  | "immigration"
  | "benefits";

export type Option = {
  label: string;
  hint?: string;
  /** Points added to core products. */
  scores?: Partial<Record<"contractors" | "eor" | "payroll", number>>;
  /** Extra products to suggest as add-ons. */
  extra?: ProductId;
};

export type Question = {
  id: string;
  title: string;
  options: Option[];
};

export const questions: Question[] = [
  {
    id: "goal",
    title: "What are you mainly trying to do?",
    options: [
      {
        label: "Hire and pay freelancers or contractors abroad",
        scores: { contractors: 4 },
      },
      {
        label: "Hire full-time employees abroad",
        scores: { eor: 4 },
      },
      {
        label: "Run payroll for staff in countries where we already operate",
        scores: { payroll: 4 },
      },
      {
        label: "Manage HR, devices, visas or benefits for a global team",
        scores: { eor: 1, payroll: 1 },
      },
    ],
  },
  {
    id: "entity",
    title: "Do you have a legal entity in the country you want to hire in?",
    options: [
      {
        label: "No, and I don't want to set one up",
        scores: { eor: 3, contractors: 1 },
      },
      {
        label: "Yes, we have entities in those countries",
        scores: { payroll: 3 },
      },
      {
        label: "Some countries yes, some no",
        scores: { payroll: 1, eor: 2 },
      },
      {
        label: "Not sure",
        scores: { eor: 1, contractors: 1 },
      },
    ],
  },
  {
    id: "workers",
    title: "What kind of working relationship do you want?",
    options: [
      {
        label: "Project-based, flexible, they run their own business",
        scores: { contractors: 3 },
      },
      {
        label: "Permanent employees with benefits and contracts",
        scores: { eor: 2, payroll: 2 },
      },
      {
        label: "A mix of both",
        scores: { contractors: 1, eor: 1, payroll: 1 },
      },
    ],
  },
  {
    id: "size",
    title: "How big is the international team?",
    options: [
      {
        label: "Just starting: 1 to 5 people",
        scores: { contractors: 1, eor: 1 },
      },
      {
        label: "Growing: 6 to 50 people",
        scores: { eor: 1, payroll: 1 },
      },
      {
        label: "Large: 50+ people",
        scores: { payroll: 2 },
      },
    ],
  },
  {
    id: "extra",
    title: "Is there anything else you need handled?",
    options: [
      { label: "A single HR system for everyone", extra: "hris" },
      { label: "Laptops and IT equipment shipped to staff", extra: "it" },
      { label: "Visas and relocation", extra: "immigration" },
      { label: "Benefits and perks", extra: "benefits" },
      { label: "Nothing else for now" },
    ],
  },
];

export type Product = {
  name: string;
  summary: string;
  bestFor: string;
};

export const products: Record<ProductId, Product> = {
  contractors: {
    name: "Deel Contractor Management & Payments",
    summary:
      "Contract, onboard and pay freelancers and contractors in many countries from one place.",
    bestFor: "Flexible, project-based work with independent contractors.",
  },
  eor: {
    name: "Deel Employer of Record (EOR)",
    summary:
      "Hire full-time employees in other countries without opening your own legal entity there. Deel acts as the legal employer on your behalf.",
    bestFor: "Employing people abroad when you have no local entity.",
  },
  payroll: {
    name: "Deel Global Payroll",
    summary:
      "Run compliant payroll for employees at your own entities across multiple countries.",
    bestFor: "Companies that already have local entities and want one payroll workflow.",
  },
  hris: {
    name: "Deel HRIS",
    summary: "One HR system for your whole global team, contractors and employees.",
    bestFor: "Keeping people data and HR processes in one place.",
  },
  it: {
    name: "Deel IT",
    summary: "Order, ship and manage laptops and equipment for remote staff.",
    bestFor: "Teams that provide hardware to people in many countries.",
  },
  immigration: {
    name: "Deel Immigration",
    summary: "Visa and relocation support for international hires.",
    bestFor: "Moving talent across borders.",
  },
  benefits: {
    name: "Deel Benefits",
    summary: "Offer benefits and perks to your international employees.",
    bestFor: "Making international employment offers competitive.",
  },
};

export type Result = {
  primary: ProductId;
  secondary: ProductId | null;
  extras: ProductId[];
};

export function computeResult(answers: number[]): Result {
  const totals = { contractors: 0, eor: 0, payroll: 0 };
  const extras: ProductId[] = [];

  answers.forEach((optionIndex, qi) => {
    const option = questions[qi]?.options[optionIndex];
    if (!option) return;
    if (option.scores) {
      for (const key of Object.keys(option.scores) as (keyof typeof totals)[]) {
        totals[key] += option.scores[key] ?? 0;
      }
    }
    if (option.extra) extras.push(option.extra);
  });

  // Tie-break order: EOR, contractors, payroll.
  const order: (keyof typeof totals)[] = ["eor", "contractors", "payroll"];
  const ranked = [...order].sort((a, b) => totals[b] - totals[a]);
  const primary = ranked[0];
  const second = ranked[1];
  const secondary =
    totals[second] > 0 && totals[primary] - totals[second] <= 2 ? second : null;

  return { primary, secondary, extras };
}
