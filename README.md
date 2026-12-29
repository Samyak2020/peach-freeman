# Peach Freeman

Website for Peach Freeman: homes, home loans and yoga in Las Vegas and Henderson. Plain HTML, CSS and JavaScript, nothing to install.

| Folder | What it is |
| --- | --- |
| `home/` | The website, in the default color scheme (Sunset). Made by `build/colors.mjs`, so change `base/` instead |
| `base/` | The pages, styles and scripts to edit |
| `color-systems/` | The color options page, plus the whole website in both color schemes, Sunset and Open House (`color-systems/site/`) |
| `drafts/` | Four color schemes saved for later: Coast, Hedge, Blue Hour and Lake. `build/drafts.mjs` says how to bring one back |
| `logo-variations/` | The two logo versions, with every SVG |
| `logos/` | The earlier logo round |
| `build/` | Scripts that write the shared parts and the color options |

## Look at it

```
node home/serve.mjs home 4190
```

Then open http://localhost:4190.

## Change it

- Menu, footer, contact details and brokerage lines: edit `build/site.mjs`, then run `node build/stamp.mjs`. It writes them into every page in `base/`.
- Everything else: edit the page itself in `base/`. Photos and fonts are in `home/assets/`.
- Then run `node build/colors.mjs`. It makes `home/` and the color options site. Run `node build/options.mjs` if the options page should change too.
- Default color scheme: `DEFAULT` at the top of `build/colors.mjs`.
- Colors of each scheme: `build/palettes.mjs`.

## Still stand-ins

Listings, prices, client stories and events are samples until the real ones are connected. The map streets and outlines come from the US Census.
