# ClientFlow CRM - Portfolio Demo

A modern SaaS CRM platform built with Next.js 14, TypeScript, Tailwind CSS,
and shadcn-style UI primitives. Designed to demonstrate enterprise-level
frontend engineering.

## Stack

Next.js 14 (App Router) · TypeScript · Tailwind CSS · shadcn/ui patterns ·
Recharts · @dnd-kit · cmdk · driver.js · Zustand · Lucide React

## Features

- 13 pages - fully responsive desktop / tablet / mobile
- Kanban pipeline with drag-and-drop foundations via @dnd-kit
- Command palette with Cmd+K / Ctrl+K and live lead search
- AI Assistant panel with canned lead insights
- Dashboard and analytics charts with Recharts
- Driver.js onboarding tour on first dashboard visit
- Loading skeletons and empty states
- Dark/light mode persisted in localStorage
- Session CRUD for leads, tasks, and messages through Zustand
- Keyboard shortcuts panel with `?`
- Zambia-localised mock data, Kwacha formatting, and Lusaka businesses

## Demo credentials

Email: demo@clientflow.io
Password: demo1234

## White-label ready

All mock data lives in `/data/*.ts`.
Currency formatting is centralized in `/utils/helpers.ts`.
Rebrand by editing `/data` files and `tailwind.config.ts`.

## Deploy

Push to GitHub, import to Vercel, and deploy.
