# 🌟 Raghavendra N - Portfolio Website

A professional, dark-themed portfolio website built with React + Vite, featuring sophisticated design, smooth animations, and a premium user experience.

![Portfolio Preview](https://img.shields.io/badge/Status-Complete-success)
![React](https://img.shields.io/badge/React-19.2.0-blue)
![Vite](https://img.shields.io/badge/Vite-7.3.1-purple)

## 🚀 Quick Start

```bash
# Install dependencies (if needed)
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

**Development Server:** http://localhost:5174/

## ✨ Features

- **🎨 Sophisticated Dark Theme** - Deep blacks with warm amber/gold accents
- **✍️ Elegant Typography** - Google Fonts (Inter + Space Grotesk)
- **🎭 Smooth Animations** - Framer Motion scroll-triggered effects
- **📱 Fully Responsive** - Mobile-first design, works on all devices
- **♿ Accessible** - WCAG compliant, keyboard navigable
- **⚡ Fast Performance** - Optimized builds with Vite
- **🎯 SEO Ready** - Semantic HTML, proper meta tags

## 📁 Project Structure

```
my_portfolio/
├── index.html              # HTML entry with Google Fonts
├── src/
│   ├── index.css          # Global styles & CSS variables
│   ├── App.jsx            # Main app component
│   ├── App.css            # App-level styles
│   └── components/
│       ├── Navbar.jsx     # Fixed navigation bar
│       ├── Hero.jsx       # Hero section with typing animation
│       ├── About.jsx      # About section with stats
│       ├── Skills.jsx     # Categorized skills grid
│       ├── Projects.jsx   # Featured projects showcase
│       ├── Experience.jsx # Timeline of experience & education
│       ├── Contact.jsx    # Contact form & information
│       └── Footer.jsx     # Footer with social links
└── package.json           # Dependencies
```

## 🎨 Design System

### Color Palette
```css
Background:  #0a0a0a, #111111, #1a1a1a, #1f1f1f
Text:        #ffffff, #a0a0a0, #707070
Accent:      #f0c040 (warm amber/gold)
```

### Typography
- **Body:** Inter (300-700)
- **Headings:** Space Grotesk (400-700)
- **Scale:** Responsive with clamp()

### Spacing Scale
```css
xs:  0.5rem (8px)
sm:  1rem (16px)
md:  2rem (32px)
lg:  4rem (64px)
xl:  6rem (96px)
2xl: 8rem (128px)
```

## 📦 Technologies

- **React 19.2.0** - UI library
- **Vite 7.3.1** - Build tool & dev server
- **Framer Motion 12.34.3** - Animation library
- **React Icons 5.5.0** - Icon components
- **React Type Animation 3.2.0** - Typing effect
- **Pure CSS** - No Tailwind, clean custom styles

## 🎯 Sections

1. **Navbar** - Fixed, scroll-aware, mobile-responsive
2. **Hero** - Animated intro with typing effect & particles
3. **About** - Professional bio with achievement stats
4. **Skills** - Categorized technology showcase
5. **Projects** - 4 featured projects with descriptions
6. **Experience** - Timeline of education & work
7. **Contact** - Form + contact information
8. **Footer** - Social links & copyright

## 🎭 Key Animations

- Scroll-triggered fade-ins (Framer Motion useInView)
- Staggered children animations
- Smooth hover microinteractions
- Floating particles in hero
- Typing animation effect
- Navbar backdrop blur on scroll

## 📱 Responsive Breakpoints

- **Desktop:** 1200px+
- **Laptop:** 1024px
- **Tablet:** 768px
- **Mobile:** 480px
- **Small:** < 480px

## ♿ Accessibility Features

- ✅ Semantic HTML5 elements
- ✅ ARIA labels where needed
- ✅ Keyboard navigation
- ✅ Focus indicators
- ✅ Color contrast (WCAG AA)
- ✅ Screen reader friendly

## 🛠️ Customization

### Update Personal Info
Edit the data in each component:
- `Hero.jsx` - Name, title, description
- `About.jsx` - Bio text
- `Skills.jsx` - Add/remove skills
- `Projects.jsx` - Update project details
- `Experience.jsx` - Add experiences
- `Contact.jsx` - Update contact info

### Change Colors
Update CSS variables in `src/index.css`:
```css
:root {
  --color-accent: #f0c040; /* Change this */
  /* ... other colors */
}
```

### Modify Layout
Each component has its own CSS file for easy customization.

## 📊 Performance

- ⚡ Fast initial load
- 🎨 Smooth 60fps animations
- 📦 Optimized bundle size
- 🚀 Vite hot module replacement

## 🚀 Deployment

```bash
# Build for production
npm run build

# Output will be in `dist/` folder
# Deploy to: Vercel, Netlify, GitHub Pages, etc.
```

## 📄 License

MIT License - Feel free to use this template for your own portfolio!

## 👨‍💻 Developer

**Raghavendra N**
- 📧 Email: raghavendra.n@example.com
- 🐙 GitHub: [@raghavendra-n](https://github.com/raghavendra-n)
- 💼 LinkedIn: [raghavendra-n](https://linkedin.com/in/raghavendra-n)

---

**Built with ❤️ and lots of coffee ☕**
