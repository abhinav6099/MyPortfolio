## Abhinav Upadhyay — Portfolio

A modern, animated portfolio website for **Abhinav Upadhyay**, a Computer Science undergraduate, built with **React**, **Vite**, **Tailwind CSS v4**, and **Framer Motion**.

### Tech Stack

- **Framework**: React + Vite (TypeScript)
- **Styling**: Tailwind CSS v4, custom utility classes
- **Animations**: Framer Motion
- **Icons**: React Icons

### Features

- Full-screen hero with animated typing headline
- Glassmorphism-inspired UI with gradient accents
- Smooth scrolling and sticky, glassy navbar
- Scroll progress bar at the top of the page
- Scroll-triggered section animations
- Animated cursor on desktop
- Projects, skills, education, certifications, and contact sections
- Responsive layout for mobile, tablet, and desktop
- Dark-mode first, with a theme toggle
- Animated contact form with basic validation

### Getting Started

Prerequisites:

- Node.js (LTS recommended)
- npm (comes with Node)

#### 1. Install dependencies

```bash
npm install
```

#### 2. Run the development server

```bash
npm run dev
```

Then open the URL printed in the terminal (usually `http://localhost:5173`) in your browser.

#### 3. Build for production

```bash
npm run build
```

#### 4. Preview the production build

```bash
npm run preview
```

### Project Structure

- `src/main.ts` — Vite entry point that mounts the React app
- `src/App.tsx` — Main layout and section orchestration
- `src/components/` — Reusable UI components (navbar, cards, loader, animated cursor, etc.)
- `src/sections/` — Page sections (hero, about, skills, projects, education, certifications, contact, footer)
- `src/animations/` — Framer Motion variants and animation presets
- `src/style.css` — Tailwind CSS import and global utility classes

### Customization

- Update personal details (name, email, phone, social links, resume link) directly in the corresponding components in `src/sections` and `src/components/Navbar.tsx`.
- Update skills, projects, and certifications by editing the data arrays in:
  - `src/sections/SkillsSection.tsx`
  - `src/sections/ProjectsSection.tsx`
  - `src/sections/CertificationsSection.tsx`

### Notes

- The contact form currently performs **client-side validation only**. Wire it up to your preferred backend, email service, or form provider to make it fully functional.
- Replace the placeholder GitHub/LinkedIn URLs and email/phone with your real details before deploying.

