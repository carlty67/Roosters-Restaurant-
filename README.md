# Roosters — Restaurant Website
**THIS IS NOT THE OFFICIAL WEBSITE, JUST A PERSONAL PROTOTYPE**
url: https://roostersrestaurant.netlify.app
Modern fine-dining site with a menu, a "New on the Menu" showcase, table booking, opening hours and contact details. Built with React + Vite.

## Making bookings reach you

The booking form needs somewhere to send requests. In the `booking` block of `src/content.js`, pick one:

1. **Email via Formspree (recommended):** create a free form at formspree.io and paste its URL into `formEndpoint`. Each booking is emailed to you.
2. **WhatsApp:** put your number in `whatsapp` (country code, digits only). The booking opens a pre-written WhatsApp message.
3. **Email app:** leave both empty and the form opens the visitor's email app addressed to your `email`.

Bookings are *requests*; you confirm them with the guest by phone or email.



## Project layout

- `src/content.js` — all text, menus, prices, hours, booking settings
- `src/components/` — page sections (Hero, Accolades, Story, Signatures, NewMeals, Menu, Booking, Contact, Footer)
- `src/index.css` — colours and styling (gold is `--gold` at the top of the file)
