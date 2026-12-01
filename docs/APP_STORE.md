# App Store submission guide

Everything needed to get Mineral Hunter from this repo onto the App Store, in order.
Commands run from the project folder on your computer. No Mac or Xcode needed — EAS builds in the cloud.

**Bundle ID:** `com.robertsbuildinggroup.mineralhunter` · **Version:** `1.0.0` (build number is set by EAS)

---

## 0. Before you start

- **Apple Developer Program** membership ($99/year) at <https://developer.apple.com/programs/>.
  Enroll as an **organization** to have "Roberts Building Group, Inc." shown as the seller (needs a
  D-U-N-S number, free, takes a few days). Enrolling as an individual shows your personal name.
- **Expo account** (free) at <https://expo.dev>.
- A **support email address** you'll answer. Replace every `REPLACE-WITH-SUPPORT-EMAIL` in
  `docs/privacy.html` and `docs/support.html` with it (4 places).

## 1. Publish the Privacy Policy and Support pages

App Store Connect requires a Privacy Policy URL and a Support URL, and the app links to both from
the Account tab.

1. Commit and push the `docs/` folder.
2. On GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch →
   Branch: `main`, folder `/docs` → Save.**
3. After a minute, check these open:
   - <https://lknroberts.github.io/mineral-hunting-app/privacy.html>
   - <https://lknroberts.github.io/mineral-hunting-app/support.html>

If you host them elsewhere (e.g. your company website), update `src/config/links.ts`.

## 2. Finish sign-in setup and give EAS the values

1. Do every step in [SIGN_IN_SETUP.md](SIGN_IN_SETUP.md) (Firebase, Google, Apple, Firestore rules).
2. Add the six `EXPO_PUBLIC_*` values from `.env.example` to EAS's **production** environment:
   expo.dev → your project → **Environment variables → Add variable**, environment **production**,
   visibility **Plain text**. Or from the terminal, once per value:

   ```bash
   npx eas-cli@latest env:set --environment production --visibility plaintext \
     --name EXPO_PUBLIC_FIREBASE_API_KEY --value "…"
   ```

   The production build now stops with a clear error if any of the six are missing, so you can't
   accidentally ship a build where sign-in says "isn't set up yet".

## 3. Build

```bash
npm install
npx eas-cli@latest login
npx eas-cli@latest build --platform ios --profile production
```

- Say **yes** when it offers to log in to your Apple account and to manage credentials
  (certificate, provisioning profile, App ID with Sign in with Apple). EAS creates them for you.
- The build takes about 15–30 minutes. Build numbers go up automatically.

## 4. Upload to App Store Connect / TestFlight

```bash
npx eas-cli@latest submit --platform ios --latest
```

If the app doesn't exist yet in App Store Connect, EAS offers to create it — accept, with name
**Mineral Hunter** and SKU `mineralhunter-ios`. (If that name is taken on the App Store, use
"Mineral Hunter: Mine Finder" and keep "Mineral Hunter" on the home screen.)

About 10–20 minutes later the build shows in App Store Connect → **TestFlight**. Install it with
the TestFlight app on your iPhone and run through **section 9** before submitting.

## 5. App Store listing (App Store Connect → your app → App Store tab)

Copy-paste text — all within Apple's character limits.

**Name** (30): `Mineral Hunter`

**Subtitle** (30): `Find mines & mineral sites`

**Promotional text** (170, can be changed any time without review):

> Explore thousands of USGS mine and mineral sites near you. Filter by gold, silver, copper and
> more, then point your camera to see which way each site lies.

**Description:**

> Mineral Hunter puts the U.S. Geological Survey's Mineral Resources Data System on your iPhone,
> so rockhounds, prospectors and curious explorers can see what's been found, mined and reported
> around them.
>
> MAP
> • Thousands of mine, prospect and mineral occurrence sites, color-coded by mineral
> • Filter by mineral group (gold, silver, copper, gems & crystals, rare metals and more) and
>   site type
> • Standard, satellite and hybrid map layers
> • Tap any site for coordinates, county and state, development status, commodities, deposit
>   type, production size and other reported minerals
> • Directions to any site in Apple Maps
>
> FINDER
> • Hold up your phone and nearby sites float over the camera view in the direction they lie
> • Distance and compass bearing to each site, plus a radar and the nearest site called out
> • 1, 5 or 10 mile range
>
> FAVORITES
> • Save sites with one tap
> • Sign in with Apple or Google to keep favorites in sync across phones — or use the app with
>   no account at all
>
> ABOUT THE DATA
> Site information comes from the USGS Mineral Resources Data System, a public collection of
> historical reports. It is no longer actively updated, so details may be out of date or
> approximate. Coverage is best in the United States.
>
> PLEASE BE SAFE
> Many sites are on private land or are abandoned mine workings. Always get the landowner's
> permission, follow local rules, and never enter mine openings.

**Keywords** (100):
`rockhounding,prospecting,gold,mining,minerals,geology,USGS,MRDS,claims,gems,crystals,rocks,metal`

**Support URL:** `https://lknroberts.github.io/mineral-hunting-app/support.html`

**Marketing URL:** leave blank (optional)

**Copyright:** `2026 Roberts Building Group, Inc.`

**Version / What's New:** not shown for the first release.

## 6. Screenshots

