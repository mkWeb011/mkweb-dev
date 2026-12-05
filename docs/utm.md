# UTM conventions

Lowercase, hyphens, no spaces. Build links with `npx tsx web/scripts/utm.ts <url> <source> <medium> <campaign> [content]`.

| Where | utm_source | utm_medium | utm_campaign |
|---|---|---|---|
| Cold email (domain A/B) | `coldemail` | `email` | `agencies-2026-12` |
| LinkedIn post | `linkedin` | `social` | `post-<topic>` |
| LinkedIn DM | `linkedin` | `dm` | `agencies-2026-12` |
| Upwork proposal | `upwork` | `proposal` | `<job-type>` |
| Email signature | `signature` | `email` | `always-on` |

`utm_content` = variant (e.g. `subject-a`). Never put personal data in UTMs.
