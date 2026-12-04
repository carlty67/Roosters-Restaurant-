// ============================================================================
//  THE BOWERY — SITE CONTENT
//  This is the ONLY file you need to edit to change the website.
//  Change text between the quote marks, add or remove items, save, done.
//  (Items marked  >> CHANGE ME <<  are placeholders for your real details.)
// ============================================================================

export const restaurant = {
  name: 'Roosters Restaurant',
  logo: 'images/roosterslogo1.png', // put your logo in /public/images and write '/images/name.png'
  tagline: 'Modern fine dining, rooted in season and fire.',
  intro:
    'An intimate dining room where patient technique meets honest ingredients. Join us for an evening that unfolds slowly, one considered course at a time.',

  // >> CHANGE ME << your real details
  phone: '+263 77 828 9011',
  email: 'reservations.roosters@gmail.com',
  address: 'Shop 2 Zonkizizwe Complex, Bradfield, Bulawayo, Zimbabwe',
  mapLink: 'https://maps.app.goo.gl/ZNeANHfbuN5QHZYU8', // paste your Google Maps link here
  // For the map on the page: in Google Maps choose Share → Embed a map → copy
  // ONLY the address inside src="..." and paste it here. Leave '' to hide the map.
  mapEmbed: 'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d61336.88614496818!2d28.5545962!3d-20.1438894!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1eb55404faf2aead%3A0x52ad1ba77fd3a2bc!2sRoosters%20Pub%20%26%20Grill!5e1!3m2!1sen!2szw!4v1796275999810!5m2!1sen!2szw',
  instagram: 'https://www.instagram.com/roosters.zim/?hl=en', // paste your Instagram link, or leave ''
  facebook: 'https://www.facebook.com/Roosters-Pub-and-Grill-136111646553951/', // paste your Facebook page link, or leave ''
  tiktok: 'https://www.tiktok.com/@roosters.byo?lang=en-GB', // paste your TikTok link, or leave ''
  // The big headline on the first screen (like an award line). Leave '' to hide.
  // >> CHANGE ME << only keep this if it is true for The Bowery!
  heroBadge: 'Where Great Food Meets Great Moments.',

  // Shown in the contact section. Leave '' to hide.
  privateEvents:
    'Private dining, celebrations and corporate events — email or WhatsApp us to plan yours.',

  // Opening hours — one line per row
  hours: [
    { days: 'Tuesday – Saturday', time: '12:00 – 21:00' },
    { days: 'Sunday', time: '12:00 – 15:00' },
    { days: 'Monday', time: 'Closed' },
  ],

  // Words used in the "Our Story" section
  story: {
    heading: 'Our Story',
    // Photo of the chef / owner / dining room: put it in /public/images and
    // write '/images/chef.jpg'. Leave '' for an elegant placeholder.
    image: 'images/roosterslogo1.png',
    imageCaption: '',
    paragraphs: [
      'Roosters Pub & Grill has established itself as a recognised dining destination in Bulawayo, bringing together quality food, welcoming hospitality and a distinctive garden dining experience. Our restaurant has an inviting atmosphere, outdoor garden setting and hospitality receiving attention. We have also been showcased in travel and lifestyle content highlighting our diverse menu and accommodation of different dietary preferences. From Portuguese-style grilled chicken and quality steaks to fresh seafood and sushi, Roosters offers a varied dining experience for families, friends and food lovers.',
      'Our kitchen is led by a small team who care deeply about detail, from the first bread to the last petit four. Come hungry, stay as long as you like.',
    ],
  },
}

// Currency symbol shown before every price
export const currency = '$'

// ----------------------------------------------------------------------------
//  AWARDS & PRESS — a row of highlights under the first screen.
//  Only list real awards and press mentions. Delete the block to hide it.
//  >> CHANGE ME << these are placeholders
// ----------------------------------------------------------------------------
export const accolades = [
  { title: 'The Herald – Just Go Eat Out ', source: '21 November 2015 The Herald published a restaurant review, covering Roosters hospitality, interior design, garden seating, pond and dining experience.' },
  { title: 'Wanderlog – Best restaurants in Bulawayo', source: 'Roosters appears among the recommended restaurants in Bulawayo and has been included in multiple Wanderlog restaurant roundups. The July 2026 dinner list also features Roosters at number one in its Bulawayo Province selection.' },
]

