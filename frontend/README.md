# KubeView Frontend

Modern, minimal frontend for KubeView Platform built with Next.js.

## Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Lucide Icons** - Modern icon set

## Design Philosophy

- **Futuristic**: Terminal-inspired aesthetics
- **Minimal**: Clean, blocky design with generous spacing
- **Coder Aesthetic**: Monospace fonts for data, sans-serif for UI
- **Dark Mode**: Kubernetes blue accents on dark background

## Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open browser
open http://localhost:3000
```

## Environment Variables

Create `.env.local`:

```bash
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

## Pages

- `/` - Cluster overview dashboard
- `/namespaces` - List all namespaces
- `/pods` - View pods in namespace
- `/deployments` - Coming in Phase 3
- `/services` - Coming in Phase 3

## Features

- ✅ Real-time data fetching (5s revalidation)
- ✅ Responsive grid layouts
- ✅ Status badges with color coding
- ✅ Hover effects and transitions
- ✅ Keyboard-accessible navigation
- ✅ Clean, minimal UI

## Development

```bash
# Run dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Type check
npm run type-check
```
