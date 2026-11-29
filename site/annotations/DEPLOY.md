# Archive annotations

GitHub Pages serves the reading pages. A Cloudflare Worker accepts public annotations and stores them in D1. The worker verifies note IDs against the archive's generated `annotation-targets.json`.

From the `site/annotations` directory, sign in to the Cloudflare account that owns the configured D1 database with `npx wrangler@4 login`. Apply any pending migrations with `npx wrangler@4 d1 migrations apply wlsa-arc-annotations --remote` and deploy with `npx wrangler@4 deploy`. For a fresh deployment, create a database with `npx wrangler@4 d1 create wlsa-arc-annotations`, update `database_id` in `wrangler.jsonc`, and use `npx wrangler@4 secret put RATE_SECRET` to set a random secret of at least 32 bytes after the first Worker deploy. The secret is used to compute short-lived anonymous rate-limit keys, never to authenticate readers.

Set `site/config/annotations.json` to the worker's HTTPS URL ending in `/annotations`, then publish the Pages site. An empty endpoint hides the annotation controls. For development, `ARC_ANNOTATIONS_URL` overrides the configured endpoint at build time, and `ARCHIVE_ORIGIN` on the worker can point to the local HTTP server.

The site displays names and messages as plain text. An archive maintainer can remove a public annotation in D1 by its numeric ID. The Worker exposes read and create operations only.
