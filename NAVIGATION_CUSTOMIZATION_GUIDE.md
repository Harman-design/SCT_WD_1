# ScrollSpy Navigation - Customization Guide

## Overview
This is a modern, fully-featured responsive navigation bar with advanced scroll interactions, theme switching, dropdown menus, and accessibility features.

## Features
- ✅ Fixed position navigation
- ✅ Dynamic styling on scroll (height, shadow, background changes)
- ✅ Auto-highlighting of active sections (IntersectionObserver)
- ✅ Light/Dark theme toggle with localStorage persistence
- ✅ Dropdown menus and Mega menu support
- ✅ Multiple navigation style variants (Default, Minimal, Bold, Glass)
- ✅ Parallax scroll effects (6 layers)
- ✅ Fade-in animations on scroll
- ✅ Mobile-friendly hamburger menu with focus trapping
- ✅ Full keyboard navigation support
- ✅ ARIA attributes for accessibility
- ✅ Smooth scroll behavior
- ✅ Skip-to-content link for screen readers

---

## Customization Guide

### 1. **Color Theme Customization**

All color variables are defined at the top of `/app/frontend/src/App.css` in the `:root` section.

#### Light Theme Colors
```css
:root {
  /* Primary Colors */
  --primary-color: #6366f1;           /* Main brand color */
  --primary-hover: #4f46e5;           /* Hover state for primary */
  
  /* Background Colors */
  --background-color: #ffffff;        /* Page background */
  --nav-bg-transparent: rgba(255, 255, 255, 0.95);  /* Nav default */
  --nav-bg-scrolled: rgba(255, 255, 255, 0.98);     /* Nav when scrolled */
  
  /* Text Colors */
  --text-primary: #1f2937;            /* Main text color */
  --text-secondary: #6b7280;          /* Secondary text */
  --text-light: #9ca3af;              /* Light text/disabled */
  
  /* UI Elements */
  --border-color: #e5e7eb;            /* Borders and dividers */
  --card-bg: rgba(255, 255, 255, 0.15);  /* Card backgrounds */
  --card-hover-bg: rgba(255, 255, 255, 0.25);  /* Card hover state */
}
```

#### Dark Theme Colors
```css
[data-theme="dark"] {
  --primary-color: #818cf8;
  --primary-hover: #6366f1;
  --background-color: #111827;
  --nav-bg-transparent: rgba(17, 24, 39, 0.95);
  --nav-bg-scrolled: rgba(17, 24, 39, 0.98);
  --text-primary: #f9fafb;
  --text-secondary: #d1d5db;
  /* ... etc */
}
```

#### Section Gradient Colors
```css
:root {
  --section-home: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --section-about: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  --section-services: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  --section-portfolio: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
  --section-contact: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
}
```

---

### 2. **Navigation Height Customization**

Control the navigation bar height in normal and scrolled states:

```css
:root {
  --nav-height: 80px;              /* Default navigation height */
  --nav-height-scrolled: 64px;     /* Height after scrolling */
}
```

**Mobile Heights** (automatically applied at 768px and below):
```css
@media (max-width: 768px) {
  :root {
    --nav-height: 70px;
    --nav-height-scrolled: 60px;
  }
}
```

---

### 3. **Logo Size Customization**

Adjust the logo/brand area size:

```css
:root {
  --logo-size: 40px;               /* Default logo size */
  --logo-size-scrolled: 32px;      /* Logo size when scrolled */
}
```

---

### 4. **Scroll Trigger Threshold**

Change when the navigation style changes during scroll.

**Location:** `/app/frontend/src/App.js` (line ~48)

```javascript
// Change the scroll threshold (default: 50px)
if (currentScrollY > 50) {
  setIsScrolled(true);
} else {
  setIsScrolled(false);
}
```

Change `50` to any value:
- Lower value (e.g., `20`) = triggers sooner
- Higher value (e.g., `100`) = triggers later

---

### 5. **Transition Speed & Easing**

Control animation timing:

```css
:root {
  --transition-speed: 0.3s;        /* Animation duration */
  --transition-easing: cubic-bezier(0.4, 0, 0.2, 1);  /* Easing function */
}
```

**Common Easing Functions:**
- `ease-in-out` - Standard smooth
- `cubic-bezier(0.4, 0, 0.2, 1)` - Material Design (current)
- `cubic-bezier(0.68, -0.55, 0.265, 1.55)` - Bounce effect
- `linear` - Constant speed

---

### 6. **Shadow Customization**

Adjust shadow depth and intensity:

```css
:root {
  --shadow-color: rgba(0, 0, 0, 0.1);           /* Shadow color/opacity */
  --shadow-color-scrolled: rgba(0, 0, 0, 0.15); /* Scrolled shadow */
  
  --shadow-normal: 0 1px 3px var(--shadow-color);
  --shadow-scrolled: 0 4px 12px var(--shadow-color-scrolled);
}
```

