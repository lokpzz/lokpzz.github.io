# lokpzz · Personal Website

A lightweight personal website and 408 Computer Networks study planner, built with plain HTML, CSS, and JavaScript. The pages can be hosted as static files on GitHub Pages; no application build step is required.

## Pages

- **Home** — personal introduction, interests, site updates, and links to the study planner.
- **Study Plan** — a seven-week Wangdao Kaoyan 408 Computer Networks plan, chapter knowledge notes, reviews, daily logs, calendar, and progress summaries.

## Features

### Study planner

- Seven-week plan with a four-day framework sprint in Week 1, core study in Weeks 2–5, catch-up in Week 6, and acceptance in Week 7.
- Chapter-level knowledge summaries, mastery tracking, chapter acceptance checklists, and saved knowledge.
- Daily study logs with optional study method, practice outcome, workload, and chapter or knowledge-point association.
- Spaced review, calendar, progress summaries, and conflict-aware cross-device data sync.
- Automatic local saving, with manual cloud upload and manual two-way sync.
- JSON backup and restore.

### Data and privacy

- Study data is stored in the browser using local storage and IndexedDB.
- Supabase is optional. Without login, the planner remains in local-only mode.
- The browser uses a Supabase **Publishable Key** only. Never put a Secret Key, `service_role` key, or database password in this repository.
- Cloud sync stores the planner data snapshot in the `public.study_data` table. The `sync_study_data` function performs version checks; conflicts require a choice rather than silently replacing either copy.
- Daily study notes are personal and should not be displayed publicly.

## Tech

- Semantic HTML
- CSS, including responsive layouts
- Vanilla JavaScript
- Browser storage: `localStorage` and IndexedDB
- Optional Supabase Auth and Postgres JSONB storage

## Run locally

You can open `index.html` directly for a quick preview. For Supabase authentication and module loading, serve the folder over HTTP, for example:

    python -m http.server 8000

Then open http://localhost:8000.

## Deploy with GitHub Pages

1. Push the contents of this directory to the repository branch you want to publish.
2. In GitHub, open **Settings → Pages**.
3. Choose **Deploy from a branch**, select the branch and the repository root (`/`), then save.
4. Open the published site and verify both `index.html` and `study-plan.html`.

Use relative asset paths so the pages also work when published from a repository subpath.

## Optional Supabase setup

The study page includes fields for the Project URL and Publishable Key. Configure these on each browser/device, then sign in and use **Upload local data** or **Sync now** as needed. Cloud sync requires the database objects and row-level security policies expected by the page:

- `public.study_data` with `user_id`, `data`, `version`, `updated_at`, and `last_operation_id`.
- `public.sync_study_data(jsonb, bigint, uuid)` returning `status: "ok"` or `status: "conflict"`.
- Authenticated users can read only rows where `user_id = auth.uid()`. Writes are performed through the protected sync function.

Supabase’s built-in email provider has low sending limits; configure custom SMTP for regular use.

## Project structure

    homepage-main/
    ├── index.html
    ├── study-plan.html
    ├── README.md
    └── static/
        ├── css/
        ├── fonts/
        ├── img/
        ├── js/
        └── svg/

## Content note

The chapter outline follows the common Wangdao 408 Computer Networks sequence. Confirm details against the edition of the book and exam outline you use.
