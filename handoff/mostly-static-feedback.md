# Bug and feature reports through Mostly Static (punch list item 239)

Received 2026-12-05 from the agent working in `~/Dropbox/python/mostly_static`, pasted in by Stephan. Not scheduled; stored only. Mostly Static is Stephan's hosted service for static sites. Its feedback intake is built and reviewed but **not deployed**: the host is undecided, so `{BASE}` below is a placeholder until then. Goal: users can report bugs and request features with no GitHub account.

## 1. App: Help > Report a Bug / Request a Feature

- Today `src/common/feedback.ts` builds a prefilled GitHub issue URL on `eristoddle/veneer-feedback` and opens it. Change it to POST JSON to `{BASE}/v1/feedback`, keeping the preview the user approves first and the "Copy report" fallback.
- **Decision for Stephan first:** this contradicts NFR-5 ("the app never sends a report itself"). Either rewrite NFR-5 (send only after the user clicks Send in the preview) or keep GitHub as an option.
- JSON body (all limits enforced on the server; over a limit = 422):
  - `site_key`: the Veneer app's site key (public, created at deploy)
  - `kind`: `"bug"` | `"feature"`
  - `title`: 1-200 chars (the [Bug]/[Feature] prefix is no longer needed)
  - `body`: 1-10000 chars (same headed sections as the current forms)
  - `request_kind`: optional, `"plugin"` | `"skill"`, features only
  - `email`: optional, ≤254; the form must say it is used only for updates about this item
  - `app_details`: optional `{veneer_version≤40, os_version≤80, editing_mode≤40, plugins:[{name≤100, version≤40}] ≤100}`
  - `error_report`: optional `{plugin≤100, plugin_version≤40, code≤100, message≤300, stack≤8000}`
  - `website`: honeypot; always send `""` or omit it
- Success: `201 {"ok": true, "id": "<public id>"}`; show the id as a reference. Errors: `{"error": "<code>", "fields": [...]}`; 429 `rate_limited` (5/min, 30/day per IP); 503 means try later. The server re-scrubs paths, emails, and secrets, but keep the app's own scrubbing.
- Origin: the app's site allows requests with **no** Origin header, so send from the main process (Node fetch). A renderer fetch sends an `app://` or `null` Origin, which gets 403 unless that exact origin is added to the site.

## 2. Site (veneerwritingapp.com)

- Optional feedback page: a plain HTML form POST to `{BASE}/v1/feedback` with hidden `site_key`, an empty hidden `website` field, and the same top-level fields as above (nested `app_details`/`error_report` are JSON only). Turnstile is on for the site, so it needs Cloudflare's widget script (field `cf-turnstile-response`). After a post the browser is redirected to the site's configured success or error URL.
- "What's new / fixed" list: `GET {BASE}/v1/sites/{site_key}/shipped?kind=bug|feature&limit=1..100&before=<ISO date>` → `{"items":[{public_title, public_summary, kind, version, shipped_at}]}`. Only approved public text is returned. Cached 5 minutes, so build time or client side both work.

## 3. veneer-feedback repo

Keep it. The triage agent on the mini PC will open GitHub issues and PRs there after Telegram approval; users never need an account.
