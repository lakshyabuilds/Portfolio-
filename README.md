# Techiral: AI Commercial Production Website

A premium, mobile-first website for Techiral, built with Next.js (App Router, static export), TypeScript and Tailwind CSS.

Content is managed through **Pages CMS** (https://app.pagescms.org), which saves JSON files to this GitHub repository. **Netlify** rebuilds and publishes the site on every save. There is no database, no backend and no separate admin login.

## Architecture

| Layer        | Tool                                              |
| ------------ | ------------------------------------------------- |
| CMS          | Pages CMS (GitHub authentication, configured in `.pages.yml`) |
| Content      | JSON files in `content/` and uploads in `public/uploads/` |
| Storage      | GitHub repository                                 |
| Build        | `next build` with `output: "export"` (static HTML in `out/`) |
| Hosting      | Netlify (GitHub-connected, configured in `netlify.toml`) |

## Content folders

| Folder                  | Pages CMS collection | Purpose                                         |
| ----------------------- | -------------------- | ----------------------------------------------- |
| `content/site.json`     | Website Settings     | Brand, hero, section visibility, SEO, contact, social |
| `content/projects/`     | Portfolio Projects   | Commercial projects (YouTube videos, thumbnails) |
| `content/services/`     | Production Formats   | Service cards (formats)                         |
| `content/pricing/`      | Pricing Packages     | Pricing packages (empty price = "Request a Quote") |
| `content/process/`      | Production Process   | Process steps                                   |
| `content/testimonials/` | Testimonials         | Genuine client testimonials                     |
| `content/faq/`          | FAQ                  | Questions and answers                           |
| `content/comparisons/`  | Before and After     | Original vs final comparisons                   |

Empty folders contain a `.gitkeep` file. Pages CMS ignores it.

## Local development (optional)

```bash
npm install
npm run dev      # preview at http://localhost:3000
npm run build    # static export to ./out
```

## Setup

1. Push this repository to GitHub.
2. Netlify: "Add new site" → "Import an existing project" → select the repo. The build settings come from `netlify.toml` (`npm run build`, publish `out`).
3. Pages CMS: open https://app.pagescms.org, sign in with GitHub, install the Pages CMS GitHub App on the repository, then open the repository. Pages CMS reads `.pages.yml` automatically.
4. Edit content in Pages CMS. Each save commits to GitHub, and Netlify publishes the update automatically.

## Video rules

- Upload videos to YouTube as **Unlisted** and paste the link into the CMS.
- Accepted formats: `youtube.com/watch?v=…`, `youtube.com/shorts/…`, `youtu.be/…`, `youtube.com/embed/…`, or a bare video ID.
- Videos load only when a visitor presses Play (privacy-enhanced `youtube-nocookie.com` embed).
- Thumbnails: upload a custom thumbnail in the CMS, or leave it empty to use the YouTube thumbnail.

## Pricing rules

- Prices are never hard-coded. Enter the price in the CMS only.
- Currency: `INR` (₹), `USD` ($) or `Custom` (enter your own symbol or code).
- Empty price shows **Request a Quote**.
- Packages can be disabled, highlighted, reordered and given custom button labels and links.

## Project inquiry

The inquiry form does not store data. It opens WhatsApp with a pre-filled message to the number set in the CMS.
