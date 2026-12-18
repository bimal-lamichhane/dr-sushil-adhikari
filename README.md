# Dr. Sushil Adhikari – Professional Website

Nepali, responsive static HTML/CSS/JS website. No server, database, build dependencies, or runtime secrets.

## Local preview

Open index.html in a browser, or serve the repository with any local static server.

## GitHub Pages

Publish the main branch from /(root) using Settings > Pages > Deploy from a branch.
.nojekyll disables Jekyll processing.

## Cloudflare Pages

Connect the GitHub repository to a new Pages project:
- Framework preset: None
- Production branch: main
- Build command: exit 0
- Build output directory: .
- Root directory: repository root (default)

Cloudflare automatically deploys new commits to main. _headers supplies static response security headers on Cloudflare.
Do not set a custom domain until the domain name is confirmed. If using both hosts, use Cloudflare as the canonical production URL once it is confirmed.

## Before public release
Confirm current hospital affiliation and OPD times, NMC registration, approved portrait and contact information with the physician. The appointment section currently provides official hospital contact links; no direct booking or patient-data collection is implemented.
