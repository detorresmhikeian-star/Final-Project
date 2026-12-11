# Angat Buhay Donation Hub

A web-based MVP that helps donors support Bayanihan programs, see where their money goes, earn Angat Buhay coins and receive a donor certificate.

> **Live app:** https://YOUR-USERNAME.github.io/angat-buhay/app/
> **Landing page:** https://YOUR-USERNAME.github.io/angat-buhay/
> **Repository:** https://github.com/YOUR-USERNAME/angat-buhay

**Synthetic data only.** All donors, amounts, project figures and certificates are example data. No real payments are processed and no data leaves the browser (everything is stored in `localStorage`). This is a student project and is not an official Angat Buhay site.

## Problem

Donors often cannot see which project received their money or how it was used, and a one-time donation rarely turns into lasting involvement. Young people with little money also have few ways to take part.

## SDG alignment

| SDG | How the app supports it |
|-----|-------------------------|
| 1 – No Poverty | Livelihood projects (greenhouses, demo farm) |
| 2 – Zero Hunger | Community gardens and nutrition workshops |
| 4 – Quality Education | Learning spaces for young learners |
| 17 – Partnerships for the Goals | Donors, volunteers and partners working together |

## Core workflow (runs end to end)

1. Choose a **Specific** project or **Nonspecific** (general fund) donation.
2. Fill in the validated donation form (name, age, email, amount).
3. Get a thank-you page and coins (**₱10 = 1 coin**).
4. See the **Reports** page (totals, status, milestones, details, fund allocation).
5. Print the **Donator's Certificate** (Print / Save as PDF).
6. Earn more coins on **Angat Rewards** (share link once a day, watch up to 10 ads a day) and **redeem prizes**.

## User guide

See the [User guide on the landing page](https://YOUR-USERNAME.github.io/angat-buhay/#guide). Short version:

1. Open the live app, click **Share the Bayanihan Spirit**, then **Donate Now**.
2. Pick Specific or Nonspecific, choose a project and press **Donate Here**, then submit the form with fake details such as `demo@example.com`.
3. Use the profile icon for **Reports**, **Certificate** and **Reset demo data**.
4. Use the coin icon to open **Angat Rewards**.

## Tech stack

HTML5, CSS3 and vanilla JavaScript. No build step, no backend, no dependencies. Data lives in the browser's `localStorage` under the key `angatbuhay.demo.v1`.

## Project structure

```
angat-buhay/
├── index.html              # GitHub Pages landing page
├── assets/screenshots/     # Screenshots used by the landing page
├── .nojekyll               # Tells GitHub Pages to serve files as-is
└── app/                    # The running MVP
    ├── index.html          # Home
    ├── donate.html         # Be Involved
    ├── projects.html       # Choose a project
    ├── form.html           # Donation form
    ├── thanks.html         # Thank-you page
    ├── reports.html        # Donor reports
    ├── certificate.html    # Donator's certificate
    ├── rewards.html        # Angat Rewards
    ├── css/                # base, layout, components, features
    ├── js/                 # data, store (localStorage), page scripts
    ├── img/                # logo, photos, prize images
    └── video/              # 5-second sample ads
```

## Run locally

```bash
git clone https://github.com/YOUR-USERNAME/angat-buhay.git
cd angat-buhay
python3 -m http.server 8000
```

Then open <http://localhost:8000/> (landing page) or <http://localhost:8000/app/> (app).

## Deploy to GitHub Pages

1. Push this repository to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
4. After a minute the site is live at `https://YOUR-USERNAME.github.io/angat-buhay/`.

## Team

YOUR NAME(S) · YOUR COURSE / SECTION · YOUR SCHOOL

## Credits and notice

The Angat Buhay name, logo, photos and prize images belong to their respective owners and are used here only for a school project. Google Fonts (Rubik) is loaded from the Google Fonts CDN.
