# You Matter — with Distinct Youngsters

The installable PWA is named **You Matter**. It opens on **Distinct Youngsters**, the complete quiz experience, and includes a You Matter link for reflection, stories, gallery, and live-session features. The You Matter page and all of its local photos and support page are packaged inside this PWA folder at `D2S.html`, `support.html`, and `New folder/`, so navigation and cached assets no longer depend on files outside the app folder.

## Distinct Youngsters — School Subject Quiz

A responsive, accessible, installable web app for curious minds, built with plain HTML, CSS, and JavaScript. Full practice uses passwordless email sign-in through Supabase; the free daily challenge needs no account. Learner profiles, access entitlements, and quiz attempts are stored in Supabase. Choose a JSS, SS, or Year class level, a Science, Commercial, or Arts department, and a subject. During the first seven days after the first quiz, participants can select 20, 50, or 60 unique questions. After the trial, the server limits attempts to 20 questions until full access is approved. Answers receive instant explanations, with a percentage score at the end. Participants can move backward to previously answered questions and retain their selected answers. Reflection pathways and free stories remain available in the You Matter experience.

## Run locally

For a quick UI preview, open `index.html` in a modern web browser. No build step or package installation is needed. Browsers restrict loading the JSS 1 Markdown banks from `file://`; serve this folder over local HTTP to test the full curriculum-bank flow. Full-practice accounts remain unavailable until Supabase is configured.

## Configure Supabase

1. Create a Supabase project and run [`supabase/migrations/20261221000000_initial.sql`](supabase/migrations/20261221000000_initial.sql) in the SQL Editor.
2. Enable the Email provider and allow new users to sign up in the Supabase Authentication settings. Configure SMTP for production magic-link delivery. Set the project Site URL and allow the deployed quiz URL as a redirect.
3. Copy the project URL and its public anon/publishable key into `supabase-config.js`. These are browser-visible values protected by the migration's row-level security policies. **Never put a Supabase service-role key in this app.**
4. Deploy the static folder over HTTPS. Account creation, sign-in, trial checks, access requests, and result saving require a connection to the configured Supabase project. The no-account daily challenge remains available offline.

The Supabase JavaScript client is loaded on demand from esm.sh when an account feature is used; there is no build step.

## Install on Windows or Android

The app must be served from a secure HTTPS website to be installable and to enable offline support. Deploy this folder to a static HTTPS host (for example, GitHub Pages), then open the published address:

- **Windows:** In Microsoft Edge or Chrome, use the install icon in the address bar or the browser menu and choose **Install You Matter**.
- **Android:** In Chrome, tap the browser menu and choose **Install app** or **Add to Home screen**.

After installation, the app shell and all three JSS 1 question-and-answer source files are precached. Gallery photos are cached as they are viewed, rather than all being downloaded during installation. Once the JSS 1 banks have been loaded, they can be used for the daily challenge offline. Full-practice account operations require a connection. Opening the local `index.html` file is only a preview; browser installation and service workers do not work from `file://` URLs.

## Features

