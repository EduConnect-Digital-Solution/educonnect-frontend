# EduConnect Landing Page

Official landing page for **EduConnect**, built to showcase our brand, educational services, and digital learning solutions.

![main_logo.png](src/assets/images/main_logo.png)

## Overview

This project is a responsive marketing website focused on:

- Brand presentation
- Educational service promotion
- Student and institution engagement
- Lead generation
- Modern UI/UX experience
- Accessible learning-focused design

## Features

- Responsive design across devices
- Animated interactions and transitions
- Modern component-based UI
- SEO-friendly structure
- Accessibility-focused components
- Contact / inquiry forms
- Dark mode support, if applicable
- Clear service and program presentation
- User-friendly navigation for students, parents, and educators

## Tech Stack

### Frontend

![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-CA4245?logo=react-router&logoColor=white)

### UI & Styling

![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Chakra UI](https://img.shields.io/badge/Chakra_UI-319795?logo=chakraui&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?logo=framer&logoColor=white)

---
 
## Deploying to Cloudflare

The site is a static Vite SPA deployed as a Cloudflare Worker with static assets.

```bash
npm ci
npx wrangler login   # once per machine, or set CLOUDFLARE_API_TOKEN / CLOUDFLARE_ACCOUNT_ID
npm run deploy       # builds and deploys to Cloudflare
```

`wrangler.jsonc` holds the Worker name and serves `index.html` for client-side routes, so
`/pricing`, `/contact` and `/legal-documents/...` work on refresh. Attach a custom domain from
the Worker's settings in the Cloudflare dashboard. Use `npm run cf:preview` to run the built
site locally with Wrangler before deploying.
