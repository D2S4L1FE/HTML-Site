# You Matter — with Distinct Youngsters

The installable PWA is named **You Matter**. It opens on **Distinct Youngsters**, the complete quiz experience, and includes a You Matter link for reflection, stories, gallery, and live-session features. The You Matter page and all of its local photos and support page are packaged inside this PWA folder at `D2S.html`, `support.html`, and `New folder/`, so navigation and cached assets no longer depend on files outside the app folder.

## Distinct Youngsters — School Subject Quiz

A responsive, accessible, installable web app for curious minds, built with plain HTML, CSS, and JavaScript. Create a learner profile with name, age, class, and email; the same browser keeps the learner signed in until they choose **Sign out**, and restores their details after reload. Choose a JSS, SS, or Year class level, a Science, Commercial, or Arts department, and a subject. During the first seven days after the first quiz, participants can select 20, 50, or 60 unique questions. After the trial, participants without full access are limited to 20 questions per round. Answers receive instant explanations, with a percentage score at the end. Participants can move backward to previously answered questions and retain their selected answers. Reflection pathways and free stories remain available in the You Matter experience.

## Run locally

For a quick preview, open `index.html` in a modern web browser. No build step or package installation is needed.

## Install on Windows or Android

The app must be served from a secure HTTPS website to be installable and to enable offline support. Deploy this folder to a static HTTPS host (for example, GitHub Pages), then open the published address:

- **Windows:** In Microsoft Edge or Chrome, use the install icon in the address bar or the browser menu and choose **Install You Matter**.
- **Android:** In Chrome, tap the browser menu and choose **Install app** or **Add to Home screen**.

After the first online visit, the app shell and all three JSS 1 question-and-answer source files are cached for offline use. The full JSS 1 bank can then be loaded and played without internet. Profile registration emails and access requests still require a connection. Opening the local `index.html` file is only a preview; browser installation and service workers do not work from `file://` URLs.

## Features

- Science, Commercial, and Arts departments with subject-specific quizzes
- Available subjects include Mathematics, Integrated Science, English Language, Physics, Chemistry, Biology, Further Mathematics, Agricultural Science, Computer Studies / ICT, Geography, Economics, Commerce, Financial Accounting, Business Studies, Marketing, Office Practice, Literature in English, Government, History, Civic Education, and Religious Studies (CRS / IRS)
- Required candidate name, age, class, subject, and question-count details
- Class-level difficulty selector: Year 6–12, JSS 1–3, or SS 1–3
- Every subject has at least 60 unique questions; quiz rounds offer 20, 50, or 60 questions during the seven-day trial and are capped at 20 questions after the trial without full access
- Dark high-contrast interface with navy, electric blue, and yellow accents
- No per-question countdown is enabled in the current configuration
- Installable Progressive Web App (PWA) for offline quiz access after the first online installation
- Shuffled questions, answer choices, progress indicator, and score
- Immediate right/wrong feedback with a brief explanation
- Previous-question navigation retains answered choices and prevents score changes from revisiting
- Final percentage, score summary, and replay option
- Responsive layout, keyboard-friendly controls, and reduced-motion support
- A seven-day full-access trial starts with the learner's first quiz. After it expires, participants without full access can select only 20-question rounds; full-access participants can continue to choose up to 60 questions.
- Email-based profile recall and persistent local sign-in save learner details in the same browser/device; a global Sign out action is available from the quiz, setup, and results screens.
- With participant consent (and parent/guardian approval for participants under 18), the participant's name and email are sent to the administrator through FormSubmit on their first quiz. If automatic delivery fails, the page provides an email-app fallback.
- No external libraries or runtime dependencies

**Question-bank content status:** The three Nigeria JSS 1 sets are working drafts and should be checked against the applicable school scheme of work before formal assessment use. The WAEC, NECO, JAMB/UTME, and GCSE tracks continue to use their existing exam-style banks; other subjects continue to use built-in samples unless a rights-cleared subject bank is imported. The interface identifies which bank is connected.

## Exam question sources

The [exam-extractor](exam-extractor/README.md) folder provides a rights-cleared API/import pipeline, provenance and licence validation, and generation of the bank consumed by the quiz. It currently includes 150 original CC0 math practice questions for each WAEC-style, NECO-style, JAMB/UTME-style, and GCSE-style track. These are not copied official papers and are not yet teacher-verified against current syllabuses. It does not crawl AQA, Pearson Edexcel, or OCR past-paper pages: publicly viewable/downloadable papers are not automatically licensed for republication. See [the source review](exam-extractor/source-review.md). Until verified API documentation and content reuse terms are supplied for Alikho and the unnamed educational API, their provider entries remain configuration placeholders. No API credentials should be placed in the browser app.

## Subscription request and approval limits

Participant registration and the access request form submit through FormSubmit to adesanya.adegbemi@gmail.com and require an internet connection. The mailbox may need to be activated by confirming FormSubmit's first verification email. If participant registration delivery fails, the page offers a prefilled email-app fallback; if access-request delivery fails, its form also offers a fallback. Registration forwards only the participant's name and email. Payment instructions show Access Bank account 0065408200. Participants must send proof of payment to the email address; full access should be granted only after payment is confirmed and the request is approved.

This project is still a static front end. Requests can be emailed for manual review, but approval cannot securely synchronize back to a participant's device from email alone. Production approval, payment verification, password-protected sign-in, and cross-device access require a server-side service or payment/authentication provider. Profile details, quiz records, and the active sign-in session are stored only in the participant's browser. Email sign-in is local profile recall, not identity verification or secure authentication; participants using the same browser can access locally stored profiles, and clearing browser storage removes them. Browser-only trial controls can be altered and are not an enforcement mechanism for paid access. Obtain consent before collecting participant details; for minors, obtain parent/guardian approval and follow applicable privacy requirements.

## You Matter story updates

The You Matter page keeps its stories freely readable by all visitors. Stories are original page content in D2S.html. The site does not scrape or copy story text from Google; Google search results and book previews do not grant permission to republish copyrighted text. New stories should be original or supplied from a source with reuse rights.

Class/age stage is estimated from common formats such as Grade 6, Year 6, Class 6, JSS 1, or SSS 1. The participant chooses the target examination standard separately. Current question content still needs item-by-item review against the selected exam syllabus before it can be described as WAEC, NECO, JAMB/UTME, or GCSE standard.
