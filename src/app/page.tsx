'use client';

import Image from 'next/image';
import { FormEvent, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Container,
  Globe2,
  Mail,
  MapPin,
  Menu,
  PackageCheck,
  Phone,
  ShieldCheck,
  Truck,
  X,
  Zap,
} from 'lucide-react';

const services = [
  {
    icon: Container,
    title: 'Rail Freight Transportation',
    text: 'Move cargo efficiently by rail with dependable coordination from origin to destination.',
  },
  {
    icon: Globe2,
    title: 'Rail Export Logistics',
    text: 'Coordinate export movements and connect your cargo to regional and international markets.',
  },
  {
    icon: Truck,
    title: 'Freight Coordination',
    text: 'Keep the moving parts of your shipment aligned for a smoother, more predictable journey.',
  },
  {
    icon: PackageCheck,
    title: 'Supply Chain Solutions',
    text: 'Practical logistics support designed to reduce delays, optimize costs and improve productivity.',
  },
];

const industries = [
  'Manufacturers',
  'Exporters',
  'Distributors',
  'Wholesalers',
  'Retailers',
  'Trading Businesses',
];

const steps = [
  [
    '01',
    'Request a quote',
    'Tell us what you are moving, where it is going and when it needs to move.',
  ],
  [
    '02',
    'Plan & coordinate',
    'We align the shipment requirements and transport plan around your cargo.',
  ],
  [
    '03',
    'Move your cargo',
    'Your shipment moves through a coordinated rail freight process.',
  ],
  [
    '04',
    'Deliver with confidence',
    'We keep the focus on secure movement, reliability and timely delivery.',
  ],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        body: JSON.stringify(Object.fromEntries(formData.entries())),
        headers: { 'Content-Type': 'application/json' },
      });
      if (!response.ok) throw new Error('Request failed');
      form.reset();
      setSubmitted(true);
    } catch {
      setSubmitted(false);
      alert(
        'We could not submit the request. Please call +234 (0) 803 862 5595 or email tolarizona@gmail.com.',
      );
    }
  };

  return (
    <main>
      <header className="site-header">
        <div className="container nav-wrap">
          <button
            className="brand"
            onClick={() => scrollTo('top')}
            aria-label="Arizona Logistics home"
          >
            <Image
              src="/images/logo.png"
              alt="Arizona Logistics"
              width={210}
              height={73}
              priority
            />
          </button>

          <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
            {['About', 'Services', 'Industries', 'How it works'].map((item) => (
              <button
                key={item}
                onClick={() =>
                  scrollTo(item.toLowerCase().replaceAll(' ', '-'))
                }
              >
                {item}
              </button>
            ))}
            <button className="nav-cta" onClick={() => scrollTo('quote')}>
              Get a Quote <ArrowRight size={16} />
            </button>
          </nav>

          <button
            className="menu-btn"
            onClick={() => setMenuOpen((value) => !value)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <section id="top" className="hero">
        <div className="hero-overlay" />
        <div className="container hero-content">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="hero-copy"
          >
            <span className="eyebrow">
              <span /> RAIL EXPORT & LOGISTICS
            </span>
            <h1>
              Move cargo.
              <br />
              <em>Move business forward.</em>
            </h1>
            <p>
              Safe, reliable and efficient rail freight solutions for businesses
              moving across local and international markets.
            </p>
            <div className="hero-actions">
              <button className="primary-btn" onClick={() => scrollTo('quote')}>
                Get a Quote <ArrowRight size={18} />
              </button>
              <button
                className="ghost-btn"
                onClick={() => scrollTo('services')}
              >
                Explore Services <ChevronRight size={18} />
              </button>
            </div>
          </motion.div>

          <div className="hero-proof">
            <div>
              <ShieldCheck size={22} />
              <span>Secure cargo movement</span>
            </div>
            <div>
              <Clock3 size={22} />
              <span>Efficiency-focused</span>
            </div>
            <div>
              <Globe2 size={22} />
              <span>Regional & international</span>
            </div>
          </div>
        </div>
        <div className="hero-bottom-line">
          <span /> MOVE. CONNECT. DELIVER. <span />
        </div>
      </section>

      {/* <section className="stats-strip">
        <div className="container stats-grid">
          <div>
            <strong>01</strong>
            <span>Rail-first logistics</span>
          </div>
          <div>
            <strong>02</strong>
            <span>Cost-conscious movement</span>
          </div>
          <div>
            <strong>03</strong>
            <span>Secure delivery focus</span>
          </div>
          <div>
            <strong>04</strong>
            <span>Business-ready coordination</span>
          </div>
        </div>
      </section> */}

      <section id="about" className="section about-section">
        <div className="container two-col">
          <div className="section-heading">
            <span className="section-kicker">ABOUT ARIZONA LOGISTICS</span>
            <h2>
              Reliable movement for a supply chain that cannot stand still.
            </h2>
          </div>
          <div className="about-copy">
            <p>
              Arizona Logistics is committed to providing safe, reliable and
              efficient rail freight transportation for businesses across local
              and international markets.
            </p>
            <p>
              We specialize in moving goods with precision, helping clients
              reduce transit time, optimize costs and ensure every shipment
              reaches its destination securely.
            </p>
            <div className="mission-card">
              <div>
                <span>VISION</span>
                <p>
                  To be the preferred rail export and logistics partner,
                  connecting industries through world-class transportation and
                  innovative supply chain solutions.
                </p>
              </div>
              <div>
                <span>MISSION</span>
                <p>
                  To deliver efficient, secure and reliable rail transport
                  solutions that move businesses forward with excellence and
                  integrity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="section services-section">
        <div className="container">
          <div className="section-topline">
            <div>
              <span className="section-kicker">WHAT WE DO</span>
              <h2>Logistics built around the way cargo moves.</h2>
            </div>
            <p>
              From rail transportation to export coordination, our services are
              designed around reliable movement and efficient supply chains.
            </p>
          </div>
          <div className="service-grid">
            {services.map(({ icon: Icon, title, text }, index) => (
              <motion.article
                key={title}
                className="service-card"
                whileHover={{ y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <div className="service-number">0{index + 1}</div>
                <div className="icon-box">
                  <Icon size={26} />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
                <button onClick={() => scrollTo('quote')}>
                  Talk to us <ArrowRight size={16} />
                </button>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="industries" className="industry-section">
        <div className="container industry-layout">
          <div>
            <span className="section-kicker light">WHO WE SERVE</span>
            <h2>Connecting industries to opportunity.</h2>
            <p>
              Businesses depend on transportation partners that deliver speed,
              reliability and consistency. Arizona Logistics helps goods move
              safely while supporting cost control, productivity and market
              expansion.
            </p>
          </div>
          <div className="industry-list">
            {industries.map((industry, index) => (
              <div key={industry}>
                <span>0{index + 1}</span>
                {industry}
                <ArrowRight size={17} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="section process-section">
        <div className="container">
          <div className="section-heading centered">
            <span className="section-kicker">HOW IT WORKS</span>
            <h2>A clearer path from request to delivery.</h2>
          </div>
          <div className="steps-grid">
            {steps.map(([number, title, text]) => (
              <div className="step" key={number}>
                <span className="step-number">{number}</span>
                <div className="step-line" />
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="quote" className="quote-section">
        <div className="container quote-layout">
          <div className="quote-intro">
            <span className="section-kicker light">START MOVING</span>
            <h2>Get a quote for your next shipment.</h2>
            <p>
              Give us the details of your cargo and route. Our team can use the
              information to assess your logistics requirement and respond with
              the next steps.
            </p>
            <div className="contact-stack">
              <a href="tel:+2348038625595">
                <Phone size={18} /> +234 (0) 803 862 5595
              </a>
              <a href="mailto:tolarizona@gmail.com">
                <Mail size={18} /> tolarizona@gmail.com
              </a>
              <span>
                <MapPin size={18} /> Cancer Block, Eleganza Plaza, Apapa, Lagos,
                Nigeria.
              </span>
            </div>
          </div>
          <form className="quote-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <label>
                Full name
                <input name="name" required placeholder="Your name" />
              </label>
              <label>
                Company
                <input name="company" required placeholder="Company name" />
              </label>
            </div>
            <div className="form-row">
              <label>
                Email
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="you@company.com"
                />
              </label>
              <label>
                Phone
                <input name="phone" required placeholder="+234..." />
              </label>
            </div>
            <div className="form-row">
              <label>
                Origin
                <input name="origin" required placeholder="Origin location" />
              </label>
              <label>
                Destination
                <input name="destination" required placeholder="Destination" />
              </label>
            </div>
            <div className="form-row">
              <label>
                Cargo type
                <input
                  name="cargo"
                  required
                  placeholder="e.g. containers, machinery"
                />
              </label>
              <label>
                Estimated weight
                <input name="weight" placeholder="e.g. 20 tonnes" />
              </label>
            </div>
            <label>
              Shipment details
              <textarea
                name="details"
                rows={4}
                placeholder="Tell us about your shipment, timing and any special requirements."
              />
            </label>
            {submitted && (
              <div className="success-message">
                <CheckCircle2 size={18} /> Quote request received. We’ll be in
                touch.
              </div>
            )}
            <button className="primary-btn full" type="submit">
              Request My Quote <ArrowRight size={18} />
            </button>
            <small>
              By submitting this form, you are asking Arizona Logistics to
              contact you about your shipment requirement.
            </small>
          </form>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <Image
              src="/images/logo.png"
              alt="Arizona Logistics"
              width={230}
              height={80}
            />
            <p>
              Safe, reliable and efficient rail freight transportation for
              businesses moving across local and international markets.
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            <button onClick={() => scrollTo('about')}>About</button>
            <button onClick={() => scrollTo('services')}>Services</button>
            <button onClick={() => scrollTo('industries')}>Industries</button>
            <button onClick={() => scrollTo('quote')}>Get a Quote</button>
          </div>
          <div>
            <h4>Contact</h4>
            <a href="tel:+2348038625595">+234 (0) 803 862 5595</a>
            <a href="mailto:tolarizona@gmail.com">tolarizona@gmail.com</a>
            <span>Cancer Block, Eleganza Plaza, Apapa, Lagos, Nigeria.</span>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>
            © {new Date().getFullYear()} Arizona Logistics. All rights reserved.
          </span>
          <span>MOVE. CONNECT. DELIVER.</span>
        </div>
      </footer>
    </main>
  );
}
