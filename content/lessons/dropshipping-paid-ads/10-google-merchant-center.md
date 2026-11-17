---
slug: google-merchant-center
title: "Google: Merchant Center and your product feed"
summary: Connect your store to Google Merchant Center with Shopify's Google & YouTube app, fix the product data, and get your product approved.
outcome: Your product is synced to Google Merchant Center and approved, with no policy warnings on your account.
estMinutes: 60
difficulty: hard
estCostText: Free (you pay only for ads)
accessTier: premium
reviewDueAt: 2027-01-26
verifyNotes: Checked 2026-10-26 in the Shopify Help Center (product sync, requirements, free listings in the US, 3 to 5 business days for review, data expires after 30 days) and Google Merchant Center Help (identifier_exists for products without GTIN, MPN or brand; misrepresentation fixes).
sources:
  - {
      label: "Shopify Help Center: Syncing products to Google",
      url: "https://help.shopify.com/en/manual/online-sales-channels/marketplaces/google/getting-setup/syncing-products",
      note: "Sync, product requirements, free listings, review time",
    }
  - {
      label: "Google Merchant Center Help: Identifier exists",
      url: "https://support.google.com/merchants/answer/6324478?hl=en",
      note: When a product has no GTIN or MPN,
    }
  - {
      label: "Google Merchant Center Help: Fixing warnings and suspensions",
      url: "https://support.google.com/merchants/answer/13693195?hl=en",
      note: Misrepresentation and what your store must show,
    }
  - {
      label: Google & YouTube on the Shopify App Store,
      url: "https://apps.shopify.com/google",
      note: "Google's official channel: Merchant Center sync, Performance Max, conversion tracking",
    }
---

::: why
Google Shopping ads aren't built from videos or keywords but from your **product data**: title, photo, price, shipping. Merchant Center is where that data lives and where Google checks your store. Many new stores get suspended here for "misrepresentation" because of missing contact details or policies. The "Build the store" phase prepared you for exactly this.
:::

## Before you start

- **A Google account** you will use only for the store, with two-step login on.
- **Your store** live with working checkout, shipping and refund policies, and contact details. Google checks these.
- **Clear product photos and a plain description** on your product page (the "The product page" lesson).
- **About 40 minutes**, plus a review that can take several days.

## Set it up

::: step 1. Install Google & YouTube in Shopify [screenshot 7-10-a.png]
Add the **Google & YouTube** channel (Google's official app). Connect your Google account. Create or connect a **Google Merchant Center** account and a **Google Ads** account. Use your business email.

**You know it worked when** the Google & YouTube channel shows as installed in Shopify.
:::

::: step 2. Check the store requirements
The app checks your store. Google expects your **contact details** (business name, address, phone, email) visible and matching Merchant Center, **refund, shipping and privacy policies** linked, a working **secure checkout**, and no placeholder text or broken links. The lessons from "Earning trust without tricks" to "Privacy, cookies and the launch checklist" covered all of these.

**You know it worked when** your store passes every requirement in the checklist, or you know exactly what to fix.
:::

::: step 3. Choose which products to sync
Sync only your test product. It must be available on both the Online Store and the Google & YouTube channel.

**You know it worked when** only your test product is selected to sync.
:::

::: step 4. Fix the product data
Google needs: a detailed description, at least one image **without text, logos or badges**, a title that isn't all capital letters, a price, shipping settings, and identifiers (see below). Some data, such as the Google product category, is added in the channel, not in the product.

**You know it worked when** the product shows no errors in Merchant Center, with a clear title, image and price.
:::

::: step 5. Verify and wait for review
Complete Merchant Center's business verification if asked. According to Shopify's help page, Google reviews new products within **3 to 5 business days**.

**You know it worked when** your store shows as verified and your product is in review.
:::

## Product identifiers (GTIN, brand, MPN)

Most branded products have a barcode (GTIN). Many unbranded dropshipping products don't.

- If your product **has** a real barcode from the manufacturer, add it in Shopify in the product's **Inventory** section.
- If it doesn't, add a **brand** and **MPN** if they exist.
- If the product has **no** GTIN, MPN or brand that meets Google's rules, Google lets you set **identifier exists = no**. Only use this when you're sure; setting it wrongly triggers warnings.

::: callout warning
Don't invent a barcode or put another company's brand as the brand. Google checks identifiers, and false data can get products or the account suspended.
:::

## Free listings

For eligible stores selling in the **United States**, synced products can also appear for free in the Shopping tab. That's a small bonus: check Merchant Center's performance report for free clicks.

::: callout tip
Write the Google title the way people search: "Car vent phone holder, one-hand release, black". Product type first, then the main feature, then colour or size.
:::

::: callout mistake
Don't sync your whole catalogue of draft products "for later". Every product is reviewed; products with problems can drag down your whole account. Sync only what you sell.
:::

## If something goes wrong

- **The review takes days.** Normal: Google can take several business days. Check back daily and don't change the product while it waits.
- **The product is disapproved.** Open the issue in Merchant Center, fix the product data or the store page it names, and request a review again.
- **The price or availability does not match.** Make the product page and the feed say the same thing, then wait for the sync.
- **The store is flagged for missing details.** Add the contact details, return policy or working checkout the message names.

::: checklist Before you finish

- Google & YouTube installed in Shopify
- Store requirements checked and fixed
- Only my test product syncing
- No errors on the product data
- Store verified, product approved or in review
  :::

::: assignment note Product approved
Write: your Merchant Center ID, the product's status (approved, pending or with issues), the identifier you used (GTIN, brand + MPN, or identifier exists = no), and any warning you fixed.
:::
