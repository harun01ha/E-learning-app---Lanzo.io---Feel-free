# The Lanzo iPhone app

The iPhone app is the same app as the website, inside a native shell built
with Capacitor (`ios/`). It opens the live site at `/learn` and adds what only
a real app has: Apple payments (through RevenueCat), the trial reminder
notification, haptics, its own icon, splash screen and offline screen.

Because it opens the live site, every change merged to `main` reaches the app
without a new App Store version. A new App Store version is only needed when
something in `ios/`, `capacitor.config.ts` or a native plugin changes.

## 1. Try it on your own iPhone today (free, no developer account)

You need your Mac, a USB cable and your iPhone. About 30 minutes the first
time.

1. Install **Xcode** from the Mac App Store (free, large download).
2. Install **Node.js 22** from nodejs.org (the LTS button).
3. Download the code: in Terminal,
   `git clone https://github.com/harun01ha/online-business-app.git && cd online-business-app && npm ci`
4. Prepare the iPhone project: `npm run ios:sync`, then `npm run ios:open`.
   Xcode opens.
5. In Xcode: click **App** (blue icon, top left) > **Signing & Capabilities** >
   Team: **Add an Account…** and sign in with your Apple ID. Pick
   "(Personal Team)". If Xcode says the bundle id is taken, change
   `io.lanzo.app` to `io.lanzo.app.harun`.
6. Plug in the iPhone, choose it at the top of Xcode, press ▶ (Run).
7. On the iPhone: Settings > General > VPN & Device Management > trust your
   Apple ID. Turn on Settings > Privacy & Security > Developer Mode if asked.
   Open Lanzo.

With a free Apple ID the app works for 7 days, then press ▶ again. Payments
can't be tested yet (they need the paid developer account and RevenueCat).

Tip: Claude can do steps 2 to 4 for you through Remote Control on your Mac.

## 2. Once the Apple developer account is paid ($99/year)

**App Store Connect** (appstoreconnect.apple.com)

1. Apps > + > New App: platform iOS, name "Lanzo", language English (U.S.),
   bundle id `io.lanzo.app`, SKU `lanzo-ios`.
2. Monetization > Subscriptions: create a group "Lanzo Premium" with two
   auto-renewable subscriptions, ids exactly:
   - `lanzo_premium_yearly`: 1 year, $79.99. Introductory offer: free, 3 days,
     new subscribers.
   - `lanzo_premium_monthly`: 1 month, $12.99.
3. Founding members: on the yearly subscription, Offer Codes > create
   "Founding 100": pay up front, 1 year, $49.99, 100 one-time codes. Send one
   code to each founding pre-order. They redeem it in the app (paywall >
   Redeem code).
4. Agreements, Tax and Banking: accept the Paid Apps agreement and add bank
   and tax details, or purchases won't work. Join the App Store Small
   Business Program (15% fee instead of 30%).
5. Users and Access > Integrations > In-App Purchase: create a key and
   download it (for RevenueCat).

**RevenueCat** (app.revenuecat.com, free until $2,500 a month in sales)

1. New project "Lanzo" > add an App Store app with bundle id `io.lanzo.app`,
   upload the In-App Purchase key from step 5.
2. Products: add both product ids. Entitlements: create `premium` and attach
   both. Offerings: a "default" offering with both (yearly first).
3. API keys: copy the **public iOS key** (starts `appl_`) and a **secret key**
   (starts `sk_`).
4. Integrations > Webhooks: URL `https://<your domain>/api/billing/webhook`,
   Authorization header: a long random string you make up.

**Vercel** (Project > Settings > Environment Variables, Production):

| Name                             | Value                                 |
| -------------------------------- | ------------------------------------- |
| `NEXT_PUBLIC_REVENUECAT_IOS_KEY` | the `appl_` key                       |
| `REVENUECAT_SECRET_KEY`          | the `sk_` key                         |
| `REVENUECAT_WEBHOOK_AUTH`        | the same random string as the webhook |
| `PREMIUM_LOCKS`                  | `on`                                  |

Redeploy after adding them.

## 3. TestFlight and App Store

