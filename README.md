# BT Scaffolds Quote System

Live site: https://btscaffolds.vercel.app/

BT Scaffolds Quote System is a real-world business project built for scaffold quote collection and lead handling. It is not a practice/demo-only project: the application supports a customer-facing workflow where users can locate a site, draw the building perimeter, calculate an instant scaffold estimate, and submit the quote request to the business by email.

## Project Screenshot

![BT Scaffolds Quote System full-page screenshot](https://github.com/user-attachments/assets/2cb5cac5-2fe7-4d30-9318-8d1cd48b8fe5)

## Project Overview

The application solves a practical quoting problem for a scaffolding business: customers often need a fast estimate, while the business needs enough site and contact context to follow up efficiently. This project combines an interactive map workflow with a pricing calculator and an email submission pipeline so the team receives structured quote requests with project measurements and a map snapshot.

## Core Features

- Interactive map-based scaffold measurement workflow.
- Building perimeter drawing with calculated linear metres.
- Manual linear metre entry fallback.
- Scaffold height selection and weekly hire duration controls.
- Instant GST-inclusive price range calculation.
- Quote breakdown including labour, transport, weekly hire, base total, and total estimate.
- Customer contact form with validation.
- Map snapshot capture included in the quote submission payload when available.
- Backend email delivery using SMTP and Nodemailer.
- Health check endpoint for backend availability.
- Responsive React UI for desktop and mobile users.

## Tech Stack

**Frontend**

- React 19
- Vite 7
- Redux Toolkit
- React Redux
- Tailwind CSS
- Mapbox GL
- Leaflet and Leaflet Draw
- Lucide React

**Backend**

- Node.js
- Express
- Nodemailer
- CORS
- dotenv

**Deployment**

- Frontend hosted on Vercel.
- Backend designed as a standalone Node/Express API with SMTP-based email delivery.

## Architecture

```text
btscaffolds/
|-- backend/
|   |-- server.js              # Express API and email delivery
|   |-- test-email.js          # SMTP/email testing helper
|   |-- package.json
|   `-- .env.example
|-- frontend/
|   |-- src/
|   |   |-- App.jsx            # Main application composition
|   |   `-- components/
|   |       |-- Layout/        # Header and footer
|   |       |-- Map/           # Map, search, drawing, and measurement UI
|   |       |-- Quote/         # Quote calculator and contact workflow
|   |       |-- features/      # Redux scaffold state
|   |       |-- hooks/         # Map and quote hooks
|   |       |-- ui/            # Reusable form/button components
|   |       `-- utils/         # Pricing, validation, map helpers
|   |-- package.json
|   `-- .env.example
`-- README.md
```

## User Workflow

1. The customer opens the quote page.
2. They search or navigate to the project location on the map.
3. They draw the building perimeter or manually enter the required linear metres.
4. They choose scaffold height and weekly hire duration.
5. The frontend calculates a live scaffold estimate.
6. The customer enters contact and site details.
7. The app captures the quote payload and map snapshot.
8. The backend sends a formatted email containing customer details, project details, quote breakdown, and the site drawing.

## Pricing Logic

The quote calculation is handled in `frontend/src/components/utils/priceCalculator.js`.

Current calculation model:

- Square metres: `linearMetres * height`
- Labour: `sqm * ratePerSqm`
- Weekly hire: `4.2 * sqm * weeklyHire`
- Transport: greater of `8.0 * sqm` or `600`
- GST inclusive total: `baseTotal * 1.1`
- Displayed estimate range: `GST inclusive total +/- 25%`

Height-based scaffold rates:

- Up to 8m: `$33/sqm`
- Up to 11m: `$43/sqm`
- Above 11m: `$47/sqm`

## API Endpoints

### `POST /api/send-quote`

Sends a scaffold quote request email.

Expected payload:

```json
{
  "customer": {
    "name": "Customer Name",
    "email": "customer@example.com",
    "phone": "Customer phone",
    "address": "Project address"
  },
  "project": {
    "linearMetres": 40,
    "height": 3.5,
    "sqm": 140,
    "weeklyHire": 2
  },
  "quote": {
    "minPrice": 4200,
    "maxPrice": 7000,
    "ratePerSqm": 33,
    "labour": 4620,
    "totalWeeklyHire": 1176,
    "transport": 1120,
    "baseTotal": 6916,
    "gstInclusive": 7608
  },
  "mapSnapshot": "data:image/png;base64,..."
}
```

### `GET /api/health`

Returns backend status and timestamp.

## Local Development

### Prerequisites

- Node.js 20.19 or newer
- npm
- SMTP credentials for quote email delivery

### Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

The backend runs on `http://localhost:3001` by default.

### Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

The frontend Vite server runs on `http://localhost:5173` by default and proxies `/api` requests to the backend during local development.

## Environment Variables

### Backend

| Variable | Purpose |
| --- | --- |
| `PORT` | API server port. Defaults to `3001`. |
| `SMTP_HOST` | SMTP provider host. Defaults to `smtp.gmail.com`. |
| `SMTP_PORT` | SMTP provider port. Defaults to `587`. |
| `SMTP_USER` | SMTP account username/email. |
| `SMTP_PASS` | SMTP password or app password. |

### Frontend

| Variable | Purpose |
| --- | --- |
| `VITE_API_URL` | Backend API base URL. Leave empty in local proxy mode or set for deployed API. |

## Available Scripts

### Backend

```bash
npm run dev      # Start API with nodemon
npm start        # Start API with Node
```

### Frontend

```bash
npm run dev      # Start Vite development server
npm run build    # Create production build
npm run preview  # Preview production build locally
npm run lint     # Run ESLint
```

## Production Notes

- The live frontend is deployed at https://btscaffolds.vercel.app/.
- SMTP secrets must never be committed to Git.
- The backend email recipient can be configured for production business delivery.
- Quote estimates are designed as an initial customer-facing range; final pricing can be confirmed after site review.
- The repository includes `.env.example` files so reviewers can understand configuration without accessing private credentials.

## Portfolio Context

This project demonstrates a production-oriented client workflow rather than a static landing page. It includes frontend state management, geospatial interaction, measurement-driven pricing logic, backend API handling, formatted transactional email delivery, environment-based configuration, and deployment-ready project separation.
