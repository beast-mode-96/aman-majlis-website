# Try Aman Majlis — Personal Core / API

One person, one 96 login. The Personal tier is **FREE** (see
[LICENSE](LICENSE) for Company and Enterprise terms). This package is
the public contract and client only — the protection core stays
private.

**Please try it and tell us what breaks.** Honest limit first: the
server reports `productionReady: false`, and nothing here should
protect real customer data yet.

## 1. Live checks (no account, no key)

- Product: https://mena-social-site.sultanramzanrana.workers.dev/
- Health: https://msr4096.com/api96/health
- Capabilities: https://msr4096.com/api96/capabilities
- Source: public repository creation pending (intended: beast-mode-96/aman-majlis-website, api/ folder); this package is ready to publish unchanged

```sh
curl -s https://msr4096.com/api96/health
curl -s https://msr4096.com/api96/capabilities
```

## 2. Run it (Node 18+)

```sh
node test_client.mjs
node example.mjs          # offline
node example.mjs --live   # live health + capabilities
```

```js
import { createClient } from "./client.mjs";

const client = createClient({ username: "your-96-username" });
console.log(await client.selfCheck()); // productionReady as reported

// Fresh approval for one important action; gateToken comes from the
// device confirmation flow (single-use). Only an opaque reference
// and its digest reach the API, never customer content.
const ok = await client.freshApproval({
  action: "moderate", target: "item-reference-1", gateToken });
```

## 3. Honest limits

- Frontend: live. Backend: live.
- Free backend and website were live at last check (2026-12-24); phone confirmation, moderation secret handling, login enforcement and clearance are still pending. Never claim 100% safe.
- `productionReady: false` until the device-bound phone test and an
  independent review pass.

## 4. Report what you find

Open an issue on the source repository above or write to
ceo@msr4096.com. Include the exact URL or file, what you expected,
and what happened. Never send passwords, passphrases, recovery
phrases, private keys or customer data.
