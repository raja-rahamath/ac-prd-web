# ac-prd-web

Product Landing Page for AgentCare SaaS platform.

## Overview

Public marketing website that:
- Showcases AgentCare features and benefits
- Displays pricing plans
- Provides AI chat assistant (ac-prd-ai)
- Guides visitors to sign up

## Port

- **3005** (Development)

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Chat Widget (connects to ac-prd-ai)

## Setup

```bash
pnpm install
cp .env.example .env
pnpm dev
```

## Related Repos

| Repo | Description |
|------|-------------|
| ac-prd-ai | Product AI Bot (chat backend) |
| ac-prd-admin-api | Product Admin API |
