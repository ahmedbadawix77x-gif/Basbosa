# Basbosa Sweets Website

**An Arabic-first (RTL) storefront for a traditional sweets shop, "The Golden Basbosa", with a product catalog, filters, a persistent shopping cart and an offers slider.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## Features

- Arabic RTL layout with sections for About, Products, Categories, Special Offers, Customer Reviews and Contact.
- Product filtering by category.
- Shopping cart: add and remove items, change quantities, live total and item count, **saved in the browser (localStorage)** so it survives a refresh.
- Offers slider and scroll-reveal animations (IntersectionObserver).
- Contact form with email validation and on-screen notifications.
- Scroll-to-top button and responsive design for phones and desktops.

## Live demo

[ahmedbadawix77x-gif.github.io/Basbosa](https://ahmedbadawix77x-gif.github.io/Basbosa/)

## Run it

No build step. Open `index.html` in a browser, or serve the folder:

```bash
git clone https://github.com/ahmedbadawix77x-gif/Basbosa.git
cd Basbosa
python -m http.server 8000     # then open http://localhost:8000
```

## Files

```
index.html   page structure and content
style.css    styling and responsive rules
script.js    catalog, filters, cart, slider, form logic (about 770 lines)
```

## Author

**Ahmed Badawy**, Data Engineer and web developer.
GitHub: [@ahmedbadawix77x-gif](https://github.com/ahmedbadawix77x-gif) · Portfolio: [ahmed-badawy-portfolio.vercel.app](https://ahmed-badawy-portfolio.vercel.app)
