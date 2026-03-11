# RidioTech Website

Modern, professional, enterprise-grade website for RidioTech - a US-registered technology consulting and IT staffing company.

## Features

- **Modern React Architecture**: Built with React.js for optimal performance
- **Responsive Design**: Fully mobile-first, optimized for all devices
- **Dark/Light Mode**: Theme toggle for user preference
- **Smooth Animations**: Professional animations and transitions
- **SEO Optimized**: Semantic HTML and meta tags ready
- **Accessibility**: WCAG 2.1 AA compliant design

## Pages

1. **Home** - Hero section, services overview, value propositions, industries
2. **Who We Are** - Company story, mission, values, approach
3. **Services** - Technology and talent solutions with detailed breakdowns
4. **Why RidioTech** - Key differentiators, methodology, security
5. **Industries** - Sector-specific solutions and expertise
6. **Case Studies** - Success stories and client testimonials
7. **Contact** - Contact form and company information

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd ridiotech-website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The website will open at [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Project Structure

```
ridiotech-website/
├── public/
│   ├── assets/          # Logo and icon files
│   └── index.html
├── src/
│   ├── components/      # Reusable components
│   │   ├── Navbar.js
│   │   ├── Navbar.css
│   │   ├── Footer.js
│   │   └── Footer.css
│   ├── pages/          # Page components
│   │   ├── Home.js
│   │   ├── Home.css
│   │   ├── About.js
│   │   ├── About.css
│   │   ├── Services.js
│   │   ├── Services.css
│   │   ├── WhyRidioTech.js
│   │   ├── WhyRidioTech.css
│   │   ├── Industries.js
│   │   ├── Industries.css
│   │   ├── CaseStudies.js
│   │   ├── CaseStudies.css
│   │   ├── Contact.js
│   │   └── Contact.css
│   ├── App.js          # Main app component
│   ├── App.css         # Global styles
│   └── index.js        # Entry point
└── package.json
```

## Customization

### Colors

Edit the CSS variables in `src/App.css`:

```css
:root {
  --primary-blue: #1E3A8A;
  --secondary-teal: #06B6D4;
  --accent-orange: #F97316;
  --light-gray: #F9FAFB;
  --dark-gray: #1F2937;
}
```

### Content

Update content directly in the page components located in `src/pages/`

### Contact Information

Update contact details in:
- `src/pages/Contact.js`
- `src/components/Footer.js`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Performance

- Fast load times (<3 seconds)
- Optimized images
- Lazy loading
- Smooth animations

## License

© 2024 RidioTech. All rights reserved.

## Support

For questions or support, contact: info@ridiotech.com