- Science, Commercial, and Arts departments with subject-specific quizzes
- Available subjects include Mathematics, Integrated Science, English Language, Physics, Chemistry, Biology, Further Mathematics, Agricultural Science, Computer Studies / ICT, Geography, Economics, Commerce, Financial Accounting, Business Studies, Marketing, Office Practice, Literature in English, Government, History, Civic Education, and Religious Studies (CRS / IRS)
- Required candidate name, age, class, subject, and question-count details
- Learner class-level selector: Year 6–12, JSS 1–3, or SS 1–3. The current curriculum-matched sets are JSS 1 Mathematics, Basic Science, and English Studies; other subjects use general practice banks and are not filtered by class level.
- Optional Mathematics exam-practice tracks: WAEC-style, NECO-style, JAMB/UTME-style, and GCSE-style. These are original practice questions, not official examination papers.
- Every subject has at least 60 unique questions; quiz rounds offer 20, 50, or 60 questions during the seven-day trial and are capped at 20 questions after the trial without full access
- Dark high-contrast interface with navy, electric blue, and yellow accents
- No per-question countdown is enabled in the current configuration
- Installable Progressive Web App (PWA) for offline quiz access after the first online installation
- Shuffled questions, answer choices, progress indicator, and score
- Immediate right/wrong feedback with a brief explanation
- Previous-question navigation retains answered choices and prevents score changes from revisiting
- Final percentage, score summary, and replay option
- Responsive layout, keyboard-friendly controls, and reduced-motion support
- A seven-day trial starts on the server with the learner's first quiz attempt. After it expires, the server limits unauthorised attempts to 20 questions; approved entitlements allow rounds up to 60.
- Passwordless Supabase email links, row-level protected learner profiles, server-recorded quiz attempts, and a global Sign out action.
- With consent (and parent/guardian approval for participants under 18), learner profile data is stored in the configured Supabase project. Payment approval requests are saved there for manual review.
- No local build dependencies; the Supabase JavaScript client is dynamically imported only when account features are used.

**Question-bank content status:** Subject practice banks contain original questions and should be checked against the applicable school scheme of work before formal assessment use. The three Nigeria JSS 1 curriculum sets remain working drafts. WAEC, NECO, JAMB/UTME, and GCSE tracks continue to use their existing exam-style banks, which are not official examination papers.

## Exam question sources

The [exam-extractor](exam-extractor/README.md) folder provides a rights-cleared API/import pipeline, provenance and licence validation, and generation of the bank consumed by the quiz. It currently includes 150 original CC0 math practice questions for each WAEC-style, NECO-style, JAMB/UTME-style, and GCSE-style track. These are not copied official papers and are not yet teacher-verified against current syllabuses. It does not crawl AQA, Pearson Edexcel, or OCR past-paper pages: publicly viewable/downloadable papers are not automatically licensed for republication. See [the source review](exam-extractor/source-review.md). Until verified API documentation and content reuse terms are supplied for Alikho and the unnamed educational API, their provider entries remain configuration placeholders. No API credentials should be placed in the browser app.

## Manual access approval and security limits

Access requests are stored in the Supabase `access_requests` table. The administrator reviews the request and payment proof sent to adesanya.adegbemi@gmail.com, then grants access in the Supabase SQL Editor. Replace the placeholder UUID and plan as appropriate:

```sql
insert into public.user_entitlements (user_id, active, plan, expires_at, approved_at)
values ('<AUTH_USER_UUID>', true, 'monthly', now() + interval '30 days', now())
on conflict (user_id) do update
set active = excluded.active,
    plan = excluded.plan,
    expires_at = excluded.expires_at,
    approved_at = excluded.approved_at,
    updated_at = now();
```

The site uses only the public anon/publishable key. Row-level security lets learners read their own profile, entitlement, attempts, and access requests; privileged entitlement changes are made from the Supabase dashboard, never from browser code. Do not collect or store payment-card details. Obtain participant consent and parent/guardian approval for minors, and review applicable privacy requirements before launch.

The SQL RPC records quiz attempts and applies the 20-question post-trial limit. However, question banks and answer-checking remain in the static browser app, so a determined user can inspect downloaded questions or modify the client. This implementation is not DRM or a tamper-proof content paywall; stronger content protection requires serving questions and validating answers from trusted server-side code.

## You Matter story updates

The You Matter page keeps its stories freely readable by all visitors. Stories are original page content in D2S.html. The site does not scrape or copy story text from Google; Google search results and book previews do not grant permission to republish copyrighted text. New stories should be original or supplied from a source with reuse rights.

Class/age stage is estimated from common formats such as Grade 6, Year 6, Class 6, JSS 1, or SSS 1. The participant chooses the target examination standard separately. Current question content still needs item-by-item review against the selected exam syllabus before it can be described as WAEC, NECO, JAMB/UTME, or GCSE standard.
