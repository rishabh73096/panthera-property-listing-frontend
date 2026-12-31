# Panthera Property Listing — Frontend

Frontend web application for **Panthera Property Listing**, a full-stack real estate property listing and enquiry management platform built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Axios**.

---

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript (strict mode)
- **UI & Styling**: React 19, Tailwind CSS v4
- **HTTP Client**: Axios (centralized instance with 15s timeout)
- **Linting**: ESLint (`eslint-config-next`)

---

## Folder Structure

```text
frontend/
├── public/                     # Static SVG assets
├── src/
│   ├── app/
│   │   ├── favicon.ico
│   │   ├── globals.css         # Tailwind v4 & theme tokens
│   │   ├── layout.tsx          # Root layout & Geist fonts
│   │   └── page.tsx            # Home page with API telemetry
│   ├── components/
│   │   ├── common/
│   │   │   └── ApiStatus.tsx   # Live backend /api/health status card
│   │   ├── layout/             # Reserved for shared layout components
│   │   └── properties/         # Reserved for property listing UI
│   ├── hooks/                  # Reserved for custom React hooks
│   ├── lib/                    # Reserved for shared utilities/config
│   ├── services/
│   │   ├── api.ts              # Centralized Axios instance
│   │   ├── enquiryService.ts   # Typed enquiry API functions
│   │   ├── healthService.ts    # Backend health check service
│   │   └── propertyService.ts  # Typed property CRUD API functions
│   ├── types/
│   │   ├── enquiry.ts          # Enquiry, filter, and payload interfaces
│   │   ├── index.ts            # Central type re-exports
│   │   └── property.ts         # Property, filter, and pagination interfaces
│   └── utils/                  # Reserved for helper utilities
├── .env.example                # Environment variable template
├── eslint.config.mjs
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## Environment Configuration

Copy `.env.example` to `.env.local` before starting the development server:

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api
```

> Never commit `.env.local` or store private server secrets in `NEXT_PUBLIC_` variables.

---

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:3000`.

3. **Run ESLint & Production Build**
   ```bash
   npm run lint
   npm run build
   ```

---

## Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start Next.js development server on port `3000` |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint across the project |

---

## API Service Layer

All backend communication is isolated in `src/services/` using the centralized Axios client (`src/services/api.ts`):

- **`healthService.ts`**: `getApiHealth` (`GET /api/health`) — powers the `ApiStatus` component on the home page.
- **`propertyService.ts`**: `getProperties`, `getPropertyById`, `createProperty`, `updateProperty`, `deleteProperty` (`/api/properties`).
- **`enquiryService.ts`**: `createEnquiry`, `getEnquiries`, `getEnquiryById`, `updateEnquiryStatus`, `deleteEnquiry` (`/api/enquiries`).

Make sure the Express backend is running on `http://localhost:8000` so the `ApiStatus` card reports a healthy connection.
