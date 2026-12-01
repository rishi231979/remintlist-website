export const siteConfig = {
  siteName: "Remintlist",
  tagline: "Get $500 cashback when you sign up with Deel through us.",
  description:
    "Remintlist is an independent Deel affiliate. Take our 1-minute quiz to find the right Deel product, sign up through our link, and get a flat $500 cashback after your first payment to Deel.",
  url: "https://remintlist.com",
  formspreeEndpoint: "https://formspree.io/f/xrenjqoy",
  email: "founder@remintlist.com",
  affiliateUrl: "https://get.deel.com/remintgetsyoudeel",
  cashbackAmount: "$500",
  payoutDelayDays: 50,
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Find your Deel plan", href: "/quiz" },
    { label: "How the cashback works", href: "/how-it-works" },
  ],
  disclosureShort:
    "Remintlist is an independent affiliate, not Deel. We earn a commission if you sign up through our link.",
  disclosureLong:
    "Remintlist is not Deel and is not owned, operated or endorsed by Deel. We are an independent affiliate. If you sign up and buy through our link, Deel pays us a commission. The $500 cashback is paid by Remintlist out of that commission. It is our offer, not Deel's, and Deel is not responsible for it.",
};

export const cashbackSteps = [
  {
    title: "Use our link",
    body: "Go to Deel through the link on this site. This is how Deel knows you came through us, so don't skip it or sign up from another tab first.",
  },
  {
    title: "Do the demo call",
    body: "Book and attend a demo call with Deel's team.",
  },
  {
    title: "Buy a Deel product",
    body: "Sign up for the Deel product that fits you. Our quiz helps you pick it.",
  },
  {
    title: "Make your first payment to Deel",
    body: "Once your first payment to Deel goes through, you qualify.",
  },
  {
    title: "Get $500 after 50 days",
    body: "50 days after your first payment, we transfer $500 to your company's bank account.",
  },
];

export const faqs = [
  {
    q: "Are you Deel?",
    a: "No. Remintlist is an independent Deel affiliate. We have no control over Deel's product, pricing or support. We earn a commission when someone signs up through our link, and we share part of it with you as cashback.",
  },
  {
    q: "Why does it cost me nothing to use your link?",
    a: "Signing up through our link doesn't change what you pay Deel. Deel pays us the commission, and we pass $500 of it back to you.",
  },
  {
    q: "When exactly do I get the $500?",
    a: "50 days after you make your first payment to Deel, provided you came through our link, did the demo call and bought a Deel product.",
  },
  {
    q: "Who receives the cashback?",
    a: "The cashback is sent to your company's bank account, not to an individual's personal account.",
  },
  {
    q: "What if I already started signing up with Deel?",
    a: "Email us before you continue. If you're already in Deel's system through another route, we may not be able to qualify you, so please check first.",
  },
  {
    q: "How do I claim it?",
    a: "After your first payment, email us from your work address with your company name so we can arrange the transfer. You can also use the contact form on our home page.",
  },
];
