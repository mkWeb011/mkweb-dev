# UTM conventions

Lowercase, hyphens, no spaces. Build links with `npx tsx web/scripts/utm.ts <url> <source> <medium> <campaign> [content]`.

| Where | utm_source | utm_medium | utm_campaign |
|---|---|---|---|
| Cold email (domain A/B) | `coldemail` | `email` | `2026-12-agency-outreach` |
| LinkedIn post | `linkedin` | `social` | `2026-12-free-audit` |
| LinkedIn DM | `linkedin` | `dm` | `2026-12-agency-outreach` |
| Upwork proposal | `upwork` | `proposal` | `2026-12-upwork` |
| Email signature | `signature` | `email` | `2026-12-always-on` |

v1.8: `utm_campaign` is always `<yyyy-mm>-<name>` (master prompt §5). Full table in `README.md`.

`utm_content` = variant (e.g. `subject-a`). Never put personal data in UTMs.
