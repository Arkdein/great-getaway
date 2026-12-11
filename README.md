# The Great Getaway

A trip-picker site for a one-week holiday in the June 2027 school holidays (29 May to 27 June). It has four fully planned options: Hong Kong, Shanghai, Tokyo, and Sydney + Melbourne.

## What's on the site

- **Compare page**: a departure board that re-ranks itself as you move the interest sliders, plus a side-by-side table.
- **One page per destination**: why those dates, a day-by-day plan with a synced map (7 days, plus an optional Day 8), three hotel tiers, places to eat (local icons, themed cafés, special dinners), a book-early checklist, a budget estimator, and a "Choose this trip" button that can send the pick on WhatsApp.

Hearts, checklist ticks and the final pick are saved in the browser's local storage.

## Editing

All trip content lives in `data/*.js`, with one file per destination. Each stop has:

| Field | Meaning |
| --- | --- |
| `t` | Time |
| `n` | Name |
| `k` | Kind (`see`, `shop`, `play`, `eat`, `night`, `move`) |
| `tags` | Interest tags (`malls`, `creative`, `gaming`, `disney`) |
| `d` | Description |
| `w` | English Wikipedia article title, used for the photo (optional) |
| `ll` | `[lat, lng]` |
| `book` | Booking note (optional) |

The fit scores in `fit` and the planning numbers in `budget` drive the board ranking and the cost estimate.

## Hosting

The site is plain static HTML, CSS and JavaScript with no build step. In GitHub Pages, deploy from the `main` branch, root folder.

Photos load live from the Wikipedia API, and the maps use Leaflet with CARTO/OpenStreetMap tiles.
