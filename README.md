# Shams Aluloom School Website

A modern, mobile-first, SEO-friendly, and accessible school website built with React, Vite, and Tailwind CSS.

## Project Overview

This project implements the home page for Shams Aluloom School, featuring:
- **12 distinct sections** with semantic HTML structure
- **SEO optimization** using react-helmet-async with JSON-LD structured data
- **Responsive design** with mobile-first approach
- **Accessibility features** including ARIA labels and keyboard navigation
- **Sticky navigation** with mobile dropdown and desktop horizontal links

## Tech Stack

- **React 19** with JavaScript
- **Vite** for fast development
- **Tailwind CSS v4** for styling
- **react-helmet-async** for SEO meta tags
- **lucide-react** for icons

## Project Structure

```
src/
├── content/
│   └── homeContent.js          # Centralized content for all sections
├── components/
│   ├── Seo.jsx                 # SEO meta tags and JSON-LD
│   └── sections/
│       └── home/               # 12 section components
│           ├── HomeHero.jsx
│           ├── HomeHighlights.jsx
│           ├── HomeWelcome.jsx
│           ├── HomeMissionVision.jsx
│           ├── HomeValues.jsx
│           ├── HomeBeliefs.jsx
│           ├── HomeGoals.jsx
│           ├── HomeCurriculum.jsx
│           ├── HomeSchedule.jsx
│           ├── HomeSafety.jsx
│           ├── HomeParents.jsx
│           └── HomeFinalCta.jsx
├── pages/
│   └── Home.jsx                # Main home page with navigation
└── App.jsx                     # Root component with HelmetProvider

public/
└── images/                     # Placeholder images
```

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd school1
```

2. Install dependencies:
```bash
npm install
```

## Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the next available port).

## Building for Production

Create an optimized production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Key Features

### SEO
- Dynamic meta tags for title, description, and canonical URL
- OpenGraph tags for social media sharing
- Twitter card tags
- JSON-LD structured data for School organization

### Accessibility
- Semantic HTML5 elements (main, section, nav)
- ARIA labels and landmarks
- Keyboard navigation support
- Proper focus states
- High contrast ratios
- Meaningful alt text for all images

### Responsive Design
- Mobile: < 768px (1 column grids)
- Tablet: 768px - 1024px (2 columns)
- Desktop: > 1024px (3-4 columns)

## Sections

1. **Hero** - School introduction with trust chips
2. **Highlights** - Key differentiators in card grid
3. **About** - School history and curriculum focus
4. **Mission & Vision** - School's educational philosophy
5. **Values** - Core values with icons
6. **Beliefs** - Educational beliefs with bullet list
7. **Goals** - Strategic goals in card grid
8. **Curriculum** - Overview of learning areas
9. **Schedule** - Daily school schedule for general and kindergarten
10. **Safety** - Campus security and procedures
11. **Parents** - Home-school partnership
12. **Final CTA** - Call to action for admissions

## Navigation

- **Mobile**: Sticky dropdown menu with "Jump to section"
- **Desktop**: Horizontal navigation links
- Smooth scrolling to sections
- Active section highlighting

## Customization

### Content
Edit `src/content/homeContent.js` to update text, images, and icons.

### Styling
Modify Tailwind classes in component files. Custom theme can be configured in `tailwind.config.js`.

### Images
Replace placeholder images in `public/images/` with actual school photos.

## License

This project is proprietary to Shams Aluloom School.
