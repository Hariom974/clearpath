# ClearPath — Make any page readable for everyone

Built by **Hariom Kushwaha** for **AWS Amplify Your Ideas** (Social Good category, #social-good).

> Working demo. The 60-document library is sample data, clearly labelled. The audit, simplify, read-aloud and reading modes run for real in your browser — your text never leaves your device.

## The problem
Cities, clinics, schools and banks send notices millions of people cannot read: long sentences, bureaucratic words, tiny text. 1.3 billion people live with significant disability, and many more read in a second language or on a cracked phone in bright sun.

## What it does
- **Accessibility audit** — one honest 0–100 score from sentence length, hard words, ALL-CAPS and text walls, with plain fixes.
- **Plain-language simplify** — "utilize assistance prior to" becomes "use help before".
- **Read aloud** — built-in speech, no account, no upload.
- **Reading modes** — text size to 34px, high contrast, wide spacing for dyslexia and low vision.
- **Sample library** — 60 everyday documents (bus, clinic, school, bank…) scored and searchable.
- **Copy & report download** — share the clear version or the audit report in one click.

## How it works
Paste text → audit scores it → simplify rewrites hard words → reshape with size/contrast/spacing → listen or share. Everything is client-side React + TypeScript, so it is fast, private and free to run.

## Run it
```bash
npm install
npm run dev
npm test
npm run build
```
Deploy: AWS Amplify (see `amplify.yml`) or any static host. Cost on Amplify free tier: **$0** for this static app at demo scale.

## Honest limits
Simplify uses a curated plain-language dictionary, not a full AI rewrite yet. Read-aloud quality depends on the device voice. Next: Amplify-hosted AI simplification, Hindi/Spanish voices, and a browser extension.
