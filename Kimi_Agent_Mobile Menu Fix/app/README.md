# IKKAI Japanese Restaurant Website

An elegant, cinematic website for IKKAI Japanese Restaurant in Naperville, IL.

![IKKAI Website](https://k7x6yqcwgv2hc.ok.kimi.link)

## Features

- **Cinematic Design**: Dark, intimate atmosphere with warm gold accents
- **Scroll-Driven Animations**: GSAP ScrollTrigger for smooth section transitions
- **Full Menu**: Complete menu with prices (Sushi, Maki, Nigiri, Salads, Desserts, Drinks)
- **Responsive**: Works beautifully on desktop and mobile
- **Mobile Menu**: Hamburger menu with smooth animations
- **Gallery**: Mosaic layout showcasing food and atmosphere
- **Contact Section**: Hours, address, phone, and embedded map

## Tech Stack

- React + TypeScript
- Vite
- Tailwind CSS
- GSAP (ScrollTrigger)
- Lucide React (icons)

## Getting Started

### On Replit

1. Click "Import from GitHub" or create a new Repl
2. Upload all files from this project
3. Run `npm install` in the Shell
4. Run `npm run dev` to start development server
5. Click "Open in new tab" to view the site

### Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
src/
├── components/
│   └── PersistentNav.tsx    # Navigation with mobile menu
├── sections/
│   ├── HeroSection.tsx      # Landing section
│   ├── MenuSection.tsx      # Reusable menu chapter
│   ├── GallerySection.tsx   # Photo mosaic
│   └── VisitSection.tsx     # Contact info
├── App.tsx                  # Main app with scroll logic
├── index.css                # Global styles
└── main.tsx                 # Entry point

public/                      # Static assets
├── *.jpg                    # Food images
└── ...
```

## Menu Data

The menu is based on actual IKKAI restaurant offerings:

- **Nigiri & Sashimi**: Chef's Omakase $38, Salmon $7, Tuna $8, etc.
- **Maki Rolls**: Cucumber $5, Spicy Tuna $9, IKKAI Roll $14, etc.
- **Premium Cuts**: Otoro $14, Uni MP, etc.
- **Starters**: Seaweed Salad $6, Edamame $5, etc.
- **Desserts**: Matcha Ice Cream $6, Mochi $7, etc.
- **Drinks**: Sake $12-14, Japanese Beer $8, etc.

## Customization

### Change Colors

Edit CSS variables in `src/index.css`:

```css
:root {
  --bg-primary: #0B0C0E;     /* Dark background */
  --bg-secondary: #F4F1EA;   /* Light section background */
  --accent: #C9A46B;         /* Gold accent */
  --text-primary: #F7F7F5;   /* Main text */
  --text-secondary: #B9B5AD; /* Secondary text */
}
```

### Update Menu Items

Edit the items array in `src/App.tsx` for each menu section.

### Replace Images

Add new images to `public/` folder and update the paths in the components.

## Deployment

### Replit

1. Click "Deploy" button
2. Choose "Static" deployment
3. Build command: `npm run build`
4. Output directory: `dist`

### Vercel/Netlify

Connect your GitHub repo for automatic deployments.

## Credits

- Design & Development: Created with Kimi
- Photos: AI-generated with warm cinematic grade
- Restaurant: IKKAI, 109 S Main St, Naperville, IL

## License

MIT License - Feel free to use and modify!
