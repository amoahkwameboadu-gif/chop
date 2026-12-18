# CHOP — Taste the Vibe

CHOP's Ghanaian food ordering website and supporting assets.

## Development preview

This branch is isolated from `main`. The Wrangler configuration is deliberately named `chop-preview` and has no production route.

1. Fetch and switch to the development branch:

   ```bash
   git fetch origin
   git checkout chop-luna-inspired-recreation
   git pull origin chop-luna-inspired-recreation
   ```

2. Start a local preview:

   ```bash
   wrangler dev --config wrangler.jsonc
   ```

3. Open the local address printed by Wrangler (normally `http://localhost:8787`).

To create a separate Cloudflare preview Worker at its `workers.dev` address, run:

```bash
wrangler deploy --config wrangler.jsonc
```

This publishes the isolated `chop-preview` Worker only. It does not update the existing `chop` Worker or the live domain.

## Ordering notes

- Pickup and delivery selection are supported in the front-end flow.
- Orders are prepared as a WhatsApp message to CHOP; the customer must tap Send in WhatsApp.
- This branch does not claim to process online payments or store orders on a server.
- Menu availability and prices are retained from the existing project data pending CHOP's confirmation.
