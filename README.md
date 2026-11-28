# Nexus Global Freight & Logistics

A production-ready global shipment tracking and logistics management web application built for worldwide package transit and international freight forwarding.

---

## 🚀 Tech Stack

- **Framework**: React 19 / Vite (Vercel-ready SPA architecture)
- **Language**: TypeScript (Strict type safety)
- **Styling**: Tailwind CSS (Modern enterprise logistics UI with purple and orange accents)
- **Database & Auth**: Supabase (PostgreSQL schema with Row Level Security & Authentication)
- **Icons**: Lucide React

---

## 🌍 Global Logistics Capabilities

- **International Air Express**: Priority transit across major global airports.
- **Ocean Cargo Freight**: Full-container (FCL) and less-than-container (LCL) worldwide shipping.
- **Customs Clearance Brokerage**: Automated digital documentation and compliance.
- **Ground & Rail Distribution**: Secure multimodal transport networks.

---

## 🔤 Tracking Number Format

Tracking numbers are automatically generated in the format:
```text
NXG123456789
```
Where **NXG** stands for **Nexus Global**, followed by 9 random digits.

---

## 📂 Project Structure

```text
├── SUPABASE_SCHEMA.sql          # Complete Supabase SQL tables & RLS policies
├── README.md                    # Project documentation & deployment guide
├── package.json                 # Dependencies and build scripts
├── src/
│   ├── App.tsx                  # Root application controller & router
│   ├── main.tsx                 # React entry point
│   ├── index.css                # Tailwind CSS imports
│   ├── types.ts                 # TypeScript interfaces (Shipment, TrackingUpdate, etc.)
│   ├── data/
│   │   └── initialData.ts       # Seed shipments and NXG tracking generator
│   └── components/
│       ├── Navbar.tsx           # Navigation header with dark mode toggle
│       ├── Footer.tsx           # Professional global logistics footer
│       ├── HomeView.tsx         # Landing page with tracking search & global capabilities
│       ├── TrackingView.tsx     # Dedicated tracking results & vertical timeline
│       ├── AdminLoginView.tsx   # Secure admin login with password protection
│       └── AdminDashboard.tsx   # Admin portal for CRUD & status updates
```

---

## 🛠️ Getting Started

### 1. Installation
Install dependencies:
```bash
npm install
```

### 2. Development
Run the development server on port `3000`:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Production Build
Compile for production:
```bash
npm run build
```

---

## 🗄️ Supabase Database Schema

To set up your Supabase database, execute the SQL statements in `SUPABASE_SCHEMA.sql` in your Supabase SQL Editor.

### Tables:
1. **`shipments`**: Stores tracking number, sender, receiver, origin, destination, current status, location, estimated delivery, and weight.
2. **`tracking_updates`**: Stores chronological scan events linked to shipments with foreign key constraints and cascade deletes.

---

## 🚀 Vercel Deployment Instructions

1. Push your repository to GitHub.
2. Import the project into [Vercel](https://vercel.com).
3. Configure Environment Variables in the Vercel dashboard:
   - `NEXT_PUBLIC_SUPABASE_URL` (Your Supabase project URL)
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` (Your Supabase anon public key)
4. Deploy! Vercel will automatically build and serve your application.
