# Roosters — Restaurant Website
**THIS IS NOT THE OFFICIAL WEBSITE, JUST A PERSONAL PROTOTYPE**
url: https://roostersrestaurant.netlify.app
Modern fine-dining site with a menu, a "New on the Menu" showcase, table booking, opening hours and contact details. Built with React + Vite.

## Making changes (no coding needed)

**Everything you will ever want to change lives in one file: `src/content.js`.**

| I want to…                         | Edit this in `src/content.js`                         |
| ---------------------------------- | ----------------------------------------------------- |
| Add a new meal to the highlights   | Copy a block inside `newMeals` and change the words   |
| Remove a meal                      | Delete its block (from `{` to `},`)                   |
| Change a price                     | Change the number next to `price:`                    |
| Add a dish to the menu             | Copy a dish inside `menus` → `sections` → `dishes`    |
| Add a whole new menu (e.g. Kids)   | Copy a full menu block inside `menus`, give it a new `id` |
| Change hours, phone, address       | Edit the `restaurant` block at the top                |
| Change the big headline line       | `heroBadge` in the `restaurant` block (`''` hides it) |
| Add awards / press mentions        | The `accolades` list (only list real ones)            |
| Edit the photo-and-text features   | The `signatures` list (they alternate left and right) |
| Show the map                       | Paste your Google Maps embed address into `mapEmbed`  |
| Add Facebook / Instagram           | `facebook` and `instagram` in the `restaurant` block  |
| Change the currency symbol         | Edit `currency`                                       |
| Change booking times / closed days | Edit the `booking` block at the bottom                |

Mark vegetarian dishes with `veg: true` and gluten-free with `gf: true`.

### Adding photos
1. Put the photo in the `public/images/` folder (e.g. `octopus.jpg`).
2. In `src/content.js`, set that meal's `image: '/images/octopus.jpg'`.

## Making bookings reach you

The booking form needs somewhere to send requests. In the `booking` block of `src/content.js`, pick one:

1. **Email via Formspree (recommended):** create a free form at formspree.io and paste its URL into `formEndpoint`. Each booking is emailed to you.
2. **WhatsApp:** put your number in `whatsapp` (country code, digits only). The booking opens a pre-written WhatsApp message.
3. **Email app:** leave both empty and the form opens the visitor's email app addressed to your `email`.

Bookings are *requests*; you confirm them with the guest by phone or email.

## Running it on your computer

```
npm install
npm run dev      # live preview while you edit
npm run build    # makes the finished site in the dist/ folder
```

## Putting it online

Upload the project to GitHub, then connect it to **Netlify** or **Vercel** (both have free plans). Build command: `npm run build`. Publish folder: `dist`. Then point your own domain (e.g. thebowery.co.zw) at it in their settings. Each time you change `src/content.js` and save it to GitHub, the live site updates automatically.

## Project layout

- `src/content.js` — all text, menus, prices, hours, booking settings
- `src/components/` — page sections (Hero, Accolades, Story, Signatures, NewMeals, Menu, Booking, Contact, Footer)
- `src/index.css` — colours and styling (gold is `--gold` at the top of the file)
