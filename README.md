# Cotton Closet website

A static, one-page site for Cotton Closet, a women's consignment shop in Allen, Texas. There is no build step: open `index.html`, or serve the folder with `python3 -m http.server`.

- `index.html`: all the text, contact details and the street map
- `styles.css`: colors, type and layout (colors are at the top)
- `script.js`: the "open now" line and the highlighted day

## Changing the hours

Update all three so they agree:

1. The hours table, the fallback status line and the descriptions in `index.html`
2. `openingHoursSpecification` in the `<head>` of `index.html` (used by Google)
3. The constants at the top of `script.js`

## Adding Andrea's photo

Save a portrait crop (4:5, about 960 by 1200 px) as `assets/img/andrea.jpg`, then follow the comment in the About section of `index.html`.

## Where things came from

- Address, phone, email and hours: the shop's Facebook, Instagram and Yelp pages, December 2026
- Consignment terms: the guide the shop posted on Instagram on December 8, 2026
- Photos: the shop's own Facebook page, plus photos and a video still supplied by the shop in December 2026
- The bio: the owner's notes and the Allen Moms profile of October 27, 2026
- Logo: the shop's Facebook page. It was only available at 480 px, so swap in an original file if one turns up
- Street map: drawn from OpenStreetMap data, which requires the credit shown on the map
- Fonts: Gilda Display and Montserrat, both under the SIL Open Font License
