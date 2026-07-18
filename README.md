# cloudy-soul-portfolio

Rime Tazout's digital autobiography, a coffee shop walkthrough of an engineer, poet, and weaver of threads and logic.

No build step. Plain HTML/CSS/JS + GSAP. Works by just opening `index.html`, and deploys to GitHub Pages as-is.

## Tables, in order

The door opens, table one (The Coffee Order), table two (The Project Table), table three (The Systems Room), table four (The Coffee Counter), table five (The Bookshelf), and Contact.

## Design system

- **Palette**: Cream `#FDF6F0`, Rose `#D4A5A5`, Burgundy `#8B3A3A`, Gold `#C9A96E`, Dark `#2C2C2C`, Beige `#E8D5C4`.
- **Type**: Cormorant Garamond for headers (an elegant, high-contrast serif), Playfair Display italic for quotes and accents, Inter for body text, JetBrains Mono for technical labels.
- **No emoji anywhere.** Every icon on the site, the corner sticker, the floating stickers, the speaking badge, the HRM and shop dashboard icons, the thumbs up and down on product reviews, is real hand-authored pixel art rendered on canvas, built in `js/pixel-art.js`.
- **No em dashes or en dashes** in any of the site's own copy. Sentences were rewritten with commas and periods instead. (The real poems in the Bookshelf chapter are left untouched, since that is Rime's own published punctuation.)

## What's real vs. what's a walkthrough

- **The Project Table (book, perfume, drink recommender)**: fully real. The scoring logic is ported line for line from the actual FastAPI backend and runs live against the actual data (99 books, 30 perfumes, 30 drinks), including "Roses and Thieves" as a real entry.
- **The Systems Room**: pixel-faithful replicas of the real frontends (HRM's Flutter app, RIMA CRAFTS' JavaFX app, and the Hospital Management System's real API-first backend with every page walked through). None are connected to their real backend servers, which aren't deployed publicly, stated on the page itself.
- **The Bookshelf**: real excerpts from both books, expandable in place.
- **The Coffee Counter**: the Association NIA entry now reflects the real relationship, think tank member and co-writer of a published public policy book on AI in healthcare, and links to the NIA publications page.
- **Content balance**: the professional/technical material (skills, the recommender, the Systems Room walkthroughs, the timeline) is the majority of the page; personal material (the Bookshelf, the crochet mention, hobby details) was trimmed and consolidated so the page reads roughly 80 percent professional, 20 percent personal.

## Local preview

```bash
cd portfolio
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploy to GitHub Pages

```bash
cd portfolio
git init
git add .
git commit -m "Initial commit, coffee shop portfolio"
git branch -M main
git remote add origin https://github.com/cloudy-soul/cloudy-soul-portfolio.git
git push -u origin main
```

Then on GitHub, go to Settings, then Pages, set Source to Deploy from a branch, branch main, folder root, and save. The live link appears on that same screen within about a minute, typically:

`https://cloudy-soul.github.io/cloudy-soul-portfolio/`

Every future push updates the live site automatically.

## Folder structure

```
portfolio/
├── index.html
├── style.css
├── README.md
├── assets/
│   ├── rime-portrait.jpeg
│   └── rime-candid.jpeg
└── js/
    ├── data-books.js       # real books, perfumes, drinks data
    ├── book-engine.js      # ported recommendation logic
    ├── data-hrm.js         # HRM mock data (real schema)
    ├── data-hospital.js    # Hospital mock data (real schema)
    ├── data-shop.js        # Shop mock catalogue and orders (real schema)
    ├── shop-chatbot.js     # ported real ShoppingChatbot.java logic
    ├── data-poems.js       # real poems, left exactly as published
    ├── pixel-art.js        # pixel-art renderer plus the full icon library
    └── app.js              # all animation and interaction logic
```
