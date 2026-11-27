# Remintlist

Independent Deel affiliate site. Visitors take a short quiz to find the right
Deel product, then sign up through our affiliate link and receive a flat $500
cashback (paid 50 days after their first payment to Deel, to the company's bank
account). The site states clearly that Remintlist is not Deel.

Static Next.js 14 site (App Router, Tailwind, TypeScript), deployed to GitHub
Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Pages

| Route | Purpose |
|---|---|
| `/` | Pitch, cashback benefits, steps, products, contact form |
| `/quiz` | 5-question quiz, recommends a Deel product, links to Deel |
| `/how-it-works` | Cashback steps, terms and FAQ |

## Where to edit things

- `src/lib/siteConfig.ts`: affiliate link, email, Formspree endpoint, cashback amount, payout delay, disclosure text, cashback steps, FAQ
- `src/lib/quiz.ts`: quiz questions, scoring and product descriptions
- `src/app/globals.css`: colors

## Develop

```bash
npm install
npm run dev
```
