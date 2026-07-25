# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Next.js 15 personal portfolio website with AI-powered chat, 3D graphics, and advanced animations. Built with TypeScript, Tailwind CSS, and shadcn/ui components.

## Commands

```bash
npm run dev          # Start development server (localhost:3000)
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

### Utility Scripts
```bash
npm run generate-og      # Generate Open Graph images
npm run generate-icons   # Generate app icons
npm run check-seo        # Validate SEO configuration
```

## Architecture

### Directory Structure

```
src/
├── app/              # Next.js App Router - pages and API routes
├── views/            # Feature sections (Hero, About, Experience, Works, etc.)
├── components/       # Reusable components
│   ├── ui/           # shadcn/ui components (Dialog, Form, Input, etc.)
│   └── canvas/       # Three.js 3D components (Ball, Computers, Earth, Stars)
├── lib/              # Services (RAG, Qdrant, embeddings)
├── utils/            # Constants, motion variants, utilities
├── actions/          # Server actions (email)
├── hoc/              # Higher-order components (SectionWrapper)
└── assets/           # Static images
```

### Key Patterns

**Animation System**: Framer Motion variants defined in `src/utils/motion.ts`. All animated components use these shared variants (textVariant, fadeIn, slideIn, zoomIn, staggerContainer).

**Lazy Loading**: Heavy components use `next/dynamic` with loading fallbacks:
```typescript
const TechCloud = dynamic(() => import("@/views/TechCloud"), {
  ssr: false,
  loading: () => <Loader />,
});
```

**Performance Hook**: Use `useShouldDisableAnimations()` to respect `prefers-reduced-motion` and disable animations on mobile.

**Data-Driven Components**: Portfolio content lives in `src/utils/constants.ts` - projects, skills, experience, testimonials, and services are all defined here.

### AI Chat System

RAG-powered chat widget using:
- Google Gemini 2.0 Flash (`@ai-sdk/google`)
- Qdrant vector database for semantic search
- Portfolio data embedded for context-aware responses

API route: `src/app/api/chat/route.ts`
RAG service: `src/lib/rag-service.ts`

### Styling

- Tailwind CSS with HSL-based CSS variables for theming
- Dark mode enabled by default (class-based)
- Custom animations in `tailwind.config.js`: shine-pulse, border-beam, spin-around, slide
- Custom breakpoint: `xs: 450px`

## Environment Variables

Required in `.env.local`:
```
MAIL_JET_API_KEY=
MAIL_JET_SECRET_KEY=
GOOGLE_GENERATIVE_AI_API_KEY=
QDRANT_URL=
QDRANT_API_KEY=
```

## Important Files

- `src/utils/constants.ts` - All portfolio data (projects, skills, experience)
- `src/utils/motion.ts` - Reusable Framer Motion animation variants
- `src/app/layout.tsx` - Root layout with metadata and providers
- `src/app/page.tsx` - Home page composing all view sections
- `next.config.mjs` - Webpack bundle splitting, image optimization settings
- `tailwind.config.js` - Custom colors, animations, and theme configuration
