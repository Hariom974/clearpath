# ClearPath: Making Every Page Readable for Everyone

#social-good

A quick note first: ClearPath is a working demo. Its library of sixty everyday documents is sample data, clearly labelled. But the audit, the plain-language simplifier, the read-aloud voice and the reading modes all run for real, in your browser, on text you paste yourself.

## The problem nobody sees

Every day, cities, clinics, schools and banks send out text that millions of people cannot read. A bus notice says passengers should "utilize an alternative corridor approximately between 9 AM and 5 PM" and "request assistance prior to boarding". A clinic letter buries the one thing you must bring inside three long sentences. A school form warns that incomplete applications "will not be processed" without saying, in plain words, what complete means.

The World Health Organization estimates that 1.3 billion people live with significant disability. Add older readers, people with dyslexia or low vision, people reading in a second or third language, and anyone squinting at a phone in bright sunlight, and the audience for readable text is most of humanity. Yet the text that matters most — health, money, transport, education — is written in the hardest language of all.

Existing tools split the problem. Readability checkers score text but do not fix it. Screen readers read aloud but do not simplify. Browser reader modes enlarge text but leave bureaucratic words untouched. ClearPath does all four jobs in one calm screen: score it, simplify it, reshape it, and read it aloud.

## What ClearPath does

Paste any notice, letter or form. Instantly you get one honest score out of 100, built from sentence length, very long words, ALL-CAPS shouting and unbroken walls of text — each issue explained in plain language with a fix. One click on "Simplify language" rewrites bureaucratic vocabulary into words people actually use: utilize becomes use, assistance becomes help, prior to becomes before, approximately becomes about. The reader panel reshapes the result with text up to 34 pixels, a true high-contrast mode, and wide letter and line spacing that helps dyslexic readers track each line. "Read aloud" speaks the clear version using the device voice, with no account and no upload. A searchable library of sixty sample documents — bus notices, clinic letters, school forms, bank updates in six languages — shows how everyday text scores today, and any document can be saved, copied in its clear form, or downloaded as an audit report.

Privacy is a feature, not a footnote. Because everything runs client-side, a medical letter pasted into ClearPath never leaves the reader's device. For the people this tool serves, that trust matters as much as the score.

## How I built it

ClearPath is a React and TypeScript single-page app, built for the AWS Amplify Your Ideas competition and deployed on the AWS Amplify free tier. The audit engine is a small, tested TypeScript module: it tokenises sentences and words, measures average sentence length, long-word density and capitalisation, and turns those signals into a score with human-readable reasons. The simplifier uses a curated plain-language dictionary of bureaucratic terms mapped to everyday words, preserving capitalisation. Read-aloud uses the Web Speech API already present in browsers, so there is no audio server to pay for. The interface follows the same rules it preaches: large type, generous spacing, keyboard-friendly controls, visible focus, and a contrast mode that passes the checks it lists. Unit tests cover the scoring and simplification logic, and a Playwright click audit exercises every control before release.

## What it costs to run

ClearPath is a static app of about 74 kilobytes gzipped. On the AWS Amplify free tier, hosting and bandwidth for a demo-scale audience cost **zero dollars**. There is no database, no API key and no per-request AI bill, because the intelligence ships with the page. That means a school, clinic or city office could adopt ClearPath for the price of a link — which is exactly the point. Accessibility that needs a budget meeting rarely happens; accessibility that is free and instant does.

## What's next

Next I want AI-powered simplification hosted on Amplify for sentences a dictionary cannot fix, Hindi and Spanish read-aloud voices for the communities around me, and a browser extension that brings ClearPath to any page with one tap. The goal stays the same: no one should miss a bus, a clinic visit or a school deadline because a notice was written to impress instead of to be understood.

ClearPath was built by Hariom Kushwaha for AWS Amplify Your Ideas, in the Social Good category.
