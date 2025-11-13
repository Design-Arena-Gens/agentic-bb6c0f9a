# Personal Expense Dashboard

Minimalistic, responsive dashboard for tracking personal expenses. Built with Next.js 14, Tailwind CSS, and TypeScript, and deployable to Vercel.

## Getting Started

### Requirements

- Node.js 18+ (Next.js 14 requirement)
- npm 9+

### Installation

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` to view the dashboard.

### Available Scripts

- `npm run dev` – Start a local development server
- `npm run lint` – Run ESLint with Next.js defaults
- `npm run build` – Create a production build
- `npm start` – Serve the production build locally

## Features

- At-a-glance spending summary cards
- Monthly budget utilisation module with remaining/over budget indicator
- Category breakdown with progress bars
- Responsive transaction table with contextual styling
- Light/dark theme toggle (system-aware)

## Deployment

The project is ready to deploy on Vercel:

```bash
vercel deploy --prod
```

Ensure that `VERCEL_TOKEN` is available in your environment if running non-interactively.
