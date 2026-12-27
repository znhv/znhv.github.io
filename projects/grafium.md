---
title: Grafium
summary: iOS client for Grafana
order: 2
permalink: /grafium/
app: true
appStoreId: 6757076319
metaTitle: Grafium — Grafana Dashboards & Alerts on iPhone
description: "Grafium is a native iPhone app for your self-hosted Grafana: every panel drawn natively, read-only and private. Push alerts and widgets with Grafium Pro."
ogTitle: Grafium — Grafana dashboards & alerts, native on iPhone
ogDescription: Every panel drawn natively, read-only and private. Push alerts and widgets with Grafium Pro.
ogImage: /grafium/img/og.png?v=3
ogImageAlt: "Grafium on iPhone: a Time Sensitive HighErrorRate alert on the Lock Screen"
schema:
  "@context": https://schema.org
  "@type": MobileApplication
  "@id": https://znhv.dev/grafium/#app
  name: Grafium
  alternateName: Grafium — Dashboard & Alerts for Grafana
  description: A native, read-only iPhone app for self-hosted Grafana dashboards and alerts, with push notifications and widgets in Grafium Pro.
  url: https://znhv.dev/grafium/
  downloadUrl: https://apps.apple.com/app/id6757076319
  installUrl: https://apps.apple.com/app/id6757076319
  operatingSystem: iOS 26.0 or later
  applicationCategory: DeveloperApplication
  applicationSubCategory: Monitoring
  image: https://znhv.dev/grafium/img/icon-512.png
  screenshot:
    - https://znhv.dev/grafium/img/dashboard.webp
    - https://znhv.dev/grafium/img/alerts.webp
    - https://znhv.dev/grafium/img/home.webp
  offers: { "@type": Offer, price: "0", priceCurrency: USD }
  author: { "@type": Person, name: Boris Zhenikhov, url: "https://znhv.dev/" }
faq:
  - q: "Is there a Grafana app for iPhone?"
    a: "Yes. Grafium is an independent, native iPhone and iPad app for Grafana dashboards and alerts, for iOS 26 or iPadOS 26 and later. It connects to the Grafana servers you already run and draws every panel with native iOS charts instead of a web view. It is not made by Grafana Labs."
  - q: "Does Grafium work with self-hosted Grafana?"
    a: "Yes, that is what it is built for. Grafium works with Grafana 9 or later that your iPhone or iPad can reach. If your server uses a self-signed certificate, you can choose to trust that exact certificate for that server only. Plain HTTP works too, with a warning that the connection isn’t encrypted."
  - q: "Can I get Grafana alerts as push notifications on iPhone?"
    a: "Yes, with Grafium Pro. A firing alert arrives as a Time Sensitive notification, and when it resolves the same notification quietly updates. Push notifications need Grafana 12 or later; the app can set up the Grafium contact point on your server for you."
  - q: "Are there Grafana widgets for the iPhone Home Screen?"
    a: "Yes, with Grafium Pro: a panel’s value or chart and your firing alerts on the Home Screen, the Lock Screen and in StandBy, plus a Grafium Alerts button in Control Center. Widgets refresh about every 15–60 minutes, as iOS allows, and show when they were last updated."
  - q: "Which panel types does Grafium show?"
    a: "22 of the 25 built-in Grafana visualizations, including time series, stat, gauge, bar gauge, bar chart, table, heatmap, logs, state timeline, status history, pie chart, geomap and text. A panel type it can’t draw shows its raw data instead."
  - q: "Will Grafium change anything on my Grafana server?"
    a: "No. Grafium only reads: it never edits dashboards, panels or alert rules. The one change it can make is the one you ask for in Grafium Pro: creating, updating or removing its own contact point."
  - q: "How do I sign in to my Grafana?"
    a: "With an API or service account token, a username and password, LDAP, JWT, an auth proxy, your organization’s SSO page, or anonymously. Credentials are stored in the iOS Keychain. To look around first, tap Try Demo: it opens sample dashboards built into the app, with no server and no network."
  - q: "Is my data private?"
    a: "Grafium has no account and no tracking: requests go straight from your iPhone to your Grafana. It sends the developer anonymous usage data and error reports — never your server’s address, credentials, dashboard names, queries or values — and you can turn that off in Settings. Grafium Pro’s push relay stores only push tokens, a random channel ID and your subscription status, and never receives your server’s address, credentials, dashboards or metrics."
  - q: "How much does Grafium cost?"
    a: "Grafium is free. Grafium Pro, with instant alerts and widgets, is $3.99 a month with a 1-week free trial or $29.99 a year with a 2-week free trial (US prices)."
---

Connect the self-hosted Grafana® you already run. Every panel is drawn natively, nothing on your server changes, and a firing alert reaches your Lock Screen the moment it fires.

<img src="/grafium/img/dashboard.webp" alt="Grafium showing the Production Overview dashboard" loading="eager">

<h2 id="features">Everything on your dashboards. Nothing in a web view.</h2>

Grafium draws 22 of the 25 built-in Grafana visualizations with native iOS charts, keeping the colors, units and thresholds from your dashboard.

### Find the exact value

Open a chart full screen and drag across it to read the time and value under your finger.

![p99 latency by service, scrubbed to checkout-api at 1.30 seconds](/grafium/img/scrub.webp)

### See what’s firing

Firing and pending rules first, filtered by server, folder or group. New alerts stay marked until you open them.

![Firing alerts with Platform and Production labels](/grafium/img/alerts.webp)

### Sign in your way

A token, a password, LDAP, JWT, an auth proxy or your company’s SSO. Secrets stay in the Keychain.

![Add Server form](/grafium/img/signin.webp)

<h2 id="pro">Grafium Pro</h2>

Hear about a broken service before your users do, and keep your key numbers in sight.

### A push the moment an alert fires

Firing alerts arrive as Time Sensitive notifications. When an alert resolves, the same notification quietly updates. Works with Grafana 12 or later. The app can set up the contact point and send a test alert.

![iPhone Lock Screen with Grafium notifications](/grafium/img/lock.webp)

### Your numbers at a glance

A panel’s value or chart and your firing alerts on the Home Screen, the Lock Screen and in StandBy, plus an Alerts button in Control Center.

![Home Screen with Grafium widgets](/grafium/img/home.webp)

**$3.99** a month or **$29.99** a year, with a free trial.

<small>US prices; the App Store shows yours. Free trial for new subscribers: 1 week with Monthly, 2 weeks with Annual. Renews automatically unless turned off at least 24 hours before the period ends.</small>

## FAQ

{% for item in faq %}### {{ item.q }}

{{ item.a }}

{% endfor %}{% button "Download" "https://apps.apple.com/app/id6757076319" %}

[Privacy Policy](/grafium/privacy) · [Terms of Use](/grafium/terms) · [grafium@znhv.dev](mailto:grafium@znhv.dev)

<small>The Grafana Labs Marks are trademarks of Grafana Labs, and are used with Grafana Labs’ permission. We are not affiliated with, endorsed or sponsored by Grafana Labs or its affiliates.</small>
