# SikkiBINtta website

A plain HTML/CSS/JS website. No build step, no installs, no backend.

## Pages
- `index.html`: homepage (intro game, Saw that, lanyard, Who's watching, How it goes down, Mission, Volunteer form, BINventory, footer)
- `kit.html`: volunteer kit page
- `product.html?p=…`: one product page, filled in from the product list
- `cart.html`: "Your bin" (saved in the visitor's browser only)

## Where to change things
- **Colours, font sizes, spacing, corner radius:** top of `assets/css/style.css` (the `:root` block)
- **Products (names, prices, photos, descriptions):** top of `assets/js/common.js` (`PRODUCTS`)
- **Nav links, FAQs, email, Instagram, footer:** `assets/js/common.js` (`navHTML`, `FAQS`, `footerHTML`)
- **Kit items, session steps, "What to say" lines:** script at the bottom of `kit.html`
- **Intro timing:** `T = {…}` in `assets/js/intro.js`
- **Lanyard design:** replace `assets/img/lanyard.jpg` (a long horizontal strip)

## Fonts
- Hobeaux: Adobe Fonts web project (`https://use.typekit.net/rwm0wgj.css`, in each page's `<head>`)
- Source Sans 3: Google Fonts
- Sikki: `assets/fonts/sikki.woff2`

## Notes
- The volunteer form and checkout are front-end only. Nothing is saved or charged.
- Prices are placeholders.