Required: **one iPhone 6.9" set**, 3–10 images, portrait. Accepted sizes: **1320 × 2868**,
1290 × 2796 or 1260 × 2736 px. Apple scales them for smaller iPhones. No iPad set is needed
(the app is iPhone only).

Easiest way: on an iPhone Pro Max / Plus (14 Pro Max or newer), press **side button + volume up**
in the TestFlight build. Screenshots from a smaller iPhone are the wrong size and will be rejected
on upload.

Suggested set, in order:
1. Map zoomed on a busy area with colorful pins
2. A site's pop-up / detail page with the full USGS info
3. Finder pointed at a hillside with site tags and the radar
4. Filters sheet
5. Welcome screen with the logo
6. Favorites list

Don't show a status bar with a personal carrier name or notifications; airplane mode + Wi-Fi gives
a clean bar.

## 7. App information, pricing and privacy

**App Information**
- Category: Primary **Navigation**, Secondary **Reference**
- Content rights: **Yes, it contains third-party content, and I have the rights** — USGS data is
  public domain.
- Age rating questionnaire: answer **None / No** to everything. Notes on the newer questions:
  - Unrestricted web access: **No** (the app only opens its own support/privacy pages and the USGS site)
  - User-generated content, messaging, social features: **No**
  - Shared Location (sharing your location with other people): **No** — location is only used on
    the phone
  - Medical/wellness, gambling, contests, violence: **No**
  - Result should be **4+**.
- Privacy Policy URL: `https://lknroberts.github.io/mineral-hunting-app/privacy.html`

**Pricing and Availability**
- Price: **Free**
- Availability: United States to start (the data is U.S.-focused). Add other countries later if you
  like.

**App Privacy** ("nutrition label") — answer **Yes, we collect data**, then select exactly these:

| Data type | Used for | Linked to the user? | Used for tracking? |
|---|---|---|---|
| Contact Info → **Name** | App Functionality | Yes | No |
| Contact Info → **Email Address** | App Functionality | Yes | No |
| Identifiers → **User ID** | App Functionality | Yes | No |
| User Content → **Other User Content** (saved favorites) | App Functionality | Yes | No |

Do **not** select Location: the app uses it on the phone and only sends the map area to USGS to
load sites; nothing is stored by you or linked to the user. No analytics, no crash reporting, no
ads, no tracking — so the "Data Used to Track You" section stays empty.

## 8. App Review information

- **Sign-in required:** No. Leave the demo account blank.
- **Notes for the reviewer** (paste):

  > Sign-in is optional. Tap "Explore without an account" on the welcome screen to use the full
  > app. To test sign-in, use Sign in with Apple with any Apple ID; Account → Delete Account
  > permanently deletes the account and its saved favorites and revokes the Sign in with Apple
  > token.
  >
  > Site data loads live from the U.S. Geological Survey's public servers. The Map tab works
  > anywhere; the Finder tab uses the camera, location and compass and shows sites within 1–10
  > miles; it works best outdoors with the phone held upright. Camera frames are never saved or
  > uploaded.

- **Contact:** your name, phone and email.
- **Export compliance:** already answered in the app (`usesNonExemptEncryption: false`), so App
  Store Connect won't ask.

## 9. Test the TestFlight build first

- [ ] Fresh install shows the mountain splash, then the welcome screen with Apple and Google buttons
- [ ] "Explore without an account" opens the map; pins load and filters work
- [ ] Tapping a pin shows the full USGS details; Directions opens Apple Maps
- [ ] Finder asks for camera and location with the custom messages, tags line up with the compass
- [ ] Favorites save and survive closing the app
- [ ] Sign in with Apple works; sign out; sign in with Google works
- [ ] Favorites sync after signing in on a second device (optional)
- [ ] Account → Delete Account removes the account (sign in again — it should be a fresh account)
- [ ] Account → Support and Privacy Policy open the live pages
- [ ] Airplane mode: the app shows a "couldn't load" message instead of crashing

## 10. Submit

App Store Connect → your app → the **1.0** version → **Add for Review** (select the TestFlight
build under "Build") → **Submit to App Review**. Choose **Manually release this version** if you
want to pick launch day. Review usually takes 1–3 days.

### If App Review rejects it

Reply in App Store Connect → **App Review** with what you changed. The usual first-time issues
are already handled in this build:

| Guideline | What Apple checks | How the app covers it |
|---|---|---|
| 4.8 Login Services | Sign in with Apple offered alongside Google | Both buttons, Apple's is first |
| 5.1.1(v) Account deletion | Delete the account from inside the app | Account → Delete Account, Apple token revoked |
| 5.1.1 Optional sign-in | Features that don't need an account work without one | "Explore without an account" |
| 5.1.1 Purpose strings | Clear reason for camera, location and motion prompts | Specific messages in `app.json` |
| 5.1.1 Privacy policy | Linked in App Store Connect **and** inside the app | Account → Privacy Policy |
| 2.1 Completeness | Nothing broken or "not set up" | Production build refuses to build without sign-in config |
| Privacy manifest | Required-reason APIs declared | `ios.privacyManifests` in `app.json` |

## Shipping updates later

1. Bump `version` in `app.json` (e.g. `1.0.1` for fixes, `1.1.0` for features).
2. `npx eas-cli@latest build --platform ios --profile production --auto-submit`
3. In App Store Connect create the new version, fill **What's New**, pick the build, submit.
