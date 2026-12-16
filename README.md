# Zodnik website

Company website built with React, TypeScript, Vite and Tailwind CSS. It has pages for the home page, who we are, why work with us, contact, and a 404 page. The site data sits in one file.

## Stack

- React 19, TypeScript, Vite, Tailwind CSS v4
- React Router, oxlint
- Deployed on Vercel (vercel.json)

## Structure

```
src/pages/      Home, WhoWeAre, WhyWorkWithUs, ContactUs, NotFound
src/components/ Layout, Navbar, Footer, ContactForm, CTA and cards
src/data/site.ts  Site content (edit here)
```

## Run it

```bash
npm install
npm run dev
npm run build
npm run lint
```
