import { useEffect, useState, useRef } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Menu, X, ChevronDown, Sun, Moon, Settings, Layout } from "lucide-react";

const ScrollSpyNav = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [navStyle, setNavStyle] = useState('default');
  const [openDropdown, setOpenDropdown] = useState(null);
  const lastScrollY = useRef(0);
  const mobileMenuRef = useRef(null);
  const hamburgerRef = useRef(null);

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
    { 
      id: "services", 
      label: "Services",
      megaMenu: [
        {
          category: "Development",
          items: [
            { id: "web-dev", label: "Web Development" },
            { id: "mobile-dev", label: "Mobile Apps" },
            { id: "api-dev", label: "API Design" }
          ]
        },
        {
          category: "Design",
          items: [
            { id: "ui-design", label: "UI Design" },
            { id: "ux-research", label: "UX Research" },
            { id: "branding", label: "Branding" }
          ]
        },
        {
          category: "Marketing",
          items: [
            { id: "seo", label: "SEO" },
            { id: "content", label: "Content Strategy" },
            { id: "social", label: "Social Media" }
          ]
        }
      ]
    },
    { id: "portfolio", label: "Portfolio" },
    { id: "contact", label: "Contact" }
  ];

  const navStyles = [
    { id: 'default', label: 'Default', icon: '📱' },
    { id: 'minimal', label: 'Minimal', icon: '✨' },
    { id: 'bold', label: 'Bold', icon: '💪' },
    { id: 'glass', label: 'Glass', icon: '🔮' }
  ];

  // Theme toggle
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Handle scroll effects
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
      
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // IntersectionObserver for active section highlighting
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -70% 0px",
      threshold: 0
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  // Parallax effect
  useEffect(() => {
    const handleParallax = () => {
      const scrolled = window.scrollY;
      const parallaxElements = document.querySelectorAll('.parallax-bg');
      
      parallaxElements.forEach((el, index) => {
        const speed = 0.3 + (index * 0.1);
        el.style.transform = `translateY(${scrolled * speed}px)`;
      });
    };

    window.addEventListener('scroll', handleParallax, { passive: true });
    return () => window.removeEventListener('scroll', handleParallax);
  }, []);

  // Fade-in on scroll
  useEffect(() => {
    const fadeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach((el) => fadeObserver.observe(el));

    return () => fadeObserver.disconnect();
  }, []);

  // Handle mobile menu accessibility - focus trap
  useEffect(() => {
    if (isMobileMenuOpen) {
      const focusableElements = mobileMenuRef.current?.querySelectorAll(
        'a[href], button:not([disabled])'
      );
      
      if (focusableElements && focusableElements.length > 0) {
        focusableElements[0].focus();

        const handleTabKey = (e) => {
          const firstElement = focusableElements[0];
          const lastElement = focusableElements[focusableElements.length - 1];

          if (e.key === 'Tab') {
            if (e.shiftKey && document.activeElement === firstElement) {
              e.preventDefault();
              lastElement.focus();
            } else if (!e.shiftKey && document.activeElement === lastElement) {
              e.preventDefault();
              firstElement.focus();
            }
          }

          if (e.key === 'Escape') {
            setIsMobileMenuOpen(false);
            hamburgerRef.current?.focus();
          }
        };

        document.addEventListener('keydown', handleTabKey);
        return () => document.removeEventListener('keydown', handleTabKey);
      }
    }
  }, [isMobileMenuOpen]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest('.dropdown-container')) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth"
      });
    }
    setIsMobileMenuOpen(false);
    setOpenDropdown(null);
  };

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const handleDropdownToggle = (sectionId, e) => {
    e.stopPropagation();
    setOpenDropdown(openDropdown === sectionId ? null : sectionId);
  };

  return (
    <div className="scrollspy-container">
      {/* Skip to content link for accessibility */}
      <a href="#main-content" className="skip-to-content" data-testid="skip-to-content">
        Skip to main content
      </a>
      
      {/* Fixed Navigation */}
      <nav 
        className={`nav-container nav-style-${navStyle} ${isScrolled ? 'nav-scrolled' : ''}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="nav-content">
          {/* Logo/Brand */}
          <button 
            className="nav-brand" 
            onClick={() => scrollToSection('home')} 
            data-testid="nav-brand"
            aria-label="Go to home section"
          >
            <svg 
              className="logo-icon" 
              viewBox="0 0 40 40" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="2"/>
              <path d="M12 20L18 26L28 14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="brand-text">ScrollSpy</span>
          </button>

          {/* Desktop Navigation Links */}
          <ul className="nav-links" data-testid="nav-links">
            {sections.map((section) => (
              <li key={section.id} className="dropdown-container">
                {section.dropdown || section.megaMenu ? (
                  <div className="nav-dropdown-wrapper">
                    <button
                      onClick={(e) => handleDropdownToggle(section.id, e)}
                      className={`nav-link nav-link-dropdown ${activeSection === section.id ? 'nav-link-active' : ''} ${openDropdown === section.id ? 'dropdown-open' : ''}`}
                      data-testid={`nav-link-${section.id}`}
                      aria-expanded={openDropdown === section.id}
                      aria-haspopup="true"
                    >
                      {section.label}
                      <ChevronDown size={16} className="dropdown-icon" />
                      <span className="nav-link-underline" aria-hidden="true"></span>
                    </button>
                    
                    {section.dropdown && (
                      <div className={`dropdown-menu ${openDropdown === section.id ? 'dropdown-menu-open' : ''}`}>
                        {section.dropdown.map((item) => (
                          <button
                            key={item.id}
                            onClick={() => scrollToSection(section.id)}
                            className="dropdown-item"
                            data-testid={`dropdown-item-${item.id}`}
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    )}

                    {section.megaMenu && (
                      <div className={`mega-menu ${openDropdown === section.id ? 'mega-menu-open' : ''}`}>
                        {section.megaMenu.map((category) => (
                          <div key={category.category} className="mega-menu-column">
                            <h4 className="mega-menu-title">{category.category}</h4>
                            <ul className="mega-menu-list">
                              {category.items.map((item) => (
                                <li key={item.id}>
                                  <button
                                    onClick={() => scrollToSection(section.id)}
                                    className="mega-menu-item"
                                    data-testid={`mega-item-${item.id}`}
                                  >
                                    {item.label}
                                  </button>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <button
                    onClick={() => scrollToSection(section.id)}
                    className={`nav-link ${activeSection === section.id ? 'nav-link-active' : ''}`}
                    data-testid={`nav-link-${section.id}`}
                    aria-current={activeSection === section.id ? 'page' : undefined}
                  >
                    {section.label}
                    <span className="nav-link-underline" aria-hidden="true"></span>
                  </button>
                )}
              </li>
            ))}
          </ul>

          {/* Theme Toggle & Style Switcher */}
          <div className="nav-actions">
            <button
              onClick={toggleTheme}
              className="theme-toggle"
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              data-testid="theme-toggle"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            
            <div className="style-switcher dropdown-container">
              <button
                onClick={(e) => handleDropdownToggle('style-switcher', e)}
                className="style-toggle"
                aria-label="Change navigation style"
                data-testid="style-toggle"
              >
                <Layout size={20} />
              </button>
              
              <div className={`dropdown-menu style-dropdown ${openDropdown === 'style-switcher' ? 'dropdown-menu-open' : ''}`}>
                {navStyles.map((style) => (
                  <button
                    key={style.id}
                    onClick={() => {
                      setNavStyle(style.id);
                      setOpenDropdown(null);
                    }}
                    className={`dropdown-item ${navStyle === style.id ? 'active' : ''}`}
                    data-testid={`style-${style.id}`}
                  >
                    <span className="style-icon">{style.icon}</span>
                    {style.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile Hamburger */}
          <button
            ref={hamburgerRef}
            className="hamburger"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle navigation menu"
            data-testid="hamburger-button"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div 
          ref={mobileMenuRef}
          id="mobile-menu"
          className={`mobile-menu ${isMobileMenuOpen ? 'mobile-menu-open' : ''}`}
          aria-hidden={!isMobileMenuOpen}
          data-testid="mobile-menu"
        >
          <ul className="mobile-links">
            {sections.map((section) => (
              <li key={section.id}>
                <button
                  onClick={() => scrollToSection(section.id)}
                  className={`mobile-link ${activeSection === section.id ? 'mobile-link-active' : ''}`}
                  data-testid={`mobile-link-${section.id}`}
                >
                  {section.label}
                </button>
              </li>
            ))}
            <li className="mobile-divider"></li>
            <li>
              <button onClick={toggleTheme} className="mobile-link mobile-theme-toggle">
                {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
                {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
              </button>
            </li>
          </ul>
        </div>
      </nav>

      {/* Page Sections */}
      <main id="main-content">
        <section id="home" className="section section-home" data-testid="section-home">
          <div className="parallax-bg parallax-layer-1"></div>
          <div className="parallax-bg parallax-layer-2"></div>
          <div className="section-content">
          <h1 className="section-title fade-in">Welcome to ScrollSpy Navigation</h1>
          <p className="section-description fade-in">
            A modern, responsive navigation bar with advanced features including theme switching, dropdown menus, mega menu, and beautiful parallax scroll effects.
          </p>
          <div className="features-grid">
            <div className="feature-card fade-in" style={{animationDelay: '0.1s'}}>
              <div className="feature-icon">📍</div>
              <h3>Scroll Detection</h3>
              <p>Nav changes style as you scroll down the page</p>
            </div>
            <div className="feature-card fade-in" style={{animationDelay: '0.2s'}}>
              <div className="feature-icon">✨</div>
              <h3>Smooth Animations</h3>
              <p>Beautiful hover effects and transitions</p>
            </div>
            <div className="feature-card fade-in" style={{animationDelay: '0.3s'}}>
              <div className="feature-icon">📱</div>
              <h3>Mobile Friendly</h3>
              <p>Responsive design with accessible hamburger menu</p>
            </div>
            <div className="feature-card fade-in" style={{animationDelay: '0.4s'}}>
              <div className="feature-icon">🌓</div>
              <h3>Theme Toggle</h3>
              <p>Switch between light and dark themes instantly</p>
            </div>
            <div className="feature-card fade-in" style={{animationDelay: '0.5s'}}>
              <div className="feature-icon">📋</div>
              <h3>Dropdown Menus</h3>
              <p>Nested navigation with dropdown support</p>
            </div>
            <div className="feature-card fade-in" style={{animationDelay: '0.6s'}}>
              <div className="feature-icon">🎨</div>
              <h3>Style Variants</h3>
              <p>Multiple navigation styles to choose from</p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section section-about" data-testid="section-about">
        <div className="parallax-bg parallax-layer-3"></div>
        <div className="section-content">
          <h2 className="section-title fade-in">About This Navigation</h2>
          <p className="section-description fade-in">
            This navigation bar uses cutting-edge web technologies including IntersectionObserver API, CSS custom properties, parallax scrolling, and advanced accessibility features.
          </p>
          <div className="info-box fade-in">
            <h3>Key Features:</h3>
            <ul className="feature-list">
              <li>Fixed position navigation that stays visible</li>
              <li>Dynamic styling based on scroll position</li>
              <li>Auto-highlighting of current section</li>
              <li>Dark and light theme modes</li>
              <li>Multiple navigation style variants</li>
              <li>Dropdown and mega menu support</li>
              <li>Parallax background effects</li>
              <li>Fade-in animations on scroll</li>
              <li>Keyboard navigation support</li>
              <li>ARIA attributes for accessibility</li>
              <li>Smooth scroll behavior</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="services" className="section section-services" data-testid="section-services">
        <div className="parallax-bg parallax-layer-4"></div>
        <div className="section-content">
          <h2 className="section-title fade-in">Technical Implementation</h2>
          <div className="tech-grid">
            <div className="tech-card fade-in" style={{animationDelay: '0.1s'}}>
              <h3>IntersectionObserver</h3>
              <p>Efficiently detects when sections enter the viewport to update the active navigation link automatically.</p>
            </div>
            <div className="tech-card fade-in" style={{animationDelay: '0.2s'}}>
              <h3>CSS Variables</h3>
              <p>Easily customizable theme with CSS custom properties for colors, spacing, and transitions.</p>
            </div>
            <div className="tech-card fade-in" style={{animationDelay: '0.3s'}}>
              <h3>Theme System</h3>
              <p>Data attributes and localStorage for persistent theme preferences across sessions.</p>
            </div>
            <div className="tech-card fade-in" style={{animationDelay: '0.4s'}}>
              <h3>Parallax Effect</h3>
              <p>Multi-layer parallax scrolling creates depth and visual interest in the design.</p>
            </div>
            <div className="tech-card fade-in" style={{animationDelay: '0.5s'}}>
              <h3>Mega Menu</h3>
              <p>Advanced dropdown with categorized content for complex navigation structures.</p>
            </div>
            <div className="tech-card fade-in" style={{animationDelay: '0.6s'}}>
              <h3>Focus Management</h3>
              <p>Proper focus trapping in mobile menu and keyboard navigation throughout the interface.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="portfolio" className="section section-portfolio" data-testid="section-portfolio">
        <div className="parallax-bg parallax-layer-5"></div>
        <div className="section-content">
          <h2 className="section-title fade-in">Navigation Styles</h2>
          <p className="section-description fade-in">
            Try different navigation styles using the style switcher in the navigation bar. Each style offers a unique look and feel.
          </p>
          <div className="customization-grid">
            <div className="custom-item fade-in" style={{animationDelay: '0.1s'}}>
              <strong>Default Style</strong> Classic navigation with balanced spacing and modern aesthetics
            </div>
            <div className="custom-item fade-in" style={{animationDelay: '0.2s'}}>
              <strong>Minimal Style</strong> Clean and simple with reduced visual elements
            </div>
            <div className="custom-item fade-in" style={{animationDelay: '0.3s'}}>
              <strong>Bold Style</strong> Strong typography and prominent visual hierarchy
            </div>
            <div className="custom-item fade-in" style={{animationDelay: '0.4s'}}>
              <strong>Glass Style</strong> Modern glassmorphism with frosted glass effect
            </div>
          </div>
          
          <div className="info-box fade-in" style={{marginTop: '3rem'}}>
            <h3>Customization Options:</h3>
            <div className="customization-details">
              <p><strong>Colors:</strong> Primary, secondary, background, text colors for both light and dark themes</p>
              <p><strong>Heights:</strong> Nav bar height (normal and scrolled state)</p>
              <p><strong>Transitions:</strong> Animation duration and easing functions</p>
              <p><strong>Shadows:</strong> Shadow intensity, blur, and spread</p>
              <p><strong>Spacing:</strong> Padding, margins, and gaps</p>
              <p><strong>Thresholds:</strong> Scroll trigger points and observer margins</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section section-contact" data-testid="section-contact">
        <div className="parallax-bg parallax-layer-6"></div>
        <div className="section-content">
          <h2 className="section-title fade-in">Browser Compatibility</h2>
          <p className="section-description fade-in">
            This navigation works in all modern browsers with graceful degradation for older browsers.
          </p>
          <div className="browser-support">
            <div className="browser-item fade-in" style={{animationDelay: '0.1s'}}>
              <div className="browser-icon">🌐</div>
              <p><strong>Chrome/Edge:</strong> Full support</p>
            </div>
            <div className="browser-item fade-in" style={{animationDelay: '0.2s'}}>
              <div className="browser-icon">🦊</div>
              <p><strong>Firefox:</strong> Full support</p>
            </div>
            <div className="browser-item fade-in" style={{animationDelay: '0.3s'}}>
              <div className="browser-icon">🧭</div>
              <p><strong>Safari:</strong> Full support</p>
            </div>
            <div className="browser-item fade-in" style={{animationDelay: '0.4s'}}>
              <div className="browser-icon">📱</div>
              <p><strong>Mobile:</strong> Optimized</p>
            </div>
          </div>
          <div className="footer-note fade-in">
            <p><strong>Features Included:</strong> Theme persistence with localStorage, parallax scrolling with transform optimization, IntersectionObserver for performance, CSS Grid for responsive layouts, and ARIA attributes for screen readers.</p>
          </div>
        </div>
      </section>
      </main>
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ScrollSpyNav />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
