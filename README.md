# Travel QUIZ

A personalized travel quiz app that helps discover the perfect weekend getaway destination in Spain. Answer 5 quick questions about your preferences, and get matched with an ideal destination based on your choices.

## Features

- **100% static** - No backend required, works completely offline
- **5-question quiz** - Quick and intuitive preference matching
- **Smart matching algorithm** - Scores destinations based on your answers
- **PWA ready** - Can be installed as a Progressive Web App
- **13+ destinations** - Includes sea, mountain, city, and rural options across Spain

## How to use it

1. Open `index.html` by double-clicking (works offline)
2. Answer 5 questions about your travel preferences
3. Get your personalized destination recommendation

**Tip:** On iPhone, you can "Add to Home Screen" to use it like a native app.

## How to publish it as a link (recommended)

### GitHub Pages (free):
1. Create a public repository
2. Upload these files
3. Go to Settings → Pages → Deploy from branch (main / root)
4. You'll have a link to share/use with QR code

### Vercel / Netlify (free):
- Drag the folder and you're done

## Customization

In `app.js` you can modify:

- **Questions** - Edit the `QUESTIONS` array to change quiz questions and answer options
- **Destinations** - Update the `EXPERIENCES` array to add/remove destinations and their matching criteria
- **Categories** - Modify the `CATS` object to change destination categories (MAR, MONTAÑA, CIUDAD, RURAL)
- **Scoring** - Adjust the `scoreExperience()` function to change how destinations are matched

## Technical Details

- Pure HTML/CSS/JavaScript (no dependencies)
- LocalStorage for state persistence
- Responsive design
- Accessible UI with ARIA labels