import fb1 from "@/assets/fb1.webp"
import fb2 from "@/assets/fb2.webp"
import fb3 from "@/assets/fb3.webp"
import minoDashboard from "@/assets/mino-dashboard.webp"
import minoArticles from "@/assets/mino-articles.webp"
import minoEditor from "@/assets/mino-article-edit.webp"
import minoBuilder from "@/assets/mino-builder.webp"
import minoMedia from "@/assets/mino-media.webp"
import newarixHome from "@/assets/newarix-home.webp"
import newarixDetail from "@/assets/newarix-detail.webp"
import newarixSchedule from "@/assets/newarix-schedule.webp"
import type { Project } from "./types"

export const projects: Project[] = [
  {
    title: "Mino",
    tagline: "Self-hosted, multi-site headless CMS",
    description:
      "A lightweight headless CMS that manages many websites from one admin panel and one PostgreSQL database. It covers the parts of Strapi most projects use, in a single 15 MB Go binary that runs in about 30 MB of memory.",
    features: [
      "Multi-site: separate content types, media, API tokens and REST API per website",
      "Content-Type Builder with 12 field types, relations, validation and safe schema migrations",
      "Strapi-style REST API: filters, sorting, pagination, field selection, populate",
      "S3-compatible media storage (AWS S3, Cloudflare R2, MinIO) or local disk",
      "Per-site roles, \"own entries only\" rules, draft & publish workflow",
    ],
    stack: ["Go", "chi", "PostgreSQL", "pgx", "HTMX", "Alpine.js", "Tailwind", "Docker"],
    images: [minoDashboard, minoArticles, minoEditor, minoBuilder, minoMedia],
    githubUrl: "https://github.com/JaldabirDangol/mino",
  },
  {
    title: "Newarix",
    tagline: "Anime & manga discovery and tracker",
    description:
      "Discover anime and manga, follow the weekly airing schedule, and track every episode and chapter. Catalog data comes from the Jikan (MyAnimeList) API; accounts, lists, history and favorites live in Postgres.",
    features: [
      "Weekly airing schedule, search and detail pages backed by Jikan",
      "Episode and chapter tracking, watch lists, history and favorites",
      "Built-in manga reader using the MangaDex API with saved progress",
      "Redis caching, JWT sessions, strict CSP and a documented security review",
      "Unit tests with Vitest and end-to-end tests with Playwright",
    ],
    stack: ["TypeScript", "TanStack Start", "React 19", "Drizzle", "PostgreSQL", "Redis", "Tailwind"],
    images: [newarixHome, newarixDetail, newarixSchedule],
    githubUrl: "https://github.com/JaldabirDangol/Newarix",
    liveUrl: "https://newarix.vercel.app",
  },
  {
    title: "Collaborative Whiteboard",
    tagline: "Real-time multiplayer canvas",
    description:
      "A collaborative whiteboard where several people draw on the same board at once, with changes synced live between clients.",
    features: [
      "Real-time sync with Yjs CRDTs, so edits merge without conflicts",
      "Canvas drawing and shapes rendered with Konva",
      "Express 5 + Prisma backend with JWT auth and file uploads",
      "Client state with Zustand and server state with TanStack Query",
    ],
    stack: ["TypeScript", "Next.js", "Yjs", "Konva", "Express", "Prisma", "PostgreSQL"],
    githubUrl: "https://github.com/JaldabirDangol/whiteboard-collaboration",
    liveUrl: "https://whiteboard-collaboration.vercel.app",
  },
  {
    title: "Facebook Clone",
    tagline: "Full-stack social network",
    description:
      "A full-stack social media app inspired by Facebook, built with MongoDB, Express.js, React and Node.js.",
    features: [
      "User auth (JWT), real-time chat & notifications (Socket.IO)",
      "Post, like, comment, share and save functionality",
      "Friend system with suggestions & mutual friends",
      "Profile update, password change and account deletion",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Socket.IO", "Tailwind"],
    images: [fb1, fb2, fb3],
    githubUrl: "https://github.com/JaldabirDangol/Facebook-clone",
    liveUrl: "https://facebook-clone-8wcd.onrender.com",
  },
  {
    title: "E-commerce with Dashboard",
    tagline: "Storefront and admin dashboard",
    description:
      "An e-commerce store with a full admin dashboard for managing products, orders and customers.",
    features: [
      "Auth.js authentication with a Prisma adapter",
      "Stripe checkout and order history",
      "Admin tables for products, orders and users (TanStack Table)",
      "Seeded data and tests with Vitest",
    ],
    stack: ["TypeScript", "Next.js", "Prisma", "PostgreSQL", "Stripe", "Tailwind"],
    githubUrl: "https://github.com/JaldabirDangol/Ecommerce-with-dashboard",
    liveUrl: "https://ecommerce-with-dashboard-phi.vercel.app",
  },
]
