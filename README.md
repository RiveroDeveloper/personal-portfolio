# Samuel Rivero - Personal Portfolio

A modern, responsive portfolio website showcasing my projects and skills as a Full Stack Developer. Built with React, featuring smooth GSAP animations and a clean, professional design.

## Live Demo

**[View Portfolio](https://samuel-rivero-portfolio.netlify.app)**

## Features

- **Responsive Design**: Optimized for all devices from mobile to desktop
- **Smooth Animations**: GSAP-powered scroll-triggered animations throughout
- **Interactive Project Modals**: Detailed project information with live demos and GitHub links
- **Dark/Light Theme**: Toggle between themes with smooth transitions
- **Modern UI/UX**: Clean design with glass-morphism effects and smooth interactions
- **Performance Optimized**: Fast loading and efficient animations with proper cleanup

## Built With

### Frontend
- **React 18** - UI framework with hooks (compatible with tech-stack-icons)
- **Vite** - Build tool and development server
- **CSS Modules** - Scoped styling
- **GSAP** - Professional animations and ScrollTrigger

### Design & Assets
- **Tech Stack Icons** - Technology badge components
- **Custom Icons** - SVG assets for social links and theme toggle
- **Responsive Images** - Optimized project screenshots

### Tools & Libraries
- **ESLint** - Code linting and formatting
- **Modern JavaScript** - ES6+ features

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/RiveroDeveloper/personal-portfolio.git
cd personal-portfolio
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

### Build for Production
```bash
npm run build
```

## Deployment

This project is configured for easy deployment on Netlify:

1. **Connect Repository**: Link your GitHub repository to Netlify
2. **Automatic Configuration**: The included `netlify.toml` file handles build settings
3. **Build Command**: `npm run build`
4. **Publish Directory**: `dist`
5. **Node Version**: 18 (for compatibility)

### Deployment Files
- `netlify.toml` - Netlify build configuration
- `.npmrc` - NPM dependency resolution settings

## Project Structure

```
src/
├── assets/          # Images, PDFs, and SVG icons
├── sections/        # Main page sections
│   ├── Hero/        # Landing section with intro
│   ├── Skills/      # Technology skills showcase
│   ├── Projects/    # Project portfolio with modals
│   ├── Contact/     # Contact form
│   ├── common/      # Shared components
│   └── animations/  # GSAP animation functions
└── App.jsx          # Main application component
```

## Key Sections

### Hero Section
- Personal introduction with animated elements
- Social media links (LinkedIn, GitHub)
- Downloadable resume
- Theme toggle functionality

### Skills Section
- Organized by Frontend, Backend, and Tools
- Animated skill badges with technology icons
- Responsive grid layout

### Projects Section
- Featured project cards with hover effects
- Detailed modal overlays with:
  - Project descriptions and features
  - Technology stack badges
  - Live demo and GitHub repository links
  - Professional screenshots

### Contact Section
- Functional contact form using Formspree
- Animated form elements
- Responsive design

## Featured Projects

1. **[CocoaApp](https://cocoa-frontend-ytxc.onrender.com/)** - Tracks how ripe or sick the fruit is on every tree of a cacao farm
2. **[AutoMatch](https://automatch-q0b8.onrender.com/)** - Compares cars spec by spec, with prices in your currency
3. **[NetDrive](https://net-drive-kappa.vercel.app/)** - Watches and steers a driverless vehicle through a C server
4. **[DFSha](https://github.com/RiveroDeveloper/dfsha)** - Spreads each file over several machines, so none is lost when one fails
5. **[SERENA](https://serena-boat-interface.onrender.com/)** - Boat instruments and controls in one live screen
6. **[Kairon](https://github.com/RiveroDeveloper/kairon)** - File system that keeps every version and stores only what changed
7. **[PackTrack](https://packtrack-qxr5.onrender.com/)** - Shows where every package is and what is holding it up
8. **[SpokenCV](https://spokencv.web.app)** - Say it, and it becomes your CV
9. **[CRM LOG](https://prospect-audio-filler.onrender.com/)** - Prospect log filled by voice

## Responsive Design

- **Mobile First**: Optimized for mobile devices
- **Tablet Support**: Adjusted layouts for medium screens
- **Desktop Enhanced**: Full feature experience on large screens
- **Flexible Breakpoints**: Smooth transitions between device sizes

## Animation System

Custom GSAP animation library with:
- Scroll-triggered animations
- Staggered element animations
- Hero section entrance effects
- Modal transitions
- Responsive animation adjustments

## Performance Features

- **Lazy Loading**: Optimized image loading
- **Animation Cleanup**: Proper GSAP trigger disposal
- **Efficient Re-renders**: Optimized React component updates
- **Smooth Scrolling**: Hardware-accelerated animations

## Technical Notes

- **React 18 Compatibility**: Uses React 18 for compatibility with tech-stack-icons library
- **Legacy Peer Dependencies**: Configured to handle dependency resolution conflicts
- **Build Optimization**: Vite-powered build process with CSS and JS minification

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

**Samuel Rivero** - Full Stack Developer

- Portfolio: [https://samuel-rivero-portfolio.netlify.app](https://samuel-rivero-portfolio.netlify.app)
- LinkedIn: [rivero-dev](https://www.linkedin.com/in/rivero-dev/)
- GitHub: [@SamuelRivero50](https://github.com/SamuelRivero50)
- Email: [Contact through portfolio form]

---

If you found this portfolio helpful or inspiring, please consider giving it a star!
