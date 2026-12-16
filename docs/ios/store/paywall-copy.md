# Paywall copy + App Store Connect subscription metadata

Single source of truth for the strings shown on the iOS paywall **and** the
localized metadata you paste into App Store Connect. Keep the two in sync: App
Review compares the binary's paywall against the product metadata.

There is **one** paid plan on sale. It is the Apple product
`com.physicsexplained.app.starter.monthly` (plan id `starter`), shown to users
as **Pro**. Plan ids did not change, only the name.

The **live** paywall reads price, period and any free trial from the
`StoreProduct` (RevenueCat). $5.99 is only the local StoreKit-fixture default;
do not hardcode prices in the app.

---

## 1. App Store Connect

**Subscription group:** `Physics Explained` · **Group reference name:** `Physics Explained`

### Pro (the product on sale)
- **Product ID:** `com.physicsexplained.app.starter.monthly`
- **Reference name:** `Starter Monthly` (internal, never shown to users)
- **Duration:** 1 Month · **Price:** $5.99 in the fixture; the live price is whatever ASC holds
- **Display name (localization en-US):** `Pro`
- **Description (en-US):** `A monthly allowance with the AI physics tutor. Auto-renews monthly.`

### Old Pro (removed from sale)
- **Product ID:** `com.physicsexplained.app.pro.monthly`
- Removed from sale in App Store Connect and no longer shown on the paywall.
  Do **not** delete it: existing subscribers keep it and keep renewing, and the
  `pro` entitlement still maps to the `pro` plan (§3). In the app it reads
  `Pro (legacy)`.
- It stays in `Support/Subscriptions.storekit` so the legacy path can be tested.

> Optional intro offer: if a **free trial** is added to the product in ASC, the
> paywall shows it by itself, to eligible customers only (RevenueCat's
> eligibility check). Mirror it into `Subscriptions.storekit`
> (`introductoryOffer`) to test it locally.

---

## 2. Paywall screen strings (`App/Paywall/PaywallView.swift`)

Top to bottom.

| Slot | Copy |
|---|---|
| Toolbar | `Close` |
| Hero — title | `Physics.explained Pro` + verified seal (`checkmark.seal.fill`) |
| Hero — supporting line | `More of the tutor, every month.` |
| Table — heading | `What's included` |
| Table — row 1 | `Ask the tutor` · `Worked step by step, with live figures.` |
| Table — row 2 (flag `presentToClass`, off) | `Present to class` · `Any article as slides.` |
| Table — row 3 (flag `saveAsPDF`, off) | `Save as PDF` · `A clean handout of any article.` |
| Plan — name | `Pro` |
| Plan — price | *(from `StoreProduct.localizedPriceString` + period, never hardcoded)* e.g. `$5.99 / month` |
| Plan — line | `A monthly allowance for long, worked answers.` |
| Primary button | `Subscribe for {price} / {period}` |
| Primary button, eligible free trial | `{n} days free, then {price} / {period}` |
| Renewal terms (required) | `Auto-renews monthly until canceled. Cancel anytime in Settings.` ("monthly" follows the product's period) |
| Renewal terms, eligible free trial | `{n} days free, then {price} / {period}. Auto-renews monthly until canceled. Cancel anytime in Settings.` |
| Footer controls | `Restore purchases` · `Terms` · `Privacy` (legal links open in the browser: `https://physics.it.com/terms`, `https://physics.it.com/privacy`) |
| Already subscribed | `You're on {plan}` + `Done` (replaces the Subscribe button and renewal terms) |

No token count and no number of questions appears anywhere: the allowance is
not stated as a figure.

**Feature rows are gated.** `PaywallFeatureFlags` in `PaywallView.swift` hides
"Present to class" and "Save as PDF" until the binary has them. App Review
rejects a paywall that advertises a feature the app lacks, so flip a flag in the
same change that ships the feature.

### States / errors
| Case | Copy |
|---|---|
| Purchase in flight | button → `Subscribing…` + spinner; Close, Restore and swipe-to-dismiss disabled |
| User cancelled (StoreKit `userCancelled`) | *(silent, no error shown)* |
| Purchase failed | `Couldn't complete the purchase. You were not charged — please try again.` |
| Restore, nothing found | `No previous purchase found on this Apple ID.` |
| Restore failed | `Couldn't restore purchases. Check your connection and try again.` |
| Restore, success | dismiss + the Account/usage view refreshes; no modal |
| Offerings failed to load, or the offering has no Pro package | `Plans are unavailable right now. Check your connection and try again.` + `Try again` |

### Plan names elsewhere in the app (`UserBilling.planLabel`)
| `user_billing.plan` | Shown as |
|---|---|
| `free` | `Free` |
| `starter` | `Pro` |
| `pro` | `Pro (legacy)` |

Usage is shown as a percentage of the monthly allowance, never as a token count.

### Post-purchase (Account tab)
- Apple subscriber, "Manage subscription" → system `showManageSubscriptions` sheet (allowed).
- Revolut subscriber seen on iOS → read-only line: `Managed on the web` (no link).

---

## 3. Entitlement mapping (must match `lib/billing/plans.ts` + runbook §4)

| Shown as | Apple product ID | RevenueCat entitlement | `user_billing.plan` | On sale |
|---|---|---|---|---|
| Pro | `com.physicsexplained.app.starter.monthly` | `starter` | `starter` | yes |
| Pro (legacy) | `com.physicsexplained.app.pro.monthly` | `pro` | `pro` | no, existing subscribers only |

The allowance for each plan is set on the server (`allowanceFor(plan)` in the
reconcile), so an Apple subscriber gets the same monthly allowance as a web
subscriber on the same plan id.