**Shadow Format:** `[x-offset] [y-offset] [blur] [color]`

Examples:
- Subtle: `0 1px 2px rgba(0, 0, 0, 0.05)`
- Medium: `0 4px 12px rgba(0, 0, 0, 0.15)` (current)
- Strong: `0 8px 24px rgba(0, 0, 0, 0.25)`

---

### 7. **Spacing Customization**

Control padding and spacing:

```css
:root {
  --nav-padding-x: 2rem;           /* Horizontal padding */
  --nav-padding-y: 1rem;           /* Vertical padding */
}
```

---

### 8. **IntersectionObserver Settings**

Fine-tune when sections are considered "active".

**Location:** `/app/frontend/src/App.js` (line ~60)

```javascript
const observerOptions = {
  root: null,
  rootMargin: "-20% 0px -70% 0px",  // [top] [right] [bottom] [left]
  threshold: 0
};
```

**rootMargin Explanation:**
- `-20% 0px -70% 0px` means:
  - Top: Ignore top 20% of viewport
  - Bottom: Ignore bottom 70% of viewport
  - The middle 10% is the "active zone"

**Adjust for different behavior:**
- `-10% 0px -80% 0px` - Smaller active zone (more precise)
- `-30% 0px -60% 0px` - Larger active zone (switches earlier)

---

### 9. **Font Customization**

Change the font family:

**Location:** `/app/frontend/src/App.css` (line ~79)

```css
body {
  font-family: 'Space Grotesk', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}
```

**To change the font:**
1. Import your font (Google Fonts example):
   ```html
   <!-- Add to /app/frontend/public/index.html -->
   <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
   ```

2. Update CSS:
   ```css
   body {
     font-family: 'Poppins', sans-serif;
   }
   ```

---

### 10. **Navigation Style Variants**

The app includes 4 pre-built navigation styles. Switch between them using the style switcher (grid icon) in the navigation bar.

#### Available Styles:

1. **Default** - Balanced, modern navigation
2. **Minimal** - Clean and simple
3. **Bold** - Strong typography, uppercase links
4. **Glass** - Glassmorphism effect with frosted glass

#### Customize Style Variants:

**Location:** `/app/frontend/src/App.css` (line ~520)

Example - Modify Bold Style:
```css
.nav-style-bold .nav-link {
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
```

---

### 11. **Dropdown & Mega Menu Configuration**

Add or modify dropdown menus and mega menus.

**Location:** `/app/frontend/src/App.js` (line ~16)

#### Add a Dropdown Menu:
```javascript
const sections = [
  { id: "home", label: "Home" },
  { 
    id: "about", 
    label: "About",
    dropdown: [
      { id: "team", label: "Our Team" },
      { id: "history", label: "History" },
      { id: "mission", label: "Mission" }
    ]
  },
  // ... more sections
];
```

#### Add a Mega Menu:
```javascript
{ 
  id: "services", 
  label: "Services",
  megaMenu: [
    {
      category: "Development",
      items: [
        { id: "web-dev", label: "Web Development" },
        { id: "mobile-dev", label: "Mobile Apps" }
      ]
    },
    {
      category: "Design",
      items: [
        { id: "ui-design", label: "UI Design" },
        { id: "ux-research", label: "UX Research" }
      ]
    }
  ]
}
```

---

### 12. **Parallax Effect Speed**

Adjust parallax layer speeds.

**Location:** `/app/frontend/src/App.js` (line ~86)

```javascript
const handleParallax = () => {
  const scrolled = window.scrollY;
  const parallaxElements = document.querySelectorAll('.parallax-bg');
  
  parallaxElements.forEach((el, index) => {
    const speed = 0.3 + (index * 0.1);  // Adjust speed multiplier
    el.style.transform = `translateY(${scrolled * speed}px)`;
  });
};
```

**Speed Values:**
- Lower (e.g., `0.1`) = Slower movement
- Higher (e.g., `0.5`) = Faster movement
- `index * 0.1` creates varied speeds for each layer

---

### 13. **Fade-in Animation Timing**

Control fade-in animation threshold and timing.

**Location:** `/app/frontend/src/App.js` (line ~98)

```javascript
const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in-visible');
      }
    });
  },
  { threshold: 0.1 }  // Change this value (0.0 - 1.0)
);
```

**Threshold Values:**
- `0.1` - Triggers when 10% of element is visible (current)
- `0.5` - Triggers when 50% is visible
- `1.0` - Triggers when 100% is visible

**Animation Duration & Transform:**

**Location:** `/app/frontend/src/App.css` (line ~91)

