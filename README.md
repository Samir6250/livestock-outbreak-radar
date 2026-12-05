# Livestock Outbreak Radar 🐄

**Team Alpha · Aethermind 2026 (BUCC) · Round 1 submission · SDG 2.3**

> ⚠️ **Static mockup with sample data.** There is no real AI model or server behind this prototype. All cases, names, numbers and confidence scores are made up for demonstration.

**Live mockup:** https://samir6250.github.io/livestock-outbreak-radar/

## Problem

Lumpy skin disease (LSD) has spread through Bangladesh's cattle since 2019. It cuts milk yields, damages hides and kills calves. Smallholder farmers often spot the skin nodules late, there are too few vets in rural upazilas, and dairy processors only find out about an outbreak when milk volumes from a collection area fall.

## Solution

Livestock Outbreak Radar gives para-vets and milk-collection staff a phone app, in Bangla, that:

1. **Triages LSD from a photo plus a symptom checklist**, returning a result such as "Likely LSD, 87%" with clear next steps (isolate, control flies, call the Upazila Livestock Office, vaccinate nearby cattle).
2. **Turns each report into an area alert**, by app and SMS, for farmers and collection points within 10 km.
3. **Shows processors and vets an outbreak map** of suspected cases by upazila, so they can plan vaccination and milk routing.

**Customer:** dairy processors (e.g. BRAC Dairy, PRAN, Milk Vita). Their collection staff and partner para-vets do the reporting; farmers use it free.
**Pricing:** free 3-month pilot, then BDT 3,000 per collection area per month.

## Screens in this mockup

| Screen | What it shows |
|---|---|
| **Home** | Pitch, how it works, links to the [pitch deck](https://drive.google.com/file/d/1WecypUnkAOlh2D5DTt2IX2tvsFYUdadl/view?usp=sharing) and [3-minute video](https://youtu.be/d4bClNeSjrg) |
| **Report** | Editable reporter (name, role, district, upazila, remembered on the device), photo upload or sample, symptom checklist in Bangla and English, simulated triage result and next steps |
| **Alerts** | Built from the reporter's area: cases within 10 km this week, nearby alerts, SMS version for feature phones |
| **Map** | Processor dashboard: KPIs and a clickable map. Tap a district to zoom in and see its risk level, 8-week trend, vaccination coverage, collection points at risk, upazila breakdown and a suggested action. 7/30-day filter |

## Tech

- Plain HTML, CSS and JavaScript. No build step, no backend.
- [Leaflet](https://leafletjs.com/) 1.9.4 (bundled in `vendor/leaflet`) with OpenStreetMap tiles for the map.
- Hosted free on GitHub Pages.
- Mobile-first layout, Bangla labels alongside English.

**Planned for the real product:** an image classifier fine-tuned on LSD cattle photos (on-device or lightweight API), geotagged reports, SMS gateway alerts, and a processor dashboard backed by a database.

## AI use, tools and credits

As required by rulebook section 7.2:

- **AI coding help:** this mockup's HTML, CSS, JavaScript, sample data and README were drafted with Claude (Anthropic) and reviewed by the team.
- **AI-made images:** `sample-cow.svg` and the SVG illustrations in `assets/` were drawn as code with AI help; `sample-cow.svg` and is labelled on the image as "Sample illustration · not a real photo".
- **Open-source tools:** [Leaflet](https://leafletjs.com/) 1.9.4 (BSD-2-Clause), map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors (ODbL), fonts Fraunces, Manrope and Hind Siliguri from Google Fonts (SIL Open Font License).
- **Data:** all cases, names, phone numbers and confidence scores are made-up sample data.

## License

[MIT](LICENSE) © 2026 Team Alpha

## Run locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Files

- `index.html`: all four screens
- `style.css`: styles
- `app.js`: sample data, screen switching, simulated triage, map
- `sample-cow.svg`: illustrated sample image (not a real photo)
- `assets/`: logo and illustrations (hand-built SVG)

Design: warm earthy palette with one bold accent, Fraunces and Manrope type with Hind Siliguri for Bangla.
