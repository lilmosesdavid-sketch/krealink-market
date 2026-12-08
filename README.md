# KreaLink — early marketplace website prototype

This is the first coded website foundation for KreaLink, an international creative-services marketplace.

## What is included

- Responsive homepage
- Creative service categories
- Explore page with keyword and category filtering
- Seller-interest form preview
- Join and sign-in placeholder pages
- Demo service data

## Important limitations

This is an early **front-end prototype**, not a live marketplace. The service cards are sample listings. The seller form only demonstrates the interface and does not transmit or store data. Authentication, database storage, messaging, orders, payments, seller verification, moderation and payout functionality are not connected yet.

Do not enter real personal information or passwords into this prototype.

## Run it locally

You need Node.js (a current LTS version) and npm installed.

1. Extract the ZIP.
2. Open a terminal in the `krealink-starter` folder.
3. Install packages:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open `http://localhost:3000` in your browser.

## Next development stage

1. Confirm the brand name and visual identity.
2. Create a Supabase project.
3. Add secure user authentication and role-based accounts (buyer/seller/admin).
4. Store seller profiles and service listings in the database.
5. Add service creation/editing and image uploads.
6. Add messaging and order workflows.
7. Select a payment provider that supports the company's registration country and seller payout countries.
8. Add dispute handling, moderation, privacy terms and operational policies before public launch.

## Suggested low-cost approach

Keep the project local during initial development. Use free tiers only after checking their current limits and terms. Do not purchase a domain or paid hosting until the product and brand name have been validated.
