# Promotional CTA - Untitled UI

A React application showcasing a promotional CTA section for Untitled UI with interactive charts and modern design.

## Features

- 🎨 Modern promotional CTA design
- 📊 Interactive charts using MUI X Charts
- 🎥 Video player mockup interface
- 💰 Account balance visualization
- 📱 Responsive design
- ⚡ Built with Vite for fast development

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Material-UI v5** - Component library
- **MUI X Charts** - Chart components
- **Emotion** - CSS-in-JS styling
- **Vite** - Build tool

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Building for Production

To create a production build:

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## Deployment

### Static Hosting (Netlify, Vercel, GitHub Pages)

1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy the `dist/` folder to your hosting provider.

### Netlify

- Connect your repository to Netlify
- Set build command: `npm run build`
- Set publish directory: `dist`

### Vercel

- Connect your repository to Vercel
- Build command: `npm run build`
- Output directory: `dist`

### GitHub Pages

1. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Add to package.json scripts:
   ```json
   "deploy": "gh-pages -d dist"
   ```

3. Build and deploy:
   ```bash
   npm run build
   npm run deploy
   ```

## Project Structure

```
src/
├── assets/
│   └── icons/           # SVG icon components
├── components/
│   ├── PromotionalCTA.tsx           # Main component
│   ├── MainContentSection.tsx      # Left content area
│   ├── UIShowcaseBackground.tsx     # Right showcase area
│   ├── CustomerMetricsCard.tsx      # Metrics with chart
│   ├── VideoPlayerMockup.tsx        # Video interface
│   ├── AccountBalanceCard.tsx       # Balance with pie chart
│   ├── GrowthIndicator.tsx          # Growth percentage
│   └── PromotionalCTAMockData.ts    # Mock data
├── theme.ts             # MUI theme configuration
├── index.css           # Global styles
└── main.tsx            # Application entry point
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## License

This project is licensed under the MIT License.