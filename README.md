# Mantra Protection Solutions Website

A redesign concept for Mantra Protection Solutions, a security company in Nigeria. Designed by DubemtheDsgnr.

Live at https://mantraoperations20.vercel.app. Every push to `main` rebuilds it.

## Where things are

* `build.mjs`: page text, photos, menus and the list of pages. Running `node build.mjs` writes the site into `public/`
* `src/data.mjs`: services, accreditations, locations, travel advice and the contact form
* `src/styles.css` and `src/site.js`: the look and the behaviour
* `api/enquiry.js`: sends the enquiry form by email

## Switch on the enquiry form

Create an account at resend.com, verify Mantra's domain, then add these in Vercel under Settings, Environment Variables, and redeploy:

* `RESEND_API_KEY`: the key from Resend
* `ENQUIRY_TO`: the inbox that should receive enquiries
* `ENQUIRY_FROM`: a sender on the verified domain

Until then the form gives visitors a ready made email to send.

## Launch, once Mantra approves

* Set `LIVE = true` at the top of `build.mjs`. This removes the concept line and lets search engines list the site
* Set `SITE` to the real web address
* Photos are copied from Mantra's current website at every build. Add the originals to this repository before that site is switched off
* Review the travel advisory, dated 14 May 2026
