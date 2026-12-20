# Fleet Shift Portal

A lightweight, open-source bilingual (**Arabic / English** with RTL/LTR switching) driver zone and shift registration portal powered by **HTML/CSS/JS**, **Google Apps Script**, and **Google Sheets**.

Built for delivery fleet coordinators and logistics operations teams who need a zero-cost, mobile-friendly intake roster with client-side validation and one-click WhatsApp confirmation links.

## Features
- **Bilingual UI (EN/AR):** Instant language and direction (`LTR` ↔ `RTL`) toggle.
- **Built-in Input Validation:** Checks for full name length, 10-digit ID/Iqama format, and `05XXXXXXXX` mobile numbers.
- **Google Sheets Sync:** Automatically creates headers and appends structured registration rows via `Code.gs`.
- **WhatsApp Dispatch Summary:** Generates a pre-filled confirmation message link for the supervisor immediately after submission.
- **Zero Hosting Cost:** Works on GitHub Pages, Google Sites, or any static host.

## Quick Setup
1. **Create a Google Sheet** and open **Extensions → Apps Script**.
2. Paste the contents of `Code.gs` into the script editor and save.
3. Click **Deploy → New deployment → Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Copy the generated Web App URL.
5. Open `script.js` and update:
   - `SCRIPT_URL` with your Web App URL.
   - `SUPERVISOR_WHATSAPP` with your supervisor's WhatsApp number (without `+`).
6. Open `index.html` in a browser or host the folder on **GitHub Pages**.

## License
Distributed under the MIT License. See `LICENSE` for more information.
