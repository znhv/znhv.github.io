---
title: Sentrito
summary: iOS client for Sentry
order: 3
permalink: /sentrito/
app: true
appStoreId: 6840918824
metaTitle: Sentrito — Sentry Issues & Alerts on iPhone
description: Sentrito is a native iPhone app for Sentry, on sentry.io or self-hosted. Browse issues for free; Sentrito Pro adds push notifications and actions from your phone.
ogTitle: Sentrito — Sentry issues and alerts, native on iPhone
ogDescription: Browse your Sentry issues for free. Sentrito Pro adds push notifications and actions from your phone.
ogImage: /sentrito/img/icon-512.png
schema:
  "@context": https://schema.org
  "@type": MobileApplication
  "@id": https://znhv.dev/sentrito/#app
  name: Sentrito
  alternateName: "Sentrito: Crash & Error Alerts"
  description: An unofficial, native iPhone client for Sentry on sentry.io or self-hosted, with issues, stack traces, monitors and releases, and push notifications and issue actions in Sentrito Pro.
  url: https://znhv.dev/sentrito/
  downloadUrl: https://apps.apple.com/app/id6840918824
  installUrl: https://apps.apple.com/app/id6840918824
  operatingSystem: iOS 26.0 or later
  applicationCategory: DeveloperApplication
  applicationSubCategory: Monitoring
  image: https://znhv.dev/sentrito/img/icon-512.png
  offers: { "@type": Offer, price: "0", priceCurrency: USD }
  author: { "@type": Person, name: Boris Zhenikhov, url: "https://znhv.dev/" }
faq:
  - q: "Is there a Sentry app for iPhone?"
    a: "Yes. Sentrito is an independent, native iPhone app for Sentry, for iOS 26 or later. It shows the issues, stack traces, monitors and releases of your Sentry organization. It is not made by Functional Software, Inc., the company behind Sentry."
  - q: "Does Sentrito work with self-hosted Sentry?"
    a: "Yes. Sentrito works with sentry.io and with self-hosted Sentry over HTTPS or HTTP, including servers with a certificate from your own certificate authority."
  - q: "Can I get Sentry alerts as push notifications on iPhone?"
    a: "Yes, with Sentrito Pro. You get a push for new issues and regressions, filtered by project, level, priority and unhandled errors, with quiet hours. One tap in the app creates the Sentrito integration in your Sentry organization; it needs a token with the `org:write` scope."
  - q: "Can I resolve Sentry issues from my phone?"
    a: "Yes, with Sentrito Pro. You can resolve an issue, including in the next or current release, archive it, assign it, mark it reviewed and comment on it."
  - q: "How do I connect Sentrito to my Sentry?"
    a: "With a Sentry auth token. It is stored in the iOS Keychain and sent only to your Sentry server. To look around first, tap Try the Demo on the first screen: it opens sample issues, stack traces, monitors and releases built into the app, with no account needed."
  - q: "Is my data private?"
    a: "Sentrito has no account of its own, no tracking and no ads: issues go straight from your Sentry server to your iPhone. The app sends the developer anonymous crash reports and usage events, never with server addresses, organization or project names, error text or tokens, and you can turn that off in Settings. For push notifications, Sentry sends a new issue’s title, project and place in code to the Sentrito Pro relay, which forwards them to Apple without storing them."
  - q: "How much does Sentrito cost?"
    a: "Sentrito is free for browsing one Sentry organization. Sentrito Pro adds push notifications, issue actions and more than one organization or server, for $3.99 a month with a 1-week free trial or $19.99 a year with a 2-week free trial (US prices)."
---

Connect Sentry on sentry.io or your own server. See a crash or error as it happens, read the stack trace and decide what to do about it, wherever you are.

{% button "Download" "https://apps.apple.com/app/id6840918824" %}

<h2 id="features">Your Sentry issues, in the views you know</h2>

Feed, For Review, Assigned to Me, Errors & Outages, Breached Metrics, Warnings and User Feedback. Search, sort, and filter by project, environment and any issue field.

### Read the full stack trace

Native iOS crashes and errors from JavaScript, Python, PHP and other platforms. Copy the whole trace in one tap.

### See who is affected

Every issue shows how many users and events it has, with its highlights, tags, breadcrumbs, HTTP request and activity.

### Check monitors and releases

Cron, uptime and metric monitors with the alerts that use them, and releases with their crash-free sessions and users.

### Hear from your users

Read the feedback people send from your apps, next to the issues.

<h2 id="pro">Sentrito Pro</h2>

Find out about a new crash right away, and deal with it before you’re back at your desk.

### A push for new issues and regressions

Choose the projects, levels and priorities you care about, or only unhandled errors, and set quiet hours. Tap a notification to open the issue.

### Act on an issue from your phone

Resolve it, now or in the next release, archive, assign, mark reviewed or leave a comment.

### All your organizations

Add more than one Sentry organization or server.

**$3.99** a month or **$19.99** a year, with a free trial.

<small>US prices; the App Store shows yours. Free trial for new subscribers: 1 week with Monthly, 2 weeks with Annual. Renews automatically unless turned off at least 24 hours before the period ends.</small>

## FAQ

{% for item in faq %}### {{ item.q }}

{{ item.a }}

{% endfor %}{% button "Download" "https://apps.apple.com/app/id6840918824" %}

[Privacy Policy](/sentrito/privacy) · [Terms of Use](/sentrito/terms) · [sentrito@znhv.dev](mailto:sentrito@znhv.dev)

<small>Sentry is a trademark of Functional Software, Inc. Sentrito is an unofficial client for Sentry. Not affiliated with or endorsed by Functional Software, Inc.</small>
