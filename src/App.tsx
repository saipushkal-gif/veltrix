
import {
  ArrowUpRight,
  Menu,
  X,
  Layers,
  Code2,
  Sparkles,
  Globe2,
  Zap,
  Monitor,
  Smartphone,
  ExternalLink,
  Check,
} from 'lucide-react'
import { useState } from 'react'
import './App.css'

const services = [
  {
    icon: Monitor,
    number: '01',
    title: 'Website Development',
    description:
      'Modern, responsive websites designed to make your business stand out.',
  },
  {
    icon: Smartphone,
    number: '02',
    title: 'Digital Experiences',
    description:
      'Seamless experiences that turn visitors into interested customers.',
  },
  {
    icon: Sparkles,
    number: '03',
    title: 'AI Integration',
    description:
      'Smarter digital solutions with practical AI-powered features.',
  },
]

const packages = [
  {
    name: 'Starter',
    price: '₹2,999',
    label: 'A strong first impression',
    visual: 'starter',
    features: [
      'One-page website',
      'Up to 4 content sections',
      'Mobile-friendly layout',
      'Contact details or enquiry link',
      'Basic on-page SEO setup',
    ],
  },
  {
    name: 'Business',
    price: '₹4,999',
    label: 'For growing businesses',
    visual: 'business',
    recommended: true,
    features: [
      'Up to 5 website pages',
      'Custom modern design',
      'Mobile-friendly layout',
      'Contact or enquiry form',
      'Map or location section',
      'Basic on-page SEO setup',
    ],
  },
  {
    name: 'Premium',
    price: '₹7,999',
    label: 'A richer digital experience',
    visual: 'premium',
    features: [
      'Up to 8 website pages',
      'Premium custom design',
      'Mobile-friendly layout',
      'Gallery or menu showcase',
      'Enhanced visual animations',
      'More detailed SEO setup',
    ],
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  // Pre-filled email enquiry for all three packages
  const getEnquiryLink = (packageName: string) => {
    const subject = `VELTRIX ${packageName} package enquiry`

    const body = `Hello VELTRIX Team,

I'm interested in your ${packageName} package.

My name:
My business name:
My business type:
My website requirements:

Please contact me to discuss the next steps.

Thank you!`

    return `mailto:s.saipushkal@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <main>
      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          VELTRIX<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#pricing" onClick={closeMenu}>Pricing</a>
          <a href="#work" onClick={closeMenu}>Our Work</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#contact" className="nav-cta" onClick={closeMenu}>
            Let's Talk <ArrowUpRight size={16} />
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero-section" id="home">
        <div className="hero-glow"></div>

        <div className="hero-content">
          <div className="eyebrow">
            <span className="status-dot"></span>
            INDEPENDENT DIGITAL STUDIO
          </div>

          <h1>
            We build digital
            <br />
            <span>experiences</span>
            <br />
            that move you forward.
          </h1>

          <p className="hero-description">
            We help ambitious businesses grow with beautiful websites,
            thoughtful design and intelligent technology.
          </p>

          <div className="hero-actions">
            <a href="#work" className="primary-button">
              Explore our work <ArrowUpRight size={18} />
            </a>
            <a href="#services" className="secondary-button">
              Discover what we do
            </a>
          </div>

          <div className="hero-bottom">
            <div className="hero-stat">
              <strong>01</strong>
              <span>CREATIVE THINKING</span>
            </div>
            <div className="hero-stat">
              <strong>∞</strong>
              <span>ROOM TO INNOVATE</span>
            </div>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>
          <div className="orbit orbit-three"></div>

          <div className="visual-core">
            <Layers size={54} strokeWidth={1.1} />
          </div>

          <div className="floating-card card-top">
            <Zap size={17} />
            <span>BUILT FOR GROWTH</span>
          </div>

          <div className="floating-card card-bottom">
            <Globe2 size={17} />
            <span>DESIGNED TO CONNECT</span>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services-section section" id="services">
        <div className="section-heading">
          <div>
            <span className="section-label">WHAT WE DO</span>
            <h2>Ideas into <span>impact.</span></h2>
          </div>

          <p>
            Digital solutions built around your goals, your customers
            and your next big move.
          </p>
        </div>

        <div className="service-grid">
          {services.map((service) => {
            const Icon = service.icon

            return (
              <article className="service-card" key={service.number}>
                <div className="service-top">
                  <Icon size={25} strokeWidth={1.5} />
                  <span>{service.number}</span>
                </div>

                <h3>{service.title}</h3>
                <p>{service.description}</p>

                <ArrowUpRight className="service-arrow" size={21} />
              </article>
            )
          })}
        </div>
      </section>

      {/* PRICING */}
      <section className="pricing-section section" id="pricing">
        <div className="section-heading">
          <div>
            <span className="section-label">CLEAR, SIMPLE PACKAGES</span>
            <h2>Choose your <span>starting point.</span></h2>
          </div>

          <p>
            Practical website packages for businesses at different stages.
            Every project is discussed and scoped before work begins.
          </p>
        </div>

        <div className="pricing-grid">
          {packages.map((plan) => (
            <article
              className={`pricing-card ${plan.recommended ? 'pricing-card-featured' : ''}`}
              key={plan.name}
            >
              {plan.recommended && (
                <span className="pricing-recommended">RECOMMENDED</span>
              )}

              <div className={`package-visual package-visual-${plan.visual}`} aria-hidden="true">
                <div className="mock-browser">
                  <div className="mock-browser-dots">
                    <i></i><i></i><i></i>
                  </div>
                  <span>WEBSITE PREVIEW</span>
                </div>

                {plan.visual === 'starter' && (
                  <div className="mock-site mock-site-starter">
                    <div className="mock-starter-nav">
                      <b>YOUR BRAND</b>
                      <span></span><span></span><span></span>
                    </div>
                    <div className="mock-starter-hero">
                      <i>WELCOME</i>
                      <b>Make a great<br />first impression.</b>
                      <span></span>
                      <em>EXPLORE</em>
                    </div>
                    <div className="mock-starter-footer">
                      <span></span><span></span><span></span>
                    </div>
                  </div>
                )}

                {plan.visual === 'business' && (
                  <div className="mock-site mock-site-business">
                    <div className="mock-business-nav">
                      <b>BUSINESS</b>
                      <span>HOME</span><span>ABOUT</span><span>CONTACT</span>
                    </div>
                    <div className="mock-business-hero">
                      <div>
                        <i>BUILT AROUND YOU</i>
                        <b>Grow your<br />business online.</b>
                        <span></span>
                      </div>
                      <div className="mock-business-image">
                        <i></i><i></i><i></i>
                      </div>
                    </div>
                    <div className="mock-business-cards">
                      <i></i><i></i><i></i>
                    </div>
                  </div>
                )}

                {plan.visual === 'premium' && (
                  <div className="mock-site mock-site-premium">
                    <div className="mock-premium-nav">
                      <b>STUDIO / BRAND</b>
                      <span>MENU</span>
                    </div>
                    <div className="mock-premium-hero">
                      <i>CURATED EXPERIENCES</i>
                      <b>Designed to<br />stand apart.</b>
                    </div>
                    <div className="mock-premium-gallery">
                      <i></i><i></i><i></i>
                    </div>
                  </div>
                )}
              </div>

              <div className="pricing-card-content">
                <span className="package-label">{plan.label}</span>
                <h3>{plan.name}</h3>
                <div className="package-price">
                  <strong>{plan.price}</strong>
                  <span>starting price</span>
                </div>

                <div className="package-divider"></div>

                <ul className="package-features">
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <Check size={16} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  className="package-button"
                  href={getEnquiryLink(plan.name)}
                >
                  Enquire about {plan.name}
                  <ArrowUpRight size={17} />
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="pricing-disclaimer">
          Prices are starting estimates and may change with the agreed project
          scope. Domain registration, paid hosting or third-party services,
          online store/payment integrations and ongoing maintenance are not
          included unless separately agreed.
        </p>
      </section>

      {/* PORTFOLIO */}
      <section className="work-section section" id="work">
        <div className="section-heading">
          <div>
            <span className="section-label">OUR PORTFOLIO</span>
            <h2>Ideas made <span>digital.</span></h2>
          </div>

          <p>
            A collection of digital concepts and experiences
            built with creativity and technology.
          </p>
        </div>

        <div className="project-grid">
          {/* PROJECT 01 */}
          <article className="project-card">
            <div className="project-preview">
              <div className="project-browser">
                <div className="browser-dots">
                  <i></i><i></i><i></i>
                </div>
                <span>DECCAN BITES — LIVE DEMO</span>
              </div>

              <div className="restaurant-preview">
                <span className="restaurant-tag">
                  A TASTE OF THE DECCAN
                </span>

                <h3>
                  Flavours that
                  <br />
                  feel like home.
                </h3>

                <p>FOOD • FAMILY • TRADITION</p>

                <a
                  href="https://deccan-bites.s-saipushkal.workers.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="restaurant-button"
                >
                  EXPLORE WEBSITE <ExternalLink size={14} />
                </a>
              </div>
            </div>

            <div className="project-info">
              <div className="project-details">
                <span className="section-label">
                  01 / RESTAURANT WEBSITE
                </span>

                <h3>Deccan Bites</h3>

                <p>
                  A fictional restaurant website concept inspired by
                  Hyderabad's rich food culture. A modern digital
                  experience celebrating traditional flavours.
                </p>

                <div className="project-tech">
                  <span>React</span>
                  <span>TypeScript</span>
                  <span>Responsive Design</span>
                  <span>CSS</span>
                </div>

                <a
                  href="https://deccan-bites.s-saipushkal.workers.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  View live website
                  <ArrowUpRight size={18} />
                </a>
              </div>

              <span className="project-category">
                DEMO CONCEPT
              </span>
            </div>
          </article>

          {/* PROJECT 02 */}
          <article className="project-card">
            <div className="project-preview cafe-project-preview">
              <div className="project-browser">
                <div className="browser-dots">
                  <i></i><i></i><i></i>
                </div>
                <span>VELTRIX — UPCOMING CONCEPT</span>
              </div>

              <div className="cafe-preview">
                <span>THE ART OF SLOW LIVING</span>

                <h3>
                  Coffee.
                  <br />
                  Conversations.
                  <br />
                  Connection.
                </h3>

                <p>A NEW DIGITAL EXPERIENCE IS BREWING.</p>

                <div className="cafe-decoration">
                  <Sparkles size={25} />
                </div>
              </div>
            </div>

            <div className="project-info">
              <div className="project-details">
                <span className="section-label">
                  02 / UPCOMING PROJECT
                </span>

                <h3>Premium Café</h3>

                <p>
                  An upcoming fictional café website concept,
                  planned around elegant design, beautiful
                  presentation and a welcoming digital experience.
                </p>

                <div className="project-tech">
                  <span>Web Design</span>
                  <span>Brand Experience</span>
                  <span>Responsive Design</span>
                </div>
              </div>

              <span className="project-category">
                COMING SOON
              </span>
            </div>
          </article>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about-section section" id="about">
        <div className="about-symbol">
          <Code2 size={38} />
        </div>

        <div>
          <span className="section-label">
            A DIFFERENT APPROACH
          </span>

          <h2>
            Small studio.
            <br />
            <span>Big ambition.</span>
          </h2>

          <p>
            VELTRIX is an independent digital studio focused on making
            technology more useful, accessible and meaningful for
            businesses. We're just getting started.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section section" id="contact">
        <span className="section-label">
          HAVE A PROJECT IN MIND?
        </span>

        <h2>
          Let's create
          <br />
          <span>something great.</span>
        </h2>

        <p>Have an idea? We'd love to hear about it.</p>

        <a href="mailto:s.saipushkal@gmail.com">
          s.saipushkal@gmail.com
        </a>

        <span className="contact-note">
          Tell us what you have in mind and we'll take it from there.
        </span>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="brand">
          VELTRIX<span>.</span>
        </a>

        <p>
          © {new Date().getFullYear()} VELTRIX. Built with ambition.
        </p>

        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </main>
  )
}

export default App
