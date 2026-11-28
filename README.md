# Health Craft Media (HCM) — Healthcare Marketing Platform

Official web platform and custom WordPress theme for **Health Craft Media (HCM)**, a specialised healthcare marketing agency based in Pune, India. Built to serve doctors, multi-specialty hospitals, surgical clinics, pharmaceutical & OTC brands, medical equipment manufacturers, and HealthTech companies.

---

## Visual Preview

### 1. Home Hero & Navigation
Clean agency header with multi-level dropdown navigation (**About**, **Services**, **Explore HCM**, **Blog**, **Contact Us**) and high-contrast hero positioning.

![Home Hero & Navigation](./docs/screenshots/01-home-hero.png)

### 2. Interactive 3D Acquisition Network & Metrics
Real-time 3D particle canvas globe paired with regional healthcare hubs (**Delhi NCR (HQ)** & **Mumbai Center**) and key performance metrics.

![Interactive 3D Growth Network](./docs/screenshots/02-growth-network-globe.png)

### 3. About Us & Founder Journey (`/about`)
Dark luxury editorial hero with bottom trust strip, followed by **Meet the Founder (Ritesh Sharma)**, **About Health Craft Media**, and **Why Healthcare?**.

![About Us Page](./docs/screenshots/03-about-us.png)

### 4. Services — Web Development (`/web-development`)
Dedicated healthcare web development showcase featuring **4 live-selectable UI layouts** (*Editorial Split*, *Minimal Typography*, *Studio Showcase*, *Agency Blueprint*).

![Web Development Page](./docs/screenshots/04-web-development.png)

### 5. Contact Us & Interactive Map (`/contact`)
Luxury contact hero, structured inquiry form, multi-city office switcher (**Pune HQ** & **Delhi NCR / Mumbai Desk**), and dynamic embedded Google Maps.

![Contact Us Page](./docs/screenshots/05-contact-us.png)

---

## Pages & Features

- **Home (`/`)**: Agency hero, healthcare marketing solutions grid, 2018–2026 growth journey timeline, practice verticals, vision & mission, and interactive 3D canvas globe.
- **About Us (`/about`)**: Founder spotlight & career progression (`01`–`04`), Pune agency story, healthcare-only specialisation, and NMC compliance philosophy.
- **Services — Web Development (`/web-development`)**: Complete healthcare web development breakdown with 4 switchable UI layouts.
- **Explore HCM (`/explore`)**: 6 healthcare ecosystem verticals, filterable **Our Work** portfolio, **Sample Videos** preview modal, and **NMC Guidelines** breakdown.
- **Blog (`/blog`)**: Category-filtered healthcare marketing articles with an interactive article reader modal.
- **Contact Us (`/contact`)**: Validated contact form, regional hub switcher, and live-updating Google Map embed.
- **WordPress Theme (`wordpress-theme/hcm-theme/`)**: Native WordPress theme conversion with Customizer live on-page editing and media controls.

---

## Tech Stack

- **Frontend**: React 19, Vite 8, Tailwind CSS v4, Lucide React
- **CMS Theme**: Custom PHP WordPress Theme (`hcm-theme`)
- **Linting**: Oxlint

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run linter
npm run lint

# Build for production
npm run build
```

---

## Project Structure

```text
├── docs/screenshots/          # README UI preview screenshots
├── public/                    # Static assets & content docs
├── src/
│   ├── assets/                # Images & brand media
│   ├── components/
│   │   ├── AboutUsPage.jsx
│   │   ├── BlogPage.jsx
│   │   ├── ContactUsPage.jsx
│   │   ├── ExploreHcmPage.jsx
│   │   ├── HealthGrowNavbar.jsx
│   │   ├── WebDevelopmentPage.jsx
│   │   └── sre/               # Core homepage & footer sections
│   ├── App.jsx                # Page routing & layout shell
│   └── index.css              # Tailwind v4 theme tokens & custom styles
└── wordpress-theme/hcm-theme/ # WordPress theme package
```
