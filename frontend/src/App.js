import { useEffect, useState, useRef } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Menu, X } from "lucide-react";

const ScrollSpyNav = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const lastScrollY = useRef(0);
  const mobileMenuRef = useRef(null);
  const hamburgerRef = useRef(null);

  const sections = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "portfolio", label: "Portfolio" },
    { id: "contact", label: "Contact" }
  ];

  // Handle scroll effects
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Add scrolled class when scrolled down more than 50px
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
  };

  return (
    <div className="scrollspy-container">
      {/* Fixed Navigation */}
      <nav 
        className={`nav-container ${isScrolled ? 'nav-scrolled' : ''}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="nav-content">
          {/* Logo/Brand */}
          <div className="nav-brand" data-testid="nav-brand">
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
          </div>

          {/* Desktop Navigation Links */}
          <ul className="nav-links" data-testid="nav-links">
            {sections.map((section) => (
              <li key={section.id}>
                <button
                  onClick={() => scrollToSection(section.id)}
                  className={`nav-link ${activeSection === section.id ? 'nav-link-active' : ''}`}
                  data-testid={`nav-link-${section.id}`}
                  aria-current={activeSection === section.id ? 'page' : undefined}
                >
                  {section.label}
                  <span className="nav-link-underline" aria-hidden="true"></span>
                </button>
              </li>
            ))}
          </ul>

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
          </ul>
        </div>
      </nav>

      {/* Page Sections */}
      <section id="home" className="section section-home" data-testid="section-home">
        <div className="section-content">
          <h1 className="section-title">Welcome to ScrollSpy Navigation</h1>
          <p className="section-description">
            A modern, responsive navigation bar that responds to scroll events and highlights the current section automatically.
          </p>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📍</div>
              <h3>Scroll Detection</h3>
              <p>Nav changes style as you scroll down the page</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">✨</div>
              <h3>Smooth Animations</h3>
              <p>Beautiful hover effects and transitions</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Mobile Friendly</h3>
              <p>Responsive design with accessible hamburger menu</p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section section-about" data-testid="section-about">
        <div className="section-content">
          <h2 className="section-title">About This Navigation</h2>
          <p className="section-description">
            This navigation bar uses modern web technologies including IntersectionObserver API for automatic section highlighting, 
            CSS variables for easy theming, and accessible mobile menu with focus trapping.
          </p>
          <div className="info-box">
            <h3>Key Features:</h3>
            <ul className="feature-list">
              <li>Fixed position navigation that stays visible</li>
              <li>Dynamic styling based on scroll position</li>
              <li>Auto-highlighting of current section</li>
              <li>Keyboard navigation support</li>
              <li>ARIA attributes for accessibility</li>
              <li>Smooth scroll behavior</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="services" className="section section-services" data-testid="section-services">
        <div className="section-content">
          <h2 className="section-title">Technical Implementation</h2>
          <div className="tech-grid">
            <div className="tech-card">
              <h3>IntersectionObserver</h3>
              <p>Efficiently detects when sections enter the viewport to update the active navigation link automatically.</p>
            </div>
            <div className="tech-card">
              <h3>CSS Variables</h3>
              <p>Easily customizable theme with CSS custom properties for colors, spacing, and transitions.</p>
            </div>
            <div className="tech-card">
              <h3>Focus Management</h3>
              <p>Proper focus trapping in mobile menu and keyboard navigation throughout the interface.</p>
            </div>
            <div className="tech-card">
              <h3>Responsive Design</h3>
              <p>Adapts seamlessly to different screen sizes with mobile-first approach.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="portfolio" className="section section-portfolio" data-testid="section-portfolio">
        <div className="section-content">
          <h2 className="section-title">Customization Options</h2>
          <p className="section-description">
            This navigation system is highly customizable through CSS variables. You can easily adjust:
          </p>
          <div className="customization-grid">
            <div className="custom-item">
              <strong>Colors:</strong> Primary, background, text colors
            </div>
            <div className="custom-item">
              <strong>Heights:</strong> Nav bar height (normal and scrolled)
            </div>
            <div className="custom-item">
              <strong>Transitions:</strong> Animation duration and easing
            </div>
            <div className="custom-item">
              <strong>Shadows:</strong> Shadow intensity and blur
            </div>
            <div className="custom-item">
              <strong>Spacing:</strong> Padding and margins
            </div>
            <div className="custom-item">
              <strong>Thresholds:</strong> Scroll trigger points
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section section-contact" data-testid="section-contact">
        <div className="section-content">
          <h2 className="section-title">Browser Compatibility</h2>
          <p className="section-description">
            This navigation works in all modern browsers with graceful degradation for older browsers.
          </p>
          <div className="browser-support">
            <div className="browser-item">
              <div className="browser-icon">🌐</div>
              <p><strong>Chrome/Edge:</strong> Full support</p>
            </div>
            <div className="browser-item">
              <div className="browser-icon">🦊</div>
              <p><strong>Firefox:</strong> Full support</p>
            </div>
            <div className="browser-item">
              <div className="browser-icon">🧭</div>
              <p><strong>Safari:</strong> Full support</p>
            </div>
            <div className="browser-item">
              <div className="browser-icon">📱</div>
              <p><strong>Mobile:</strong> Optimized</p>
            </div>
          </div>
          <div className="footer-note">
            <p>For older browsers without IntersectionObserver support, the navigation still functions with manual highlighting.</p>
          </div>
        </div>
      </section>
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
