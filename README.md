# javorvatchkov.com

Personal site for Javor Vatchkov. Layout follows the structure of a large-name portfolio home: hero portrait, intro, work list, and a dark contact footer. Content lives in Postgres so it can be edited without a redeploy.

The hero image is `static/hero.png` (desk and window). Replace that file to change the photograph.

## Local

```bash
npm install
cp .env.example .env
# optional: point DATABASE_URL at a local Postgres
npm run db:migrate
npm run dev
```

Without `DATABASE_URL`, or if Postgres is not running, pages still render from fallback content. The contact form needs the database.

## Railway

1. Create a project and add a **PostgreSQL** service.
2. Add a service from this GitHub repo.
3. On the app service, set:
   - `DATABASE_URL` = `${{Postgres.DATABASE_URL}}`
   - `ORIGIN` = `https://${{RAILWAY_PUBLIC_DOMAIN}}` (or your custom domain)
4. Build uses `npm run build`. Start command is `node build`. Pre-deploy runs `npm run db:migrate`.
5. Generate a public domain under Settings → Networking.

First request seeds profile and work rows if the tables are empty.
