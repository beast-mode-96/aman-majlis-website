# Aman Majlis — Personal Core / API Package

**Try it:** [TRY-IT.md](TRY-IT.md) · **Licence:** [LICENSE](LICENSE)
(Personal FREE, Company USD 499/month, Enterprise from USD 4,999/month)

A personal-use social space for the Middle East, South Asia and Africa: offers banned, personal posts allowed, adults 18+ only, no endless scroll, friends capped, Pages are Follow-only. Message plaintext is never readable server-side.

This folder is the public, single-person (Personal) core/API package:
the client contract, one example and tests. The protection core,
formulas, private backend code and customer data stay private and are
never published here.

## Honest status (checked 2026-12-24/25)

| Surface | Status |
|---|---|
| Frontend | live — https://mena-social-site.sultanramzanrana.workers.dev/ |
| Backend | live |
| 96 health / capabilities | Live on msr4096.com, report `productionReady: false` |
| Production ready | **No** — `productionReady: false` |

Free backend and website were live at last check (2026-12-24); phone confirmation, moderation secret handling, login enforcement and clearance are still pending. Never claim 100% safe.

Nothing here should protect real customer data yet. The device-bound
phone test and an independent review must pass before any production
claim.

## What is in this folder

- `client.mjs` — small public client. Stores nothing, sends no
  customer content, fails closed on any refusal.
- `example.mjs` — offline example; `--live` adds live health checks.
- `test_client.mjs` — tests, mock server only.
- `TRY-IT.md` — quick start and honest limits.
- `LICENSE` — Personal FREE / Company / Enterprise terms.

## Rules every integration must keep

1. One 96 login. No per-product signup, password or account.
2. Customer data stays with the customer, sealed on their device.
   Only an opaque reference or digest reaches the API — never readable
   content, messages, files, voice or passwords.
3. Important actions need fresh confirmation bound to the exact
   product, action and target. One product's approval never opens
   another.
4. Refused, expired, offline or mismatched means nothing changes.
5. Quantum wording is "quantum-ready, both required" once deployed —
   classical and post-quantum both required, one fails, signing
   stops. No stronger claim is made.