1. In Xcode pick Team = your paid team, set the version (1.0) and build
   number, Product > Archive > Distribute App > App Store Connect.
2. In App Store Connect > TestFlight, add yourself and friends as testers.
   Purchases in TestFlight are free test purchases (sandbox).
3. For review, fill in: screenshots (6.9" iPhone), description, keywords,
   support URL, privacy policy URL (`/privacy`), the privacy questions (we
   save progress tied to an anonymous account; analytics with PostHog; crash
   reports with Sentry; email if they save the account with it), and a
   review note: "Tap Get started; the account is saved (Apple, Google or
   email) before the first lesson. Premium: paywall from any locked lesson."

## Sign-in: Apple, Google and email

A one-tap "Get started" account must be saved before the first lesson
(screen "Save your progress"). Each way of saving turns itself on when its
settings are in Vercel; with none set, the screen never shows. To switch the
requirement off while keeping the buttons: `ACCOUNT_REQUIRED=off`.

**Email (6-digit code)**: uses the same email settings as password resets.
Either a Gmail address with an app password, or Resend (resend.com, free up
to 3,000 emails a month; Resend > SMTP gives these values):

| Name        | Value                                           |
| ----------- | ----------------------------------------------- |
| `SMTP_HOST` | `smtp.gmail.com` or `smtp.resend.com`           |
| `SMTP_PORT` | `465`                                           |
| `SMTP_USER` | your Gmail address, or `resend`                 |
| `SMTP_PASS` | the Gmail app password, or the Resend API key   |
| `SMTP_FROM` | the sender, e.g. `Lanzo <hello@yourdomain.com>` |

**Google** (console.cloud.google.com, free)

1. New project "Lanzo". APIs & Services > OAuth consent screen: External,
   app name Lanzo, support email, logo, privacy link. Publish it.
2. Credentials > Create OAuth client ID, twice:
   - **Web application**, name "Lanzo web". Authorised JavaScript origins: the
     site address `https://lanzo.io` (plus the old
     `https://online-business-app.vercel.app` and `http://localhost:3000`).
     Copy the client id.
   - **iOS**, bundle id `io.lanzo.app`. Copy the client id and the
     "iOS URL scheme" (starts `com.googleusercontent.apps.`).
3. Vercel: `NEXT_PUBLIC_GOOGLE_WEB_CLIENT_ID` and
   `NEXT_PUBLIC_GOOGLE_IOS_CLIENT_ID`. Redeploy.
4. The iOS URL scheme goes in `ios/App/App/Info.plist` (`CFBundleURLTypes`).
   Done on 2026-11-25 for the Lanzo iOS client. If the iOS client is ever
   recreated, update that scheme too. (Without it, Google's sheet can't come
   back to the app.)

**Apple** (needs the paid developer account)

1. developer.apple.com > Identifiers > `io.lanzo.app` > tick "Sign in with
   Apple". Save.
2. Xcode: App target > Signing & Capabilities > + Capability > Sign in with
   Apple. Build again.
3. Vercel: `NEXT_PUBLIC_APPLE_SIGNIN=on`. Redeploy. (Apple's rule: an app
   that offers Google must offer Apple too, so do this before review.)

Admin: Beta > Members > a member > Sign-in shows how they saved the account.

## How the pieces fit

- `capacitor.config.ts`: app id `io.lanzo.app`, the site it opens
  (`LANZO_APP_URL`, default the live site), the user-agent tag `LanzoApp/`
  that lets the server allow sign-up only inside the app (`OPEN_SIGNUP`).
- `ios-shell/index.html`: shown when there's no internet.
- `src/components/app/native.ts`: everything that talks to the phone
  (RevenueCat purchases, restore, redeem code, trial reminder).
- `src/lib/billing/`: plans and prices, RevenueCat checks on the server.
- Web payments later (Paddle): connect Paddle in RevenueCat to the same
  `premium` entitlement, using the same customer id (`lanzo-<member id>`):
  then a web purchase unlocks the same account, and founding seats are one
  list across both.

After changing `capacitor.config.ts` or plugins: `npm run ios:sync`.
