# App Store listing test (version 2.0)

Three listing variants, to find which positioning brings the most organic installs.
Source text: `ios/fastlane/variants/<A|B|C>/<locale>/`. What is uploaded: `ios/fastlane/metadata/<locale>/`.

| | A: See it move | B: Study and pass | C: Understand the universe |
|---|---|---|---|
| Name | Physics.exp: Simulation Lab | Physics.exp: Study & Formulas | Physics.exp: Space & Universe |
| Subtitle | Interactive 3D science sandbox | Lessons, problems and AI tutor | Black hole, relativity, orbits |
| Leads with | figures, playgrounds | lessons, practice, AI tutor | black hole, spacecraft, physicists |
| Live text in | en-US, ru, es-MX, de-DE, fr-FR, pt-BR | en-GB (UK keywords: gcse, revision, maths) | en-AU, en-CA |
| Screenshots | studio variant A (default page) | studio variant B (treatment 1) | studio variant C (treatment 2) |

All three variants exist in all six languages; only one can be live per language. To rotate, copy
another variant's six files into `metadata/<locale>/` (and the promotional text and What's New into
`metadata-release-text/<locale>/`), then run `node fastlane/check_metadata.mjs`.

## How the test runs

- **Screenshots** are a real A/B test: Product Page Optimization in App Store Connect, default = A,
  treatments = B and C, English screenshots for every language. Apple reports conversion per treatment.
- **Text** cannot be A/B tested by Apple. The variants run side by side in different storefronts.
  Compare, per storefront, search impressions and conversion rate (App Analytics → Sources: App Store
  Search), not raw installs: the US, UK and Australia/Canada differ in size and audience.
- Name, subtitle and keywords change only with a new app version. Promotional text can change any time.
- Give each state at least two to three weeks before judging or rotating.

## Why the extra languages matter

The US store also reads the Russian, Spanish (Mexico), French and Portuguese (Brazil) keyword fields.
English (UK) is read in Germany, France, Brazil, Mexico, Russia and Australia. So each language adds
search reach beyond its own country. The es-MX keyword field is split between Spanish terms and spare
English ones for that reason.

## Rules for the text

- The app's content is English. Every non-English listing says so in the description and promotional text.
- Say "hundreds of interactive figures", not "a simulation in every lesson": about 75 of 192 topics
  have a native live figure.
- One subscription is sold, shown as Pro. Free accounts get 3 AI questions a month.
- Keep the sentence that Ask answers are AI-generated. Do not claim a report button until the app has one.
- Spacecraft orbits are simulated: do not say "live tracking". Do not claim offline use.

## Open

- iPhone Duo screenshots are not sent by `upload_screenshots`: fastlane does not know the Duo slot
  (`APP_IPHONE_DUO`). Send them with `ruby fastlane/upload_duo_screenshots.rb <variant>` after an export.
- Variants B and C have to be added as Product Page Optimization treatments by hand.
