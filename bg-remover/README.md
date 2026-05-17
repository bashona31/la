# BGRemover AI - AI-Powered Background Removal SaaS

A modern, premium AI-powered background removal web application built with Next.js 15, React, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- **AI Background Removal** - Instant, precise background removal using advanced AI
- **Before/After Comparison** - Interactive slider to compare original and processed images
- **Multiple Background Options** - Transparent, solid colors, gradients, custom uploads, blur
- **Batch Processing** - Process up to 50 images at once (Pro plan)
- **HD Downloads** - Export in PNG, WebP up to 4K/8K resolution
- **AI Enhancement Suite** - Photo enhancer, upscaler, shadow generator, smart crop
- **Developer API** - RESTful API with comprehensive documentation
- **User Dashboard** - Upload history, credit management, API keys, settings
- **Subscription Plans** - Free, Pro, and Enterprise with Stripe integration
- **Dark/Light Mode** - Full theme support with glassmorphism UI
- **Mobile Responsive** - Optimized for all screen sizes
- **SEO Optimized** - Full metadata, OpenGraph, structured data

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Auth**: Firebase Authentication
- **Payments**: Stripe
- **Database**: PostgreSQL + Prisma ORM
- **Image Processing**: Remove.bg API / AI Segmentation
- **Storage**: Cloudinary
- **State**: Zustand

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database
- Firebase project
- Stripe account
- Remove.bg API key
- Cloudinary account

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/bg-remover.git
cd bg-remover

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Fill in all required values

# Set up database
npx prisma db push
npx prisma generate

# Run development server
npm run dev
```

### Environment Variables

See `.env.example` for all required environment variables.

## Project Structure

```
bg-remover/
├── prisma/
│   └── schema.prisma          # Database schema
├── public/
│   ├── images/                # Static images
│   └── icons/                 # App icons
├── src/
│   ├── app/                   # Next.js App Router pages
│   │   ├── api/              # API routes
│   │   ├── dashboard/        # Dashboard pages
│   │   ├── tool/             # Background remover tool
│   │   ├── pricing/          # Pricing page
│   │   ├── login/            # Authentication
│   │   ├── register/
│   │   ├── api-docs/         # API documentation
│   │   ├── contact/          # Contact page
│   │   ├── privacy/          # Privacy policy
│   │   └── terms/            # Terms of service
│   ├── components/           # React components
│   │   ├── layout/           # Navbar, Footer
│   │   ├── home/             # Home page sections
│   │   ├── tool/             # Tool components
│   │   └── dashboard/        # Dashboard components
│   ├── hooks/                # Custom React hooks
│   ├── lib/                  # Utilities and integrations
│   ├── providers/            # Context providers
│   ├── styles/               # Global styles
│   └── types/                # TypeScript types
├── tailwind.config.ts
├── next.config.ts
└── package.json
```

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Landing page with hero, features, testimonials |
| Tool | `/tool` | Background remover with all options |
| Pricing | `/pricing` | Plans with Stripe checkout |
| Login | `/login` | Email & social authentication |
| Register | `/register` | Account creation |
| Dashboard | `/dashboard` | Overview with stats |
| History | `/dashboard/history` | Upload history |
| Credits | `/dashboard/credits` | Credit management |
| API Keys | `/dashboard/api-keys` | API key management |
| Settings | `/dashboard/settings` | Account settings |
| API Docs | `/api-docs` | Developer documentation |
| Contact | `/contact` | Contact form |
| Privacy | `/privacy` | Privacy policy |
| Terms | `/terms` | Terms of service |

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/images/remove-bg` | Remove background from image |
| POST | `/api/payments/create-checkout` | Create Stripe checkout |
| POST | `/api/webhooks/stripe` | Stripe webhook handler |
| GET | `/api/users` | Get user profile |
| PUT | `/api/users` | Update user profile |

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## Monetization

- **Free Plan**: 5 images/month with watermark
- **Pro Plan**: $9.99/month - 500 images, HD quality, batch processing
- **Enterprise**: $29.99/month - Unlimited, API access, team management
- **Pay-per-credit**: Additional credits available for purchase
- **Referral Program**: Earn credits by referring new users

## Performance

- Lighthouse score target: 95+
- Lazy loading for all images
- Optimized with Next.js Image component
- CDN delivery via Cloudinary
- Edge-optimized API routes

## License

MIT License - see LICENSE file for details.
