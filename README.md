# tairanhabib.com

My personal site, styled as a Windows 98 MS Paint window: **https://tairanhabib.com**

Every page is a "canvas" inside the Paint window, and the tools actually work. Visitors can draw on any page, and on the [Doodle](https://tairanhabib.com/draw.html) page they can submit a drawing to a public [Gallery](https://tairanhabib.com/gallery.html) after review.

## How it's built

Plain HTML, CSS, and JavaScript. No framework, no build step, no dependencies. GitHub Pages serves the repository as-is.

| File | Role |
|---|---|
| `index.html`, `projects.html`, `experience.html` | Content pages |
| `draw.html`, `gallery.html` | Blank canvas and the visitor gallery |
| [`paint.js`](paint.js) | Builds the Paint window around each page and implements the drawing tools on a `<canvas>` |
| [`doodle.js`](doodle.js) | Submits doodles and loads the gallery by calling Supabase's REST and Storage APIs with `fetch` |
| [`doodle-config.js`](doodle-config.js) | Supabase project URL and publishable key |
| [`style.css`](style.css) | All styling |

### Doodle submissions

A submitted doodle is flattened to a PNG, uploaded to Supabase Storage, and recorded in a `doodles` table with `approved = false`. The gallery only requests approved rows. Row-level security in the database lets anonymous visitors insert new doodles and read approved ones, and nothing else, which is why the publishable key can safely live in this repository.

## Run it locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.
