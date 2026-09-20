# Rohan's Portfolio

An interactive personal portfolio for Rohan, a full-stack developer. The site presents selected projects, technical skills, competition achievements, and a direct contact form in a responsive, animation-led experience.

## Features

- Animated first-visit intro screen remembered for the browser session
- Hero section with rotating words, responsive profile card, and pointer tilt interaction
- About section with animated counters
- Project showcase for Hivbnb, Prime Nova, and Rydo
- Animated technology marquee for frontend, backend, tooling, cloud, and deployment technologies
- Scroll-triggered achievements timeline with interactive glow cards
- Contact form powered by EmailJS
- Interactive Three.js computer scene in the contact section
- Responsive desktop navigation and mobile slide-out menu
- Scroll progress indicator and GSAP-powered animations

## Tech Stack

- React 19 and TypeScript
- Vite
- Tailwind CSS 4
- GSAP and ScrollTrigger
- Three.js, React Three Fiber, and React Three Drei
- EmailJS Browser SDK
- Lucide React and React CountUp

## Sections

1. Hero
2. About
3. Projects
4. Skills
5. Achievements
6. Contact

## Getting Started

### Prerequisites

- Node.js 20 or newer recommended
- npm

### Installation

```bash
cd portfolio
npm install
```

Create a `.env` file inside the `portfolio` directory:

```env
VITE_APP_EMAILJS_SERVICE_ID=your_service_id
VITE_APP_EMAILJS_TEMPLATE_ID=your_template_id
VITE_APP_EMAILJS_PUBLIC_KEY=your_public_key
```

These variables are required by the contact form in `src/sections/Contact.tsx`.

### Development

```bash
cd portfolio
npm run dev
```

### Production Build

```bash
cd portfolio
npm run build
npm run preview
```

### Linting

```bash
cd portfolio
npm run lint
```

## Featured Projects

- [Hivbnb](https://hivbnb.vercel.app): Full-stack vacation rental platform with property listings, bookings, wishlists, payments, host tools, and an admin dashboard.
- [Prime Nova](https://prime-novaa.vercel.app): MERN e-commerce platform for handcrafted products with authentication, product management, cart and order flows, Razorpay payments, and order tracking.
- [Rydo](https://github.com/Rohandalal8/Rydo): Full-stack ride-booking platform for selecting pickup and drop-off locations and managing trips.

## Project Structure

```text
new-portfolio/
├── README.md
└── portfolio/
	├── public/
	│   ├── images/       Profile, project, achievement, logo, and background assets
	│   └── models/       Optimized GLB model for the contact scene
	├── src/
	│   ├── components/   Reusable UI, animation, and 3D components
	│   ├── constants/    Navigation, achievements, counters, and tech stack data
	│   └── sections/     Hero, About, Projects, Skills, Achievements, and Contact
	├── package.json
	└── vite.config.ts
```

## Deployment

Run `npm run build` from the `portfolio` directory and deploy the generated `portfolio/dist` directory to a static hosting provider such as Vercel or Netlify. Configure the three `VITE_APP_EMAILJS_*` variables in the provider's project settings.

## Social Links

- [GitHub](https://github.com/rohandalal8)
- [LinkedIn](https://www.linkedin.com/in/rohan-dalal-7214172bb)
- [Instagram](https://www.instagram.com/rohndalal)
- [X](https://x.com/rohandalal08)
