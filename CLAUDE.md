# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A space-themed interactive portfolio built with Next.js 15, TypeScript, and Tailwind CSS v4. The project showcases AI/LLM exploration and frontend craftsmanship with a cosmos-inspired design system.

## Development Commands

```bash
# Development server with Turbopack (recommended)
npm run dev

# Production build with Turbopack
npm run build

# Start production server
npm start

# Run ESLint
npm run lint
```

The development server runs on `http://localhost:3000`.

## Architecture

### Framework & Tooling
- **Next.js 15.5.4** with App Router (RSC-first architecture)
- **Turbopack**: Enabled for both dev and build for faster compilation
- **TypeScript**: Strict mode enabled, ES2017 target
- **Tailwind CSS v4**: Using the new `@tailwindcss/postcss` plugin
- **Path Aliases**: `@/*` maps to project root for clean imports

### Project Structure

```
app/                    # Next.js App Router pages and layouts
├── layout.tsx         # Root layout with Inter font and metadata
├── page.tsx           # Home page (mission control)
├── globals.css        # Global styles and Tailwind directives
├── about/             # About page route
├── missions/          # Mission-based content routes
│   ├── first-contact/
│   └── mcp-academy/
└── api/               # API routes
    ├── chat/          # Chat API endpoints
    └── cosmos/        # Cosmos-related API endpoints

components/
└── ui/                # Reusable UI components (shadcn/ui style)

lib/
└── utils.ts           # Shared utilities (cn helper for class merging)
```

### Design System

The Tailwind config (`tailwind.config.ts`) defines a custom space/cosmos theme:

**Color Palette:**
- `space.*`: Blue/indigo spectrum (50-950)
- `cosmos.dark`: Primary dark background (#0a0e27)
- `cosmos.darker`: Deeper background (#050810)
- `cosmos.accent`: Apollo gold (#fbbf24)
- `cosmos.signal`: Mission success green (#10b981)

**Custom Animations:**
- `float`: Gentle floating effect (6s ease-in-out)
- `pulse-slow`: Slow opacity pulse (4s)
- `shimmer`: Shimmer effect for loading states

**Typography:**
- Primary font: Inter (Google Fonts) via `--font-inter` variable
- Monospace: Geist Mono via `--font-geist-mono`

### Key Dependencies

**UI/Animation:**
- `framer-motion`: Animation library for interactive elements
- `@radix-ui/*`: Headless UI primitives (select, slider, slot)
- `clsx` + `tailwind-merge`: Class name utilities (via `cn()` helper)

**AI/LLM:**
- `openai`: OpenAI API client for chat/AI features

## Development Patterns

### Utility Functions

**`lib/utils.ts` - `cn()` helper:**
Combines `clsx` and `tailwind-merge` to handle conditional classes and resolve Tailwind conflicts:

```tsx
import { cn } from "@/lib/utils";

<div className={cn(
  "base-classes",
  isActive && "active-state",
  { "error-state": hasError }
)} />
```

### Component Organization

- Place shared UI components in `components/ui/`
- Follow shadcn/ui patterns for component structure
- Use TypeScript interfaces for props
- Leverage Radix UI primitives for accessibility

### Routing

- App Router structure: `app/[route]/page.tsx` for pages
- API routes: `app/api/[route]/route.ts`
- Nested routes: `app/missions/[mission-name]/page.tsx`

### Styling Approach

- Tailwind-first with custom design tokens
- Use `cn()` for dynamic class composition
- Leverage custom animations from theme config
- Dark mode with space/cosmos color palette

## TypeScript Configuration

- Strict mode enabled for type safety
- Path alias `@/*` for imports from root
- Next.js plugin enabled for enhanced IDE support
- ES2017 target for modern JavaScript features
