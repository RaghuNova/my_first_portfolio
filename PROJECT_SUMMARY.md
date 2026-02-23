# Portfolio Website - Raghavendra N

## 🎉 Project Complete!

A professional, dark-themed portfolio website built with React + Vite, featuring sophisticated design and smooth animations.

## 🚀 Development Server

**Running at:** http://localhost:5174/

## ✨ Features Implemented

### Design Philosophy
- **Dark Theme**: Deep blacks (#0a0a0a) with warm amber/gold accent (#f0c040)
- **Typography**: Google Fonts - Inter (body), Space Grotesk (headings)
- **Animations**: Subtle framer-motion animations (scroll-triggered, hover effects, staggered reveals)
- **Spacing**: Generous whitespace and breathing room throughout
- **Aesthetic**: Minimal, editorial, premium - designed to impress

### Sections Built

1. **Navbar**
   - Fixed position with backdrop-blur on scroll
   - Smooth scroll navigation
   - Mobile responsive hamburger menu
   - Animated logo and links

2. **Hero Section**
   - Large animated name with gradient
   - TypeAnimation for rotating roles (Full Stack Developer, MERN Stack Engineer, etc.)
   - Subtle floating particles background
   - CTA buttons (View My Work, Get In Touch)
   - Social links (GitHub, LinkedIn, Email)
   - Scroll indicator

3. **About Section**
   - Professional bio highlighting skills and passion
   - Stats row (2+ years coding, 10+ projects, 5+ technologies)
   - Cards with hover animations
   - Scroll-triggered reveal animations

4. **Skills Section**
   - Categorized by Languages, Frontend, Backend, Tools
   - Icon-based skill cards with custom colors
   - Smooth hover effects and scale animations
   - Fully responsive grid layout

5. **Projects Section**
   - 4 featured projects with realistic descriptions:
     - TaskFlow (MERN task management)
     - DevConnect (developer social platform)
     - WeatherLens (weather dashboard)
     - CodeVault (code snippet manager)
   - Gradient headers for each project
   - Tech stack tags
   - View Project and Source Code links
   - Staggered animation on scroll

6. **Experience & Education Section**
   - Timeline-style layout
   - NIE Mysore education entry
   - Freelance web developer experience
   - Open source contributor entry
   - Icon-based timeline markers
   - Highlights for each entry

7. **Contact Section**
   - Clean, functional contact form
   - Contact information cards (Email, Phone, GitHub, LinkedIn)
   - Subtle background gradient
   - Form validation and placeholder text

8. **Footer**
   - Social links
   - Animated heart icon
   - Copyright and tagline
   - Scroll-to-top functionality

## 🎨 Design Details

### Color Palette
```css
--color-bg-primary: #0a0a0a
--color-bg-secondary: #111111
--color-bg-elevated: #1f1f1f
--color-accent: #f0c040
--color-text-primary: #ffffff
--color-text-secondary: #a0a0a0
```

### Key Animations
- Fade-in on scroll (framer-motion useInView)
- Staggered children animations
- Smooth hover state transitions
- Floating particles in hero
- Gentle parallax effects
- Heartbeat animation on footer heart icon

## 📱 Responsive Design

Fully responsive across all devices:
- Desktop (1200px+)
- Tablet (768px - 1024px)
- Mobile (480px - 768px)
- Small mobile (< 480px)

## 🛠️ Technologies Used

- **React 19.2.0** - UI framework
- **Vite 7.3.1** - Build tool
- **Framer Motion 12.34.3** - Animations
- **React Icons 5.5.0** - Icon library
- **React Type Animation 3.2.0** - Typing effect
- **CSS Modules** - Styling (no Tailwind, clean CSS)

## 📁 File Structure

```
my_portfolio/
├── index.html (Google Fonts added)
├── src/
│   ├── App.jsx (main layout)
│   ├── App.css (app-level styles)
│   ├── index.css (global styles, CSS variables, reset)
│   └── components/
│       ├── Navbar.jsx + Navbar.css
│       ├── Hero.jsx + Hero.css
│       ├── About.jsx + About.css
│       ├── Skills.jsx + Skills.css
│       ├── Projects.jsx + Projects.css
│       ├── Experience.jsx + Experience.css
│       ├── Contact.jsx + Contact.css
│       └── Footer.jsx + Footer.css
```

## 🎯 Quality Checklist

✅ Zero TypeScript errors (N/A - using JavaScript)
✅ Professional UI design - NOT generic AI template
✅ Sophisticated dark theme with consistent color palette
✅ Smooth, subtle animations (no cheesy effects)
✅ Generous whitespace and clean layout
✅ Mobile responsive across all breakpoints
✅ Accessible (keyboard navigation, WCAG contrast)
✅ Custom scrollbar styled for dark theme
✅ Google Fonts properly integrated
✅ All components complete (no placeholders/TODOs)
✅ Clean, maintainable code structure

## 🚦 How to Run

```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📝 Personal Information

- **Name**: Raghavendra N
- **Title**: Full Stack Developer & CS Student
- **Education**: 2nd Year ISE at NIE, Mysore
- **Skills**: Java, Python, C, C++, JavaScript, React, Node.js, Express.js, MongoDB
- **Email**: raghavendra.n@example.com (dummy)
- **Phone**: +91 98765 43210 (dummy)
- **GitHub**: https://github.com/raghavendra-n (dummy)
- **LinkedIn**: https://linkedin.com/in/raghavendra-n (dummy)

## 🎨 Design Highlights

1. **Grain Texture Overlay**: Subtle SVG noise filter on body for premium feel
2. **Gradient Accents**: Used sparingly on hero name and section underlines
3. **Hover Microinteractions**: Every interactive element has thoughtful hover states
4. **Typography Scale**: Consistent, responsive clamp() values for all headings
5. **Border Treatment**: Subtle borders (rgba(255, 255, 255, 0.08)) for depth
6. **Shadow System**: Layered shadows for elevation (sm, md, lg, accent)
7. **Scroll Animations**: UseInView hook with margin offset for perfect timing
8. **Color Consistency**: Accent color used purposefully, not randomly scattered

---

**✨ The site is now live and ready to impress!** Visit http://localhost:5174/ to view it.
