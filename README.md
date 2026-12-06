# Ellis Home Improvement LLC — Website

Static one-page site for Ellis Home Improvement LLC, hosted on GitHub Pages. No build step.

```
index.html        page markup (all sections)
css/styles.css    all styles (design tokens are CSS variables on .site)
js/main.js        header/menu, scroll reveals, project filter, review carousel, form
favicon.svg       logo mark
.nojekyll         tells GitHub Pages to serve files as-is
```

## Editing content
Placeholder copy is in `[SQUARE BRACKETS]` in `index.html` (phone, email, license #, stats, testimonials, etc.).
Search for `[` and replace each one. Phone links use `tel:0000000000` and email links `mailto:info@example.com` — update those `href`s too.

Image areas are `.ph` placeholder blocks. Replace each with an `<img>` (e.g. `<img src="images/hero.jpg" alt="...">`) styled to fill the same box.

## Estimate form
GitHub Pages can't receive form posts. To get submissions by email, create a form on a service like Formspree and add its URL to the form:

```html
<form class="form" id="estimate-form" data-endpoint="https://formspree.io/f/XXXXXXX">
```

Without `data-endpoint`, the form only shows the thank-you message.

## Preview locally
Open `index.html` in a browser, or run `python3 -m http.server` and visit http://localhost:8000.
