# ⚡ OpTrack AI — Personalized Opportunity Intelligence Engine

<p align="center">
  <img src="frontend/src/assets/hero.png" alt="OpTrack AI Hero" width="85%" style="border-radius: 12px; box-shadow: 0 10px 30px rgba(0,0,0,0.15);" />
</p>

<p align="center">
  <strong>An intelligent recommendation and discovery engine that scrapes, analyzes, and matches hackathons, internships, and tech jobs tailored precisely to your skills, preferences, and career trajectory.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5.2-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express.js-4.18-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="TailwindCSS" />
  <img src="https://img.shields.io/badge/Playwright-Scraping-2EAD33?style=for-the-badge&logo=playwright&logoColor=white" alt="Playwright" />
  <img src="https://img.shields.io/badge/Vite-8.0-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
</p>

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Visual Showcase & Screenshots](#-visual-showcase--screenshots)
- [System Architecture](#-system-architecture)
- [Tech Stack](#-tech-stack)
- [Project Directory Structure](#-project-directory-structure)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Backend Setup](#1-backend-setup)
  - [Frontend Setup](#2-frontend-setup)
  - [Seeding Sample Data](#3-seeding-sample-data)
- [Environment Variables](#-environment-variables)
- [API Reference](#-api-reference)
- [Scrapers & Automation](#-scrapers--automation)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🌟 Overview

Finding high-yield internships, hackathons, and job opportunities is often fragmented across multiple platforms with overwhelming noise. **OpTrack AI** bridges this gap by aggregating live opportunities from leading platforms (Unstop, Internshala, LinkedIn, Naukri) and running them through a personalized intelligence pipeline.

Users customize their **Preference Studio** (academic target, desired rewards, commitment level, location, and technical skill graph). The engine scores every opportunity in real time and presents clear **AI-driven compatibility explanations** alongside an interactive **AI Career Advisor**.

---

## ✨ Key Features

- **🎯 Personalized Fit Scoring**: Weighted matching engine evaluating skill overlap, work modes (Remote/Hybrid/Onsite), opportunity types, and commitment timelines.
- **💡 "Why This Fits" Intelligence**: Contextual reasoning on why each opportunity matches your current skill rotation and career target.
- **🤖 OpTrack Advisor (AI Chatbot)**: Integrated assistant to ask queries, get insights on dashboard opportunities, and receive application advice.
- **🎛️ Dynamic Preference Studio**: Comprehensive onboarding workflow covering academic background, career rewards, logistics, and categorized skill tags.
- **🕷️ Multi-Platform Scrapers**: Automated scrapers (built on Playwright & Axios) that ingest opportunities from Unstop, Internshala, LinkedIn, and Naukri on cron schedules.
- **📊 Command Center Dashboard**: Full-screen overview displaying top matches, profile signals, skill distribution radar, and quick filters.
- **📅 Opportunity Calendar**: Track approaching application deadlines to ensure you never miss an application window.

---

## 📸 Visual Showcase & Screenshots

All high-resolution application screenshots are organized in the [`screenshots/`](screenshots/) directory.

### 1. Dashboard Command Center & Opportunity Feed
> Full-width command center displaying match quality, skill rotation, real-time filters, AI match badges, and opportunity cards.

| Top Command Center & Profile Signal | Opportunity Match Cards & AI Fit |
|:---:|:---:|
| ![Dashboard Hero](screenshots/06_dashboard_hero.png) | ![Match Feed](screenshots/07_dashboard_match_feed.png) |

| Opportunity Recommendations & Direct Apply | OpTrack Advisor Interactive AI Chatbot |
|:---:|:---:|
| ![Opportunity Feed](screenshots/08_opportunity_recommendations.png) | ![AI Advisor Chat](screenshots/09_ai_advisor_chat.png) |

---

### 2. Preference Studio (Onboarding Workflow)
> 4-step personalized profile builder configuring identity, target rewards, logistics, and tech stacks.

| Preference Studio Header & Status | Academic Foundation & Rewards | Work Parameters & Preferences |
|:---:|:---:|:---:|
| ![Preference Studio](screenshots/03_preference_studio.png) | ![Identity & Rewards](screenshots/04_onboarding_identity.png) | ![Logistics](screenshots/05_onboarding_logistics.png) |

---

### 3. Authentication Flow
> Clean, responsive authentication screens for user access and secure session management.

| Sign In | Create Account |
|:---:|:---:|
| ![Login Page](screenshots/01_login.png) | ![Signup Page](screenshots/02_signup.png) |

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    subgraph Data_Ingestion [Data Ingestion & Aggregation]
        S1[Unstop Scraper]
        S2[Internshala Scraper]
        S3[LinkedIn Scraper]
        S4[Naukri Scraper]
        Cron[node-cron Scheduler]
        Cron --> S1 & S2 & S3 & S4
    end

    subgraph Backend_Engine [OpTrack Backend Engine]
        API[Express.js REST API]
        RecEngine[Recommendation & Fit Engine]
        ChatSvc[OpTrack Advisor / AI Service]
        DB[(MongoDB Database)]
        
        S1 & S2 & S3 & S4 -->|Parsed Opportunities| DB
        DB <--> API
        RecEngine <--> DB
        ChatSvc <--> DB
    end

    subgraph Frontend_App [Frontend Client - React 19 + Vite]
        UI[Command Center Dashboard]
        Pref[Preference Studio]
        Bot[OpTrack Advisor Chat UI]
        Cal[Deadline Calendar]
        Store[Zustand State Store]

        UI <--> Store
        Pref <--> Store
        Bot <--> Store
        Store <-->|HTTP / REST| API
    end
```

---

## 💻 Tech Stack

### Frontend
- **Framework**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Bundler & Tooling**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Routing**: [React Router DOM v7](https://reactrouter.com/)
- **Icons**: [Lucide React](https://lucide.dev/)

### Backend
- **Runtime**: [Node.js](https://nodejs.org/) (ES Modules) + [TypeScript](https://www.typescriptlang.org/)
- **Framework**: [Express.js](https://expressjs.com/)
- **Database**: [MongoDB](https://www.mongodb.com/) with [Mongoose ODM](https://mongoosejs.com/)
- **Web Scraping**: [Playwright](https://playwright.dev/) & [Axios](https://axios-http.com/)
- **Job Scheduling**: [node-cron](https://github.com/node-cron/node-cron)
- **AI Integration**: [@anthropic-ai/sdk](https://www.anthropic.com/) / AI Advisor logic

---

## 📂 Project Directory Structure

```
opTrackAI/
├── backend/
│   ├── src/
│   │   ├── config/              # MongoDB connection & configurations
│   │   ├── controllers/         # Express controllers (auth, opps, chat, etc.)
│   │   ├── models/              # Mongoose schemas (User, Opportunity, Preference)
│   │   ├── routes/              # Express API route declarations
│   │   ├── scripts/             # Database seeding and utility scripts
│   │   ├── services/            # Recommendation engine, AI chat, scraper core
│   │   │   └── scrapers/        # Platform scrapers (Unstop, Internshala, etc.)
│   │   ├── app.ts               # Express application initialization
│   │   └── server.ts            # Server entrypoint & port listener
│   ├── .env.example             # Backend environment template
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── public/                  # Public static assets & favicon
│   ├── src/
│   │   ├── assets/              # Icons and raw screenshot captures
│   │   ├── components/          # Reusable UI widgets, ChatBot, Forms, Inputs
│   │   ├── pages/               # Dashboard, Onboarding, Calendar, Auth pages
│   │   ├── services/            # Frontend API client & services
│   │   ├── store/               # Zustand global store (Auth & Preferences)
│   │   ├── App.tsx              # Root router & protected route guards
│   │   ├── main.tsx             # Application bootstrap
│   │   └── index.css            # Tailwind CSS & global styles
│   ├── package.json
│   ├── vite.config.js
│   └── tsconfig.json
├── screenshots/                 # Curated showcase screenshots for README
│   ├── 01_login.png
│   ├── 02_signup.png
│   ├── 03_preference_studio.png
│   ├── 04_onboarding_identity.png
│   ├── 05_onboarding_logistics.png
│   ├── 06_dashboard_hero.png
│   ├── 07_dashboard_match_feed.png
│   ├── 08_opportunity_recommendations.png
│   └── 09_ai_advisor_chat.png
└── README.md                    # Project documentation
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18.x or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [MongoDB](https://www.mongodb.com/) (running locally on port `27017` or MongoDB Atlas URI)

---

### 1. Backend Setup

1. Open a terminal and navigate to the `backend` directory:
   ```bash
   cd backend
   ```

2. Install backend dependencies:
   ```bash
   npm install
   ```

3. Create the `.env` file from the example:
   ```bash
   cp .env.example .env
   ```

4. Ensure your `.env` has your MongoDB connection configured:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/optrack-ai
   API_PREFIX=/api
   SCRAPER_CRON_SCHEDULE=0 */4 * * *
   ```

5. Run the backend development server:
   ```bash
   npm run dev
   ```
   *The backend will be running at `http://localhost:5000`.*

---

### 2. Frontend Setup

1. Open a new terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```

2. Install frontend dependencies:
   ```bash
   npm install
   ```

3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The web client will be available at `http://localhost:5173`.*

---

### 3. Seeding Sample Data

To populate initial mock opportunities and test users for development:

```bash
cd backend
npm run seed:test-users
```

---

## 🔑 Environment Variables

### Backend Configuration (`backend/.env`)

| Variable | Description | Default |
| :--- | :--- | :--- |
| `PORT` | Port for the Express server | `5000` |
| `NODE_ENV` | Environment mode (`development` / `production`) | `development` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/optrack-ai` |
| `API_PREFIX` | Prefix for API routes | `/api` |
| `SCRAPER_CRON_SCHEDULE` | Cron syntax for automated scrapers | `0 */4 * * *` (Every 4h) |
| `ANTHROPIC_API_KEY` | *(Optional)* Claude API key for enhanced reasoning | `—` |

---

## 📡 API Reference

### Health Check
- `GET /health` — Check server status and uptime.

### Authentication & Users
- `POST /api/users` — Register a new user profile.
- `GET /api/users/:id` — Retrieve user profile by ID.
- `PUT /api/users/:id` — Update user details.
- `DELETE /api/users/:id` — Delete user profile.

### Preferences
- `GET /api/preferences/:userId` — Fetch user's opportunity preference settings.
- `POST /api/preferences` — Save / update onboarding preferences.

### Opportunities & Feeds
- `GET /api/opportunities` — Retrieve paginated opportunities.
- `GET /api/opportunities/:id` — Retrieve opportunity details.
- `POST /api/opportunities` — Create an opportunity manually.
- `GET /api/opportunities/feed/:userId` — Fetch personalized, AI-ranked opportunity feed.

### AI Advisor Chat
- `POST /api/chat` — Chat with the OpTrack AI Advisor regarding opportunities and preparation.

### Scrapers
- `POST /api/scraper/run-all` — Trigger all scrapers immediately.
- `POST /api/scraper/unstop` — Run the Unstop scraper.

---

## 🕷️ Scrapers & Automation

OpTrack AI includes scrapers designed to collect opportunities without manual entry:

- **Unstop**: Hackathons, coding competitions, and student internships.
- **Internshala**: Software development and technical internships.
- **LinkedIn & Naukri**: Entry-level engineering jobs and tech roles.

Scrapers can be executed on-demand via the `/api/scraper/run-all` endpoint or run automatically via the configured background cron scheduler.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the [ISC License](LICENSE).
