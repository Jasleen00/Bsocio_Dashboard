# B Socio // AI Lead Scoring Engine ⚡

A premium, interactive AI-powered Lead Scoring and Outreach Dashboard built to evaluate local businesses, compute lead quality metrics, identify sales opportunities, and auto-generate personalized cold outreach pitches.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-B736FF?style=for-the-badge&logo=vite&logoColor=FFD627)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

---

## 🌟 Key Features

- **Lead Intake Form:** Instantly log local business details including Google Maps rating, website status, social media presence, and WhatsApp availability.
- **Dynamic Scorecard Algorithm:** Lead scores are computed live (clamped between 0 and 100) based on critical conversion roadblocks:
  - Missing or outdated websites
  - Google ratings below 4.0 ★
  - Inactive social media feeds
  - Lack of direct WhatsApp chat options
- **AI-Driven Outreach Recommendations:** Automatically categorizes leads into **Hot**, **Warm**, or **Cold** priority and identifies the most suitable growth service to pitch:
  - *Premium Web Development & SEO Optimization*
  - *Local SEO & WhatsApp Automation Setup*
  - *Social Media Growth & High-Converting Content*
  - *Full-Suite Digital Marketing Growth Plan*
- **Personalized DM Generator:** Instantly crafts a tailored outreach copy for Instagram/DMs, ready to copy and paste.
- **Local Database Log:** Automatically persists all entries to browser `localStorage`. Includes search, filtering, and database wiping features.
- **Data Export:** Export the lead list as a structured CSV sheet at the click of a button.

---

## 🛠️ Tech Stack

- **Core Framework:** React 18 & Vite
- **Styling:** Tailwind CSS (Vanilla CSS & Tailwind classes)
- **Icons:** Lucide React
- **Persistence:** LocalStorage API

---

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed.

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/Jasleen00/Bsocio_Dashboard.git
   cd Bsocio_Dashboard
   ```

2. Install the dependencies:
   ```bash
   npm install
   ```

3. Launch the development server:
   ```bash
   npm run dev
   ```

4. Build the project for production:
   ```bash
   npm run build
   ```

---

## 📈 Deployment

To push changes to GitHub, use the following standard commands in your project directory:

```bash
git add .
git commit -m "Configure project structure and add features"
git push -u origin main
```
