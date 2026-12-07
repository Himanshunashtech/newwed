# Royal Wedding Invitation — React + Vite Editing Guide

All text, dates, venues, events, gallery photos, and blessings are centralized in **[src/data/weddingData.js](file:///c:/Users/Himanshu/Desktop/New%20folder%20(11)/src/data/weddingData.js)** and rendered on the `/` route in **[src/pages/HomePage.jsx](file:///c:/Users/Himanshu/Desktop/New%20folder%20(11)/src/pages/HomePage.jsx)**.

## Editing Section Data (`src/data/weddingData.js`)

1. **3D Pink Opening Envelope (`envelope`)**:
   - Leave `initials` and `coupleTitle` empty (`""`) to auto-generate from `bride.name` and `groom.name`, or enter custom text.
2. **Couple & Family (`bride`, `groom`)**:
   - Edit `name` and `parents`.
3. **Hero & Venue (`hero`, `wedding`)**:
   - Edit `dateFormatted`, `cardDateDay`, `cardDateSup`, `cardDateRest`, `time`, `venueName`, `venueAddress`, `googleMapsUrl`, and `countdownTarget` (`"YYYY-MM-DDTHH:MM:SS+05:30"`).
4. **Events (`events`)**:
   - Edit any of the 5 ceremonies (`Mehendi`, `Haldi`, `Sangeet`, `Shaadi`, `Reception`) or add/remove items.
5. **Gallery (`gallery`)**:
   - Add photos to `public/assets/images/` and update `src` (`"/assets/images/your-photo.jpg"`) and `caption`.
6. **Music (`music.src`)**:
   - Place your MP3 in `public/assets/media/` and update `music.src` (`"/assets/media/your-song.mp3"`).
## Regenerating the WhatsApp Share Card Image

Whenever you change the bride's name, groom's name, or marriage date in `src/data/weddingData.js`, run:

```bash
npm run share-image
```

This regenerates `public/assets/images/whatsapp-share-envelope.jpg` (`1200×630`) with the exact pink embossed envelope, wax seal initials, couple names, and marriage date. When deploying to a live domain, set `siteUrl` in `src/data/weddingData.js` (e.g. `"https://your-wedding-site.com"`) so WhatsApp link previews resolve the absolute `og:image` URL.
