# Credit Boost Store

A premium MLBB (Mobile Legends: Bang Bang) diamond top-up and reseller ecommerce platform with a dark neon gaming aesthetic.

## About

Credit Boost Store is India's fastest MLBB top-up platform, offering instant diamond delivery, competitive pricing, and 24/7 support. The site features a futuristic gaming design with glassmorphism cards, neon glow effects, animated gradients, and live order notifications.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start (SSR) |
| Router | TanStack Router v1 (file-based) |
| Frontend | React 19 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + custom CSS |
| Fonts | Orbitron, Rajdhani, Share Tech Mono (Google Fonts) |
| Icons | Lucide React |
| State | React Context + useReducer (cart) + localStorage |
| Deployment | Netlify |

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero, offers, diamond packages, features, reviews, FAQ |
| `/topup` | Diamond Top-Up — package selector with UID/Server input |
| `/weekly-pass` | Weekly & Monthly Passes — pass comparison and purchase |
| `/checkout` | Checkout — cart review, coupon codes, payment form |
| `/contact` | Contact & Support — form, WhatsApp, social links |
| `/track-order` | Order Tracking — real-time delivery status |

## Running Locally

```bash
npm install
npm run dev
```

The dev server starts at `http://localhost:3000`. For Netlify features (edge functions, etc.), use:

```bash
netlify dev
```

which starts at `http://localhost:8888`.

## Key Features

- Dark neon gaming UI (blue/purple glow theme)
- Fully mobile responsive
- Cart system with localStorage persistence
- Coupon code system (try: BOOST20, NEWUSER, MLBB10)
- Live order notification ticker
- Countdown offer banner
- Order tracking with step progress
- WhatsApp support button (fixed)
- Discord/Telegram/Instagram/YouTube social links