```css
.fade-in {
  opacity: 0;
  transform: translateY(30px);      /* Start position (30px down) */
  transition: opacity 0.8s ease,    /* Fade duration */
              transform 0.8s ease;  /* Movement duration */
}

.fade-in-visible {
  opacity: 1;
  transform: translateY(0);         /* End position */
}
```

---

### 14. **Mobile Breakpoints**

Customize responsive breakpoints.

**Location:** `/app/frontend/src/App.css` (line ~561)

```css
/* Tablet and below */
@media (max-width: 1024px) {
  /* Tablet styles */
}

/* Mobile and below */
@media (max-width: 768px) {
  /* Mobile styles */
  .nav-links,
  .nav-actions {
    display: none;  /* Hide desktop nav */
  }
  
  .hamburger {
    display: flex;  /* Show hamburger */
  }
}

/* Small mobile */
@media (max-width: 640px) {
  /* Extra small screen styles */
}
```

---

## Advanced Customizations

### Adding New Sections

1. **Add section to array** in `/app/frontend/src/App.js`:
```javascript
const sections = [
  // ... existing sections
  { id: "new-section", label: "New Section" }
];
```

2. **Add section HTML** after existing sections:
```javascript
<section id="new-section" className="section section-new" data-testid="section-new">
  <div className="parallax-bg parallax-layer-7"></div>
  <div className="section-content">
    <h2 className="section-title fade-in">Your Title</h2>
    <p className="section-description fade-in">Your content...</p>
  </div>
</section>
```

3. **Add section styling** in `/app/frontend/src/App.css`:
```css
:root {
  --section-new: linear-gradient(135deg, #yourcolor1 0%, #yourcolor2 100%);
}

.section-new {
  background: var(--section-new);
}

[data-theme="dark"] {
  --section-new: linear-gradient(135deg, #darkcolor1 0%, #darkcolor2 100%);
}
```

---

## Browser Support

- ✅ Chrome/Edge 90+ (Full support)
- ✅ Firefox 88+ (Full support)
- ✅ Safari 14+ (Full support)
- ✅ Mobile browsers (Optimized)
- ⚠️ IE11 (Graceful degradation, basic functionality only)

### Fallbacks Included:
- `@supports` rules for backdrop-filter
- `@supports` rules for CSS variables
- Reduced motion support (`prefers-reduced-motion`)
- High contrast mode support (`prefers-contrast`)

---

## Accessibility Features

- ✅ Skip-to-content link (Tab to reveal)
- ✅ ARIA labels and roles
- ✅ Keyboard navigation (Tab, Shift+Tab, Escape)
- ✅ Focus visible states
- ✅ Focus trapping in mobile menu
- ✅ Screen reader friendly
- ✅ Semantic HTML structure
- ✅ High contrast mode support

---

## Performance Optimization

### Already Implemented:
- IntersectionObserver (efficient viewport detection)
- CSS transforms for parallax (GPU accelerated)
- Passive event listeners
- `will-change` property on animated elements
- Debounced scroll handlers
- LocalStorage for theme persistence

### Further Optimization Tips:
1. Reduce parallax layers if performance is slow
2. Disable animations on low-end devices
3. Use `loading="lazy"` on images
4. Minimize the number of dropdown/mega menu items

---

## Quick Reference

### Most Common Customizations:

| What to Change | Location | Line |
|----------------|----------|------|
| Primary color | `/app/frontend/src/App.css` | Line 13 |
| Nav height | `/app/frontend/src/App.css` | Line 25-26 |
| Scroll threshold | `/app/frontend/src/App.js` | Line 48 |
| Section colors | `/app/frontend/src/App.css` | Line 37-41 |
| Font family | `/app/frontend/src/App.css` | Line 79 |
| Animation speed | `/app/frontend/src/App.css` | Line 30 |

---

## Troubleshooting

### Theme not persisting?
- Check browser localStorage is enabled
- Clear cache and reload

### Parallax not smooth?
- Check `will-change: transform` is applied
- Reduce number of parallax layers
- Test on different browsers

### Mobile menu not closing?
- Verify Escape key handler is working
- Check focus trap implementation
- Test on actual mobile device

### Section highlighting incorrect?
- Adjust `rootMargin` in IntersectionObserver options
- Check section IDs match navigation items
- Verify sections have adequate height

---

## Support & Resources

- **React Documentation:** https://react.dev
- **IntersectionObserver API:** https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API
- **CSS Custom Properties:** https://developer.mozilla.org/en-US/docs/Web/CSS/--*
- **ARIA Best Practices:** https://www.w3.org/WAI/ARIA/apg/

---

## License

This navigation component is part of the ScrollSpy Navigation project. Feel free to customize and use as needed.
