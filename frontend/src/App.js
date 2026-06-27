import React, { useState, useEffect } from "react";
import "./App.css";

const PHONE_DISPLAY = "+91 98866 78741";
const PHONE_TEL = "tel:+919886678741";
const MAPS_URL =
  "https://www.google.com/maps/place/Sri+Maruthi+Core+Fitness+Gym/@12.9227238,77.6338878,17z";
const ADDRESS =
  "# 178/10, 3rd B Cross, 1st Floor, Venkatapura Main Road, 1st Block, Koramangala, Bengaluru, Karnataka 560034";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Timings", href: "#timings" },
  { label: "Reviews", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const VALUES = [
  {
    icon: "fa-solid fa-dumbbell",
    title: "Expert Trainers",
    text: "Certified coaches who guide your form, plan your sessions and keep you accountable every single day.",
  },
  {
    icon: "fa-solid fa-gears",
    title: "Modern Equipment",
    text: "Well-maintained machines and free weights for strength, cardio and functional training.",
  },
  {
    icon: "fa-solid fa-clock",
    title: "Flexible Timings",
    text: "Early-morning and evening batches built around busy Koramangala work schedules.",
  },
  {
    icon: "fa-solid fa-seedling",
    title: "Beginner-Friendly",
    text: "Never trained before? We start you slow, safe and confident from day one.",
  },
];

const PROGRAMS = [
  {
    icon: "fa-solid fa-weight-hanging",
    title: "Strength Training",
    text: "Build raw power and lean muscle with structured progressive overload routines.",
  },
  {
    icon: "fa-solid fa-heart-pulse",
    title: "Cardio & Conditioning",
    text: "Boost stamina, burn fat and improve heart health with high-energy sessions.",
  },
  {
    icon: "fa-solid fa-user-check",
    title: "Personal Training",
    text: "One-on-one coaching tailored to your goals, pace and body type.",
  },
  {
    icon: "fa-solid fa-fire-flame-curved",
    title: "Weight Loss Programs",
    text: "Goal-driven plans combining training and guidance to shed kilos sustainably.",
  },
  {
    icon: "fa-solid fa-person-running",
    title: "Muscle Building / Bulking",
    text: "Hypertrophy-focused programs to add size, strength and definition.",
  },
  {
    icon: "fa-solid fa-bullseye",
    title: "Core Fitness",
    text: "Our signature program — sculpt a rock-solid core, stability and total-body balance.",
  },
];

const PLANS = [
  {
    name: "Monthly",
    price: "1,500",
    period: "/ month",
    perks: ["Full gym access", "Group batch training", "Fitness assessment"],
    featured: false,
  },
  {
    name: "Quarterly",
    price: "3,500",
    period: "/ 3 months",
    perks: ["Everything in Monthly", "Save vs monthly", "Personalised plan"],
    featured: true,
  },
  {
    name: "Annual",
    price: "10,000",
    period: "/ year",
    perks: ["Everything in Quarterly", "Best value", "Priority trainer access"],
    featured: false,
  },
];

const TESTIMONIALS = [
  {
    name: "Rahul K.",
    text: "Lost 12 kg in 5 months at Sri Maruthi Core Fitness. The trainers actually correct your form and push you. Best decision I made in Koramangala.",
  },
  {
    name: "Priya M.",
    text: "The 5 AM morning batch is perfect before work. Friendly staff, clean equipment and a genuinely motivating crowd. I look forward to every session.",
  },
  {
    name: "Karthik S.",
    text: "Started as a complete beginner and now I'm comfortable with heavy lifts. The personal training and the core program transformed my strength.",
  },
];

function Stars() {
  return (
    <span className="stars" aria-label="4.4 out of 5 stars">
      <i className="fa-solid fa-star" />
      <i className="fa-solid fa-star" />
      <i className="fa-solid fa-star" />
      <i className="fa-solid fa-star" />
      <i className="fa-solid fa-star-half-stroke" />
    </span>
  );
}

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="app" data-testid="app-root">
      {/* NAVBAR */}
      <header
        className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}
        data-testid="navbar"
      >
        <div className="nav-inner">
          <a href="#hero" className="brand" data-testid="brand-logo" onClick={closeMenu}>
            <span className="brand-mark">
              <i className="fa-solid fa-dumbbell" />
            </span>
            <span className="brand-text">
              Sri Maruthi <strong>Core Fitness</strong>
            </span>
          </a>

          <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={closeMenu}
                data-testid={`nav-${l.label.toLowerCase()}`}
              >
                {l.label}
              </a>
            ))}
            <a
              href={PHONE_TEL}
              className="btn btn-primary nav-call-mobile"
              data-testid="nav-call-mobile"
              onClick={closeMenu}
            >
              <i className="fa-solid fa-phone" /> Call Now
            </a>
          </nav>

          <a href={PHONE_TEL} className="btn btn-primary nav-call" data-testid="nav-call-btn">
            <i className="fa-solid fa-phone" /> Call Now
          </a>

          <button
            className="menu-toggle"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((o) => !o)}
            data-testid="menu-toggle"
          >
            <i className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"}`} />
          </button>
        </div>
      </header>

      {/* HERO */}
      <section id="hero" className="hero" data-testid="hero-section">
        <div className="hero-grid-overlay" />
        <div className="hero-glow" />
        <div className="hero-content">
          <span className="hero-badge" data-testid="hero-badge">
            <Stars /> 4.4 · 490+ Google Reviews
          </span>
          <h1 className="hero-title" data-testid="hero-title">
            Get Stronger.
            <br />
            <span className="accent">Every Day.</span>
          </h1>
          <p className="hero-sub" data-testid="hero-sub">
            Koramangala's trusted neighbourhood gym with 490+ happy members.
            Strength, cardio and personal coaching — right in the heart of 1st Block.
          </p>
          <div className="hero-cta">
            <a href={PHONE_TEL} className="btn btn-primary btn-lg" data-testid="hero-call-btn">
              <i className="fa-solid fa-phone" /> Call Now
            </a>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-lg"
              data-testid="hero-directions-btn"
            >
              <i className="fa-solid fa-location-dot" /> Get Directions
            </a>
          </div>
          <div className="hero-stats" data-testid="hero-stats">
            <div className="stat">
              <span className="stat-num">490+</span>
              <span className="stat-label">Happy Members</span>
            </div>
            <div className="stat-div" />
            <div className="stat">
              <span className="stat-num">4.4★</span>
              <span className="stat-label">Google Rating</span>
            </div>
            <div className="stat-div" />
            <div className="stat">
              <span className="stat-num">6 AM–10 PM</span>
              <span className="stat-label">Flexible Batches</span>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section" data-testid="about-section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Why Choose Us</span>
            <h2 className="section-title">
              Why Sri Maruthi <span className="accent">Core Fitness?</span>
            </h2>
            <p className="section-lead">
              Located on the 1st Floor in the heart of Koramangala — convenient for the
              entire neighbourhood. Rated <strong>4.4★</strong> across{" "}
              <strong>490+ Google reviews</strong>.
            </p>
          </div>
          <div className="value-grid">
            {VALUES.map((v, i) => (
              <div className="value-card" key={i} data-testid={`value-card-${i}`}>
                <div className="value-icon">
                  <i className={v.icon} />
                </div>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROGRAMS */}
      <section id="programs" className="section section--alt" data-testid="programs-section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Training Programs</span>
            <h2 className="section-title">
              Built For <span className="accent">Your Goals</span>
            </h2>
            <p className="section-lead">
              Whatever you're chasing — strength, fat loss or that first pull-up — we have
              a program for it.
            </p>
          </div>
          <div className="program-grid">
            {PROGRAMS.map((p, i) => (
              <div className="program-card" key={i} data-testid={`program-card-${i}`}>
                <div className="program-icon">
                  <i className={p.icon} />
                </div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TIMINGS & MEMBERSHIP */}
      <section id="timings" className="section" data-testid="timings-section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Timings & Membership</span>
            <h2 className="section-title">
              Train On <span className="accent">Your Schedule</span>
            </h2>
          </div>

          <div className="timings-wrap">
            <div className="hours-card" data-testid="hours-card">
              <h3>
                <i className="fa-regular fa-clock" /> Opening Hours
              </h3>
              <ul className="hours-list">
                <li>
                  <span>Monday – Friday</span>
                  <span>5:00 AM–12:30 PM &nbsp;|&nbsp; 4:00 PM–10:00 PM</span>
                </li>
                <li>
                  <span>Saturday</span>
                  <span>5:00 AM–12:30 PM &nbsp;|&nbsp; 4:00 PM–10:00 PM</span>
                </li>
                <li>
                  <span>Sunday</span>
                  <span>5:00 AM–12:30 PM (morning only)</span>
                </li>
              </ul>
              <div className="batch-row">
                <div className="batch">
                  <i className="fa-solid fa-sun" />
                  <div>
                    <strong>Morning Batch</strong>
                    <span>5:00 AM – 12:30 PM</span>
                  </div>
                </div>
                <div className="batch">
                  <i className="fa-solid fa-moon" />
                  <div>
                    <strong>Evening Batch</strong>
                    <span>4:00 PM – 10:00 PM</span>
                  </div>
                </div>
              </div>
              <p className="access-note" data-testid="accessibility-note">
                <i className="fa-solid fa-wheelchair" /> Wheelchair-accessible car park &
                entrance
              </p>
            </div>

            <div className="plans">
              <h3 className="plans-title">Flexible Membership Plans</h3>
              <div className="plan-grid">
                {PLANS.map((plan, i) => (
                  <div
                    className={`plan-card ${plan.featured ? "plan-card--featured" : ""}`}
                    key={i}
                    data-testid={`plan-card-${i}`}
                  >
                    {plan.featured && <span className="plan-tag">Most Popular</span>}
                    <h4>{plan.name}</h4>
                    <div className="plan-price">
                      <span className="rupee">₹</span>
                      {plan.price}
                      <span className="plan-period">{plan.period}</span>
                    </div>
                    <ul>
                      {plan.perks.map((perk, j) => (
                        <li key={j}>
                          <i className="fa-solid fa-check" /> {perk}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={PHONE_TEL}
                      className={`btn ${plan.featured ? "btn-primary" : "btn-outline"} btn-block`}
                      data-testid={`plan-join-${i}`}
                    >
                      Join Now
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section
        id="testimonials"
        className="section section--alt"
        data-testid="testimonials-section"
      >
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Member Stories</span>
            <h2 className="section-title">
              Loved By <span className="accent">Koramangala</span>
            </h2>
          </div>
          <div className="testimonial-grid">
            {TESTIMONIALS.map((t, i) => (
              <div className="testimonial-card" key={i} data-testid={`testimonial-${i}`}>
                <i className="fa-solid fa-quote-left quote-icon" />
                <p>{t.text}</p>
                <div className="testimonial-foot">
                  <div className="avatar">{t.name.charAt(0)}</div>
                  <div>
                    <strong>{t.name}</strong>
                    <Stars />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION & CONTACT */}
      <section id="contact" className="section" data-testid="contact-section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Visit Us</span>
            <h2 className="section-title">
              Location & <span className="accent">Contact</span>
            </h2>
          </div>
          <div className="contact-wrap">
            <div className="contact-info">
              <div className="contact-item">
                <span className="ci-icon">
                  <i className="fa-solid fa-location-dot" />
                </span>
                <div>
                  <strong>Address</strong>
                  <p data-testid="contact-address">{ADDRESS}</p>
                </div>
              </div>
              <div className="contact-item">
                <span className="ci-icon">
                  <i className="fa-solid fa-phone" />
                </span>
                <div>
                  <strong>Phone</strong>
                  <p>
                    <a href={PHONE_TEL} data-testid="contact-phone">
                      {PHONE_DISPLAY}
                    </a>
                  </p>
                </div>
              </div>
              <div className="contact-item">
                <span className="ci-icon">
                  <i className="fa-regular fa-clock" />
                </span>
                <div>
                  <strong>Open Today</strong>
                  <p>5:00 AM–12:30 PM &nbsp;|&nbsp; 4:00 PM–10:00 PM</p>
                </div>
              </div>
              <div className="contact-cta">
                <a href={PHONE_TEL} className="btn btn-primary btn-lg" data-testid="contact-call-btn">
                  <i className="fa-solid fa-phone" /> Call to Enquire
                </a>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-lg"
                  data-testid="contact-directions-btn"
                >
                  <i className="fa-solid fa-diamond-turn-right" /> Get Directions
                </a>
              </div>
            </div>

            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="map-card"
              data-testid="map-card"
            >
              <div className="map-grid-bg" />
              <div className="map-pin">
                <i className="fa-solid fa-location-dot" />
              </div>
              <div className="map-label">
                <strong>Sri Maruthi Core Fitness Gym</strong>
                <span>1st Block, Koramangala, Bengaluru 560034</span>
                <span className="map-open">
                  <i className="fa-solid fa-up-right-from-square" /> Open in Google Maps
                </span>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer" data-testid="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <span className="brand-mark">
              <i className="fa-solid fa-dumbbell" />
            </span>
            <div>
              <strong>Sri Maruthi Core Fitness Gym</strong>
              <p className="footer-tagline">Your Fitness Journey Starts Here</p>
            </div>
          </div>
          <div className="footer-col">
            <p>{ADDRESS}</p>
            <p>
              <a href={PHONE_TEL}>
                <i className="fa-solid fa-phone" /> {PHONE_DISPLAY}
              </a>
            </p>
          </div>
          <div className="footer-col footer-hours">
            <strong>Hours</strong>
            <p>Mon–Sat: 5:00 AM–12:30 PM, 4:00 PM–10:00 PM</p>
            <p>Sun: 5:00 AM–12:30 PM</p>
          </div>
        </div>
        <div className="footer-bottom">
          © 2025 Sri Maruthi Core Fitness Gym · Koramangala, Bengaluru. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default App;