// ----------------------------------------------------------------------------
//  SIGNATURES — big photo-and-text features, alternating left and right.
//  Use these for the things The Bowery is famous for. Add or remove blocks.
//  image: '/images/name.jpg' (put the photo in /public/images) or '' for a
//  placeholder. link: where the button goes ('#menu' = the menu section).
// ----------------------------------------------------------------------------
export const signatures = [
  {
    title: 'Spicy Cajun Chicken Pasta',
    text: 'Strong recommendation Chicken seasoned with Cajun spices, cherry tomatoes, sun-dried tomatoes, garlic and creamy Danish feta in a Parmigiano cream sauce. Expect a rich, creamy pasta with a little heat, savoury chicken and a slightly tangy cheese flavour.',
    image: 'images/cajunpasta.png',
    cta: 'See the mains',
    link: '#menu',
  },
  {
    title: 'Philadelphia Rolls',
    text: 'Fresh, flavourful and beautifully crafted. Our sushi brings together delicate seafood, creamy avocado, perfectly seasoned rice and delicious signature sauces. Every bite offers a balance of freshness, texture and flavour, making it the perfect choice for sushi lovers and adventurous foodies alike.',
    image: 'images/sushi.jpg',
    cta: 'See the starters',
    link: '#menu',
  },
  {
    title: 'Malva Pudding',
    text: 'A traditional South African baked dessert made with a soft, moist sponge and a rich caramel-like sauce. Usually served warm, often with custard or ice cream. Expect a sweet, buttery, slightly caramelised dessert.',
    image: 'images/malva.jpeg',
    cta: 'See desserts',
    link: '#menu',
  },
  {
    title: 'The Randy Rooster',
    text: 'Glenmorangie and amaretto liqueur brought to life with ginger ale and twist of lime! A little mischievous.',
    image: '',
    cta: 'See the drinks',
    link: '#menu',
  },
]

// ----------------------------------------------------------------------------
//  NEW MEALS — shown in the highlighted "New on the Menu" section.
//  Add a new dish by copying one block. Delete a block to remove it.
//  image: put a photo in the /public/images folder and write '/images/name.jpg'
//         (leave '' to show an elegant placeholder)
// ----------------------------------------------------------------------------
export const newMeals = [
  {
    name: '300g Rib-Eye Steak',
    description:
      'Served with onion rings and herb butter. You can add mushroom, pepper, roasted garlic, smoky BBQ or Cheddarmelt sauce. Expect a rich, beefy flavour, with the rib-eyes marbling helping give it a juicy texture.',
    price: 14,
    image: 'images/steak.jpeg',
    tag: 'Chef\'s pick',
  },
  {
    name: 'Crispy Chicken Strips',
    description:
      'Crunchy golden crumb with house-made sticky BBQ sauce',
    price: 14,
    image: 'images/seafood.jpg',
    tag: 'Classic',
  },
  {
    name: 'Chicken & Chips',
    description:
      'Tender chicken drumsticks, golden fries, house-made sticky BBQ sauce',
    price: 14,
    image: 'images/chicken.jpeg',
    tag: 'New',
  },
]

