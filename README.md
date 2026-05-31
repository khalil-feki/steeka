# steeka

Luxury fashion creative intelligence storefront built with Next.js, Prisma, and MySQL.

## Local development

1. Start MySQL with Docker:

```bash
docker compose up -d db
```

2. Push schema and seed:

```bash
npx prisma generate
npm run db:push
npm run db:seed
```

3. Start the app:

```bash
npm run dev
```

Open http://localhost:3000.

## API routes

- GET `/api/products` (optional `?limit=4` or `?collection=resort-2026`)
- GET `/api/products/[slug]`
- GET `/api/collections`

## Docker (app + MySQL)

```bash
docker compose up --build
```

App runs on http://localhost:3000 with MySQL on port 3306.
