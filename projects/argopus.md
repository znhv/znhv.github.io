---
title: Argim
summary: iOS client for Argo CD
order: 4
# The address stays at /argopus: the app and App Store Connect link to it.
permalink: /argopus/
app: true
metaTitle: Argim — Argo CD Apps, Syncs & Alerts on iPhone
description: "Argim is an unofficial native iPhone client for Argo CD: applications, resource trees and live logs, sync and roll back. Push alerts and a pod terminal with Argim Pro."
ogTitle: Argim — Argo CD apps and syncs, native on iPhone
ogDescription: Applications, resource trees and live logs, sync and roll back. Push alerts and a pod terminal with Argim Pro.
ogImage: /argopus/img/og.png
ogImageAlt: "Argim on iPhone: a Sync Failed notification for checkout-api on the Lock Screen"
schema:
  "@context": https://schema.org
  "@type": MobileApplication
  "@id": https://znhv.dev/argopus/#app
  name: Argim
  alternateName: Argim for Argo CD
  description: "An unofficial, native iPhone client for Argo CD: applications, resource trees, live logs, sync and rollback, with push notifications and a pod terminal in Argim Pro."
  url: https://znhv.dev/argopus/
  operatingSystem: iOS 26.0 or later
  applicationCategory: DeveloperApplication
  image: https://znhv.dev/argopus/img/icon-512.png
  screenshot:
    - https://znhv.dev/argopus/img/apps.webp
    - https://znhv.dev/argopus/img/tree.webp
    - https://znhv.dev/argopus/img/push.webp
  offers: { "@type": Offer, price: "0", priceCurrency: USD }
  author: { "@type": Person, name: Boris Zhenikhov, url: "https://znhv.dev/" }
faq:
  - q: "Is there an Argo CD app for iPhone?"
    a: "Yes. Argim is an independent, native iPhone app for Argo CD, for iOS 26 or later. It connects to the Argo CD servers you already run and draws every screen natively instead of a web view. It is not made by the Argo Project, the Cloud Native Computing Foundation or The Linux Foundation."
  - q: "Which Argo CD servers does Argim work with?"
    a: "Argo CD 3, in your cluster or behind a load balancer, that your iPhone can reach. Argim is tested with Argo CD 3.6 and 3.7. If your server uses a self-signed certificate, Argim shows its fingerprint and, once you trust it, accepts that exact certificate for that server only."
  - q: "Can I get Argo CD notifications as push notifications on iPhone?"
    a: "Yes, with Argim Pro. Argo CD Notifications sends a webhook to the Argim relay, which passes it on to your iPhone: sync failures and degraded health by default, and other events if you choose. Argim gives you the kubectl commands or the GitOps YAML to add to `argocd-notifications-cm` and `argocd-notifications-secret`; keys already there stay as they are. Teammates join with an invite link."
  - q: "Can Argim change things on my cluster?"
    a: "Only when you ask it to. You can sync, refresh, roll back, delete and edit applications and resources, run resource actions and, with Argim Pro, open a terminal in a pod. Every change goes through your Argo CD’s API with your own account, so Argo CD’s RBAC decides what you’re allowed to do."
  - q: "How do I sign in to my Argo CD?"
    a: "With a username and password, an account or project token, SSO through Dex or your OIDC provider (the way `argocd login --sso` does it), the sign-in page of a proxy in front of Argo CD, or anonymously if your server allows it. Credentials are stored in the iOS Keychain. To look around first, tap Try the Demo: it runs on a built-in snapshot of the public Argo CD demo, offline, and nothing you do there reaches a real server."
  - q: "Is my data private?"
    a: "Argim has no account and no tracking: requests go straight from your iPhone to your Argo CD. It collects no analytics and sends no crash reports. Argim Pro’s push relay stores push tokens, a random channel ID, the notification filters you choose and your subscription status, and never receives your server’s address or credentials."
  - q: "How much does Argim cost?"
    a: "Argim is free for one Argo CD server, with syncs, rollbacks, logs and editing included. Argim Pro adds push notifications, the pod terminal and any number of servers, for $3.99 a month with a 1-week free trial or $19.99 a year with a 2-week free trial (US prices)."
---

Connect the Argo CD you already run. See every application’s health and sync status, walk its resource tree, follow pod logs, and sync or roll back when it matters.

Coming soon to the App Store.

<img src="/argopus/img/apps.webp" alt="Argim application list" loading="eager">

<h2 id="features">Everything in your Argo CD. Nothing in a web view.</h2>

Argim talks to the Argo CD API directly and draws every screen natively: applications, ApplicationSets, resources, diffs, history and settings.

### See the whole tree

Every resource an application owns, with its health and sync status, from Deployment down to Pod.

![Resource tree](/argopus/img/tree.webp)

### Sync with care

Sync with the options you know from the web UI, or roll back to an earlier revision. Nothing runs until you confirm.

![Sync options](/argopus/img/sync.webp)

### Follow logs live

Stream a pod’s logs as they’re written, switch containers, look at the previous one, and search.

![Pod logs](/argopus/img/logs.webp)

<h2 id="pro">Argim Pro</h2>

Hear about a failed sync before anyone asks, get into a pod when you need to, and keep all your Argo CD servers in one list.

### A push the moment a sync fails

Argo CD Notifications sends sync failures and degraded health straight to your Lock Screen. Pick events, projects or just your favorites, set quiet hours, and invite your team.

![iPhone Lock Screen with Argim notifications: Sync Failed and Degraded applications](/argopus/img/push.webp)

### A shell in any pod

Open a terminal in a running container, right from the resource tree, wherever your Argo CD allows exec.

![A terminal session in a pod’s container](/argopus/img/terminal.webp)

**$3.99** a month or **$19.99** a year, with a free trial.

<small>US prices; the App Store shows yours. Free trial for new subscribers: 1 week with Monthly, 2 weeks with Annual. Renews automatically unless turned off at least 24 hours before the period ends.</small>

## FAQ

{% for item in faq %}### {{ item.q }}

{{ item.a }}

{% endfor %}[Privacy Policy](/argopus/privacy) · [Terms of Use](/argopus/terms) · [argim@znhv.dev](mailto:argim@znhv.dev)

<small>Argim is an unofficial client for Argo CD. Argo® is a registered trademark of The Linux Foundation. Not affiliated with or endorsed by The Linux Foundation, the Cloud Native Computing Foundation or the Argo Project.</small>