// ----------------------------------------------------------------------------
//  MENUS — each menu has a name and sections; each section has dishes.
//  Add / remove / rename anything. Mark a dish  veg: true  or  gf: true
//  to show a little V (vegetarian) or GF (gluten-free) badge.
// ----------------------------------------------------------------------------
export const menus = [
  {
    id: 'dinner',
    name: 'Dinner',
    note: 'Served Tuesday – Saturday evenings',
    sections: [
      {
        title: 'To Begin',
        dishes: [
          {
            name: 'Warm Sourdough',
            description: 'Cultured butter, smoked sea salt',
            price: 7,
            veg: true,
          },
          {
            name: 'Beef Tartare',
            description: 'Capers, shallot, egg yolk, rye crisp',
            price: 18,
          },
          {
            name: 'Roasted Beetroot',
            description: 'Whipped goat’s cheese, hazelnut, honey vinegar',
            price: 15,
            veg: true,
            gf: true,
          },
          {
            name: 'Seared Scallops',
            description: 'Cauliflower purée, brown butter, capers',
            price: 22,
            gf: true,
          },
        ],
      },
      {
        title: 'Mains',
        dishes: [
          {
            name: 'Fillet of Beef',
            description: 'Bone-marrow crust, pommes purée, red wine reduction',
            price: 44,
          },
          {
            name: 'Line-Caught Sea Bass',
            description: 'Saffron beurre blanc, fennel, charred leek',
            price: 36,
            gf: true,
          },
          {
            name: 'Wild Mushroom Risotto',
            description: 'Aged parmesan, truffle, crisp sage',
            price: 28,
            veg: true,
            gf: true,
          },
          {
            name: 'Slow-Roasted Lamb Shoulder',
            description: 'Garlic confit, rosemary jus, seasonal greens',
            price: 40,
            gf: true,
          },
        ],
      },
      {
        title: 'Sweet',
        dishes: [
          {
            name: 'Dark Chocolate Fondant',
            description: 'Salted caramel, vanilla bean ice cream',
            price: 14,
            veg: true,
          },
          {
            name: 'Lemon Posset',
            description: 'Shortbread crumb, candied zest',
            price: 12,
            veg: true,
          },
          {
            name: 'Cheese Selection',
            description: 'Three cheeses, quince, house crackers',
            price: 18,
            veg: true,
          },
        ],
      },
    ],
  },
  {
    id: 'lunch',
    name: 'Sunday Lunch',
    note: 'Served Sundays, 12:00 – 16:00',
    sections: [
      {
        title: 'Starters',
        dishes: [
          {
            name: 'Soup of the Day',
            description: 'Served with warm sourdough',
            price: 11,
            veg: true,
          },
          {
            name: 'Smoked Salmon',
            description: 'Dill crème fraîche, pickled cucumber, rye',
            price: 16,
          },
        ],
      },
      {
        title: 'The Roast',
        dishes: [
          {
            name: 'Roast Sirloin of Beef',
            description: 'Yorkshire pudding, roast potatoes, seasonal vegetables, gravy',
            price: 34,
          },
          {
            name: 'Herb-Crusted Chicken',
            description: 'Roast potatoes, seasonal vegetables, pan jus',
            price: 29,
          },
          {
            name: 'Nut Roast',
            description: 'Roast potatoes, seasonal vegetables, mushroom gravy',
            price: 26,
            veg: true,
          },
        ],
      },
    ],
  },
  {
    id: 'drinks',
    name: 'Drinks',
    note: 'Ask your server about our wine pairings',
    sections: [
      {
        title: 'Cocktails',
        dishes: [
          {
            name: 'The Bowery Old Fashioned',
            description: 'Bourbon, burnt sugar, orange bitters, smoke',
            price: 14,
          },
          {
            name: 'Garden Spritz',
            description: 'Elderflower, cucumber, sparkling wine, mint',
            price: 12,
          },
          {
            name: 'Espresso Martini',
            description: 'Vodka, coffee liqueur, fresh espresso',
            price: 13,
          },
        ],
      },
      {
        title: 'Wine by the Glass',
        dishes: [
          { name: 'Sauvignon Blanc', description: 'Crisp, citrus, mineral', price: 9 },
          { name: 'Chardonnay', description: 'Barrel-aged, butter, stone fruit', price: 11 },
          { name: 'Pinot Noir', description: 'Light, red berry, earthy', price: 12 },
          { name: 'Cabernet Sauvignon', description: 'Full, dark fruit, cedar', price: 13 },
        ],
      },
    ],
  },
]

// ----------------------------------------------------------------------------
//  BOOKINGS
//  Visitors fill in a form. Choose how their request reaches you:
//
//   1) formEndpoint — easiest "real" option. Make a free form at formspree.io,
//      paste the URL here (looks like https://formspree.io/f/abcdwxyz).
//      Every booking is then emailed to you automatically.
//
//   2) whatsapp — if formEndpoint is empty, the booking opens WhatsApp with
//      the details pre-written to this number (country code, digits only,
//      e.g. '263771234567').
//
//   3) If both are empty, it opens the visitor's email app addressed to
//      restaurant.email above.
// ----------------------------------------------------------------------------
export const booking = {
  formEndpoint: '',
  whatsapp: '263785086810',
  timeSlots: ['17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00'],
  maxPartySize: 10,
  // Days the restaurant is closed, so they can't be picked. 0 = Sunday … 6 = Saturday
  closedDays: [1],
  note: 'For parties of more than ten, please call us directly.',
}
export const menuPdf = {
  file: '/menu.pdf',
  pages: [
    '/images/menu/page1.jpg',
    '/images/menu/page2.jpg',
    '/images/menu/page3.jpg',
    '/images/menu/page4.jpg',
    '/images/menu/page5.jpg',
    '/images/menu/page6.jpg',
    '/images/menu/page7.jpg',
    '/images/menu/page8.jpg',
    '/images/menu/page9.jpg',
    '/images/menu/page10.jpg',
    '/images/menu/page11.jpg',
  ],
  // Each button jumps to a page. page: 1 means the first image in the list above.
  jumps: [
    { label: 'Starters', page: 1 },
    { label: 'Mains', page: 2 },
    { label: 'Desserts', page: 7 },
    { label: 'Drinks', page: 8 },
    { label: 'Cocktails & Mocktails', page: 10 },
  ],
}