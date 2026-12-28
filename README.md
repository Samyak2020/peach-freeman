# Peach Freeman

Website for Peach Freeman: homes, home loans and yoga in Las Vegas and Henderson. Plain HTML, CSS and JavaScript, nothing to install.

| Folder | What it is |
| --- | --- |
| `home/` | The website |
| `color-systems/` | The color options page, plus the whole website in each of the seven color schemes (`color-systems/site/`) |
| `logo-variations/` | The two logo versions, with every SVG |
| `logos/` | The earlier logo round |
| `build/` | Scripts that write the shared parts and the color options |

## Look at it

```
node home/serve.mjs home 4190
```

Then open http://localhost:4190.

## Change it

- Menu, footer, contact details and brokerage lines: edit `build/site.mjs`, then run `node build/stamp.mjs`. It writes them into every page.
- Everything else: edit the page itself in `home/`.
- After a change in `home/`, bring the color options up to date with `node build/colors.mjs`, then `node build/options.mjs`.
- Colors of each scheme: `build/palettes.mjs`.

## Still stand-ins

Listings, prices, client stories and events are samples until the real ones are connected. The map streets and outlines come from the US Census.
