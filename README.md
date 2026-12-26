# Nikhil Anand — Developer Portfolio

A responsive personal portfolio built with **Next.js App Router**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Requirements
- Node.js 18.18+ (Node.js 20 LTS recommended)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

## Personalize before publishing

Search the project for these placeholders and replace them:
- `YOUR_EMAIL@example.com`
- `YOUR_GITHUB_USERNAME`
- `YOUR_LINKEDIN_USERNAME`
- `https://example.com` in `app/layout.tsx` (your final deployed domain)

Also review the profile content in `components/portfolio.tsx`:
- Confirm the college name, semester and CGPA.
- Confirm internship dates and topics.
- Replace the project concepts with real projects as you complete them.
- Add a resume PDF under `public/` and add a visible download link if you want one.

## Deploy on Vercel
1. Push this folder to a GitHub repository.
2. Sign in to Vercel and import the repository.
3. Keep the default Next.js build settings.
4. Deploy and connect your custom domain if you have one.

## Notes
- Project cards are clearly labelled as concepts / in progress; they are not presented as completed products.
- Contact and social URLs are placeholders and must be updated before publishing.
- The website does not include a backend contact form. The email button opens the visitor's email app.
