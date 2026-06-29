import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'

export const Route = createFileRoute('/')({
  component: AMFPayLanding,
})

function AMFPayLanding() {
  const [scrolled, setScrolled] = useState(false)
  const [showTopBtn, setShowTopBtn] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false)
  const [countersVisible, setCountersVisible] = useState(false)
  const counterRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
      setShowTopBtn(window.scrollY > 400)

      const sections = ['home', 'services', 'about', 'contact']
      for (const id of sections) {
        const el = id === 'home' ? document.getElementById('hero') : document.getElementById(id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(id)
            break
          }
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setCountersVisible(true) },
      { threshold: 0.3 }
    )
    if (counterRef.current) observer.observe(counterRef.current)
    return () => observer.disconnect()
  }, [])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      const offset = 80
      window.scrollTo({ top: el.offsetTop - offset, behavior: 'smooth' })
    }
    setMobileOpen(false)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setFormData({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setSubmitted(false), 4000)
  }

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault()
    setNewsletterSubmitted(true)
    setNewsletterEmail('')
    setTimeout(() => setNewsletterSubmitted(false), 4000)
  }

  const services = [
    { icon: 'fa-wallet', title: 'Digital Savings', desc: 'Grow your money securely with flexible savings.' },
    { icon: 'fa-money-bill-transfer', title: 'Money Transfer', desc: 'Transfer money instantly to any Nigerian bank.' },
    { icon: 'fa-credit-card', title: 'Debit Card', desc: 'Pay online, shop in stores and withdraw cash.' },
    { icon: 'fa-file-invoice-dollar', title: 'Bill Payments', desc: 'Electricity, TV, Airtime, Internet and more.' },
    { icon: 'fa-hand-holding-dollar', title: 'Personal Loans', desc: 'Quick access to personal loans with flexible repayment.' },
    { icon: 'fa-mobile-screen-button', title: 'Airtime & Data', desc: 'Buy airtime and internet bundles instantly.' },
    { icon: 'fa-piggy-bank', title: 'Fixed Savings', desc: 'Earn higher returns by locking your savings.' },
    { icon: 'fa-qrcode', title: 'QR Payments', desc: 'Fast and secure cashless payments.' },
  ]

  const features = [
    { icon: 'fa-shield-halved', title: 'Bank-Level Security', desc: 'Advanced encryption keeps your money and information safe.' },
    { icon: 'fa-bolt', title: 'Fast Transfers', desc: 'Send money instantly anytime.' },
    { icon: 'fa-headset', title: '24/7 Support', desc: 'Our support team is available whenever you need assistance.' },
    { icon: 'fa-mobile-screen-button', title: 'Easy Mobile Banking', desc: 'Manage your account wherever you are.' },
  ]

  const testimonials = [
    { text: '"AMFPAY has made sending money incredibly easy and fast."', author: 'Chinedu A.' },
    { text: '"I love the clean interface and secure banking experience."', author: 'Esther O.' },
    { text: '"The best digital banking platform I\'ve used."', author: 'David E.' },
  ]

  const faqs = [
    { q: 'How do I open an account?', a: 'Simply click "Open Account" and complete your registration in minutes.' },
    { q: 'Is AMFPAY secure?', a: 'Yes. We use bank-grade security and encryption to protect your data and funds.' },
    { q: 'What banks can I transfer to?', a: 'You can transfer to any Nigerian bank instantly through our platform.' },
    { q: 'Is there a mobile app?', a: 'Our mobile app is under development and will be available on Google Play and App Store soon.' },
  ]

  return (
    <div className="amf-root">
      {/* NAVBAR */}
      <nav className={`amf-nav${scrolled ? ' amf-nav--scrolled' : ''}`}>
        <div className="amf-container amf-nav__inner">
          <a className="amf-nav__brand" href="#" onClick={(e) => { e.preventDefault(); scrollTo('hero') }}>
            <div className="amf-logo-circle">
              <i className="fas fa-university" />
            </div>
            <span>AMFPAY</span>
          </a>

          <button className="amf-nav__toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
            <span className={`amf-hamburger${mobileOpen ? ' open' : ''}`} />
          </button>

          <ul className={`amf-nav__links${mobileOpen ? ' open' : ''}`}>
            {[
              { label: 'Home', id: 'hero' },
              { label: 'Services', id: 'services' },
              { label: 'About', id: 'about' },
              { label: 'Contact', id: 'contact' },
            ].map(({ label, id }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={`amf-nav__link${activeSection === (id === 'hero' ? 'home' : id) ? ' active' : ''}`}
                  onClick={(e) => { e.preventDefault(); scrollTo(id) }}
                >
                  {label}
                </a>
              </li>
            ))}
            <li>
              <a href="#contact" className="amf-btn amf-btn--warning amf-btn--pill amf-btn--sm"
                onClick={(e) => { e.preventDefault(); scrollTo('contact') }}>
                Open Account
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* HERO */}
      <section id="hero" className="amf-hero">
        <div className="amf-hero__bg-shapes">
          <div className="amf-shape amf-shape--1" />
          <div className="amf-shape amf-shape--2" />
          <div className="amf-shape amf-shape--3" />
        </div>
        <div className="amf-container amf-hero__inner">
          <div className="amf-hero__content amf-fade-up">
            <div className="amf-hero__badge">
              <i className="fas fa-shield-halved" /> Trusted Digital Banking
            </div>
            <h1 className="amf-hero__title">
              Banking Made<br /><span className="amf-text--gold">Easy</span>
            </h1>
            <p className="amf-hero__subtitle">
              AMFPAY is your trusted digital bank for saving, transferring money,
              paying bills, and achieving your financial goals — all from one secure platform.
            </p>
            <div className="amf-hero__ctas">
              <a href="#services" className="amf-btn amf-btn--warning amf-btn--lg amf-btn--pill"
                onClick={(e) => { e.preventDefault(); scrollTo('services') }}>
                Get Started <i className="fas fa-arrow-right ms-2" />
              </a>
              <a href="#app" className="amf-btn amf-btn--outline amf-btn--lg amf-btn--pill"
                onClick={(e) => { e.preventDefault(); scrollTo('app') }}>
                <i className="fas fa-mobile-screen-button" /> Coming Soon
              </a>
            </div>
            <div className="amf-hero__stats">
              <div className="amf-hero__stat">
                <strong>100%</strong><span>Secure</span>
              </div>
              <div className="amf-hero__stat-divider" />
              <div className="amf-hero__stat">
                <strong>24/7</strong><span>Support</span>
              </div>
              <div className="amf-hero__stat-divider" />
              <div className="amf-hero__stat">
                <strong>8+</strong><span>Services</span>
              </div>
            </div>
          </div>
          <div className="amf-hero__visual amf-fade-left">
            <div className="amf-phone-mockup">
              <div className="amf-phone-mockup__frame">
                <div className="amf-phone-mockup__screen">
                  <div className="amf-phone-mockup__status-bar">
                    <span>9:41</span>
                    <div className="amf-phone-mockup__icons">
                      <i className="fas fa-signal" />
                      <i className="fas fa-wifi" />
                      <i className="fas fa-battery-three-quarters" />
                    </div>
                  </div>
                  <div className="amf-phone-mockup__header">
                    <span className="amf-phone-mockup__greeting">Good morning</span>
                    <span className="amf-phone-mockup__name">AMF User</span>
                  </div>
                  <div className="amf-phone-mockup__balance-card">
                    <span className="amf-phone-mockup__balance-label">Total Balance</span>
                    <span className="amf-phone-mockup__balance">₦ 245,750.00</span>
                    <span className="amf-phone-mockup__acct">**** **** 4821</span>
                  </div>
                  <div className="amf-phone-mockup__quick-actions">
                    {['Transfer', 'Pay Bills', 'Airtime', 'More'].map((a, i) => (
                      <div key={a} className="amf-phone-mockup__action">
                        <div className="amf-phone-mockup__action-icon">
                          <i className={`fas ${['fa-paper-plane', 'fa-file-invoice', 'fa-sim-card', 'fa-ellipsis'][i]}`} />
                        </div>
                        <span>{a}</span>
                      </div>
                    ))}
                  </div>
                  <div className="amf-phone-mockup__txns">
                    <div className="amf-phone-mockup__txn-header">Recent Transactions</div>
                    {[
                      { label: 'Transfer to Emeka', amount: '-₦15,000', type: 'debit' },
                      { label: 'DSTV Subscription', amount: '-₦4,500', type: 'debit' },
                      { label: 'Salary Credit', amount: '+₦120,000', type: 'credit' },
                    ].map((t) => (
                      <div key={t.label} className="amf-phone-mockup__txn">
                        <span>{t.label}</span>
                        <span className={t.type === 'credit' ? 'amf-text--green' : 'amf-text--red'}>{t.amount}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="amf-phone-mockup__glow" />
            </div>
          </div>
        </div>
        <div className="amf-hero__scroll-hint">
          <span>Scroll to explore</span>
          <div className="amf-scroll-arrow"><i className="fas fa-chevron-down" /></div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="amf-section amf-section--light">
        <div className="amf-container">
          <div className="amf-section__header">
            <div className="amf-section__tag">What We Offer</div>
            <h2 className="amf-section__title">Our Personal Banking Services</h2>
            <p className="amf-section__sub">Everything you need in one secure digital bank.</p>
          </div>
          <div className="amf-grid amf-grid--4">
            {services.map((s, i) => (
              <div key={s.title} className="amf-service-card amf-fade-up" style={{ animationDelay: `${i * 0.07}s` }}>
                <div className="amf-service-card__icon">
                  <i className={`fas ${s.icon}`} />
                </div>
                <h4 className="amf-service-card__title">{s.title}</h4>
                <p className="amf-service-card__desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="amf-section amf-about">
        <div className="amf-container">
          <div className="amf-about__inner">
            <div className="amf-about__visual amf-fade-right">
              <div className="amf-about__img-wrap">
                <div className="amf-about__img-card">
                  <div className="amf-about__img-icon">
                    <i className="fas fa-university" />
                  </div>
                  <div className="amf-about__img-text">
                    <span className="amf-about__img-name">AMFPAY</span>
                    <span className="amf-about__img-tagline">Digital Banking</span>
                  </div>
                </div>
                <div className="amf-about__badge-founded">
                  <i className="fas fa-calendar-check" />
                  <span>Founded 2026</span>
                </div>
                <div className="amf-about__badge-secure">
                  <i className="fas fa-lock" />
                  <span>100% Secure</span>
                </div>
              </div>
            </div>
            <div className="amf-about__content amf-fade-left">
              <div className="amf-section__tag">Our Story</div>
              <h2 className="amf-section__title">About AMFPAY</h2>
              <p className="amf-about__text">
                AMFPAY is a modern digital banking platform designed to make banking simple, secure and accessible for everyone.
                Our mission is to help individuals save, transfer money, pay bills and manage finances without stress.
              </p>
              <p className="amf-about__text">
                Founded in 2026, AMFPAY is committed to delivering secure and innovative financial services to millions of customers across Nigeria.
              </p>
              <ul className="amf-about__list">
                {['Bank-grade encryption', 'Instant transfers', 'Zero hidden fees', '24/7 customer support'].map((item) => (
                  <li key={item}>
                    <i className="fas fa-check-circle" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a href="#contact" className="amf-btn amf-btn--warning amf-btn--pill"
                onClick={(e) => { e.preventDefault(); scrollTo('contact') }}>
                Get In Touch <i className="fas fa-arrow-right" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="amf-section amf-section--light">
        <div className="amf-container">
          <div className="amf-section__header">
            <div className="amf-section__tag">Our Advantage</div>
            <h2 className="amf-section__title">Why Choose AMFPAY?</h2>
            <p className="amf-section__sub">Experience secure, reliable and convenient banking.</p>
          </div>
          <div className="amf-grid amf-grid--4">
            {features.map((f, i) => (
              <div key={f.title} className="amf-feature-card amf-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="amf-feature-card__icon">
                  <i className={`fas ${f.icon}`} />
                </div>
                <h4>{f.title}</h4>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COUNTERS */}
      <section className="amf-counter" ref={counterRef}>
        <div className="amf-container">
          <div className="amf-counter__grid">
            {[
              { value: '2026', label: 'Founded' },
              { value: '24/7', label: 'Support' },
              { value: '100%', label: 'Secure Banking' },
              { value: '∞', label: 'Unlimited Possibilities' },
            ].map((c) => (
              <div key={c.label} className={`amf-counter__item${countersVisible ? ' visible' : ''}`}>
                <div className="amf-counter__value">{c.value}</div>
                <div className="amf-counter__label">{c.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APP */}
      <section id="app" className="amf-section amf-app">
        <div className="amf-container">
          <div className="amf-app__inner">
            <div className="amf-app__logo amf-fade-right">
              <div className="amf-app__logo-wrap">
                <div className="amf-app__logo-icon"><i className="fas fa-university" /></div>
                <div className="amf-app__logo-ring amf-app__logo-ring--1" />
                <div className="amf-app__logo-ring amf-app__logo-ring--2" />
              </div>
            </div>
            <div className="amf-app__content amf-fade-left">
              <div className="amf-section__tag">Coming Soon</div>
              <h2 className="amf-section__title">AMFPAY Mobile App</h2>
              <p>Bank anytime and anywhere. The AMFPAY App is currently under development and will be available soon.</p>
              <div className="amf-app__store-btns">
                <button className="amf-store-btn" disabled>
                  <i className="fab fa-google-play" />
                  <div>
                    <small>Coming Soon</small>
                    <span>Google Play</span>
                  </div>
                </button>
                <button className="amf-store-btn" disabled>
                  <i className="fab fa-apple" />
                  <div>
                    <small>Coming Soon</small>
                    <span>App Store</span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="amf-section amf-section--light">
        <div className="amf-container">
          <div className="amf-section__header">
            <div className="amf-section__tag">Testimonials</div>
            <h2 className="amf-section__title">What Our Customers Say</h2>
          </div>
          <div className="amf-grid amf-grid--3">
            {testimonials.map((t, i) => (
              <div key={t.author} className="amf-testimonial amf-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="amf-testimonial__stars">★★★★★</div>
                <p className="amf-testimonial__text">{t.text}</p>
                <strong className="amf-testimonial__author">— {t.author}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="amf-section">
        <div className="amf-container">
          <div className="amf-section__header">
            <div className="amf-section__tag">FAQ</div>
            <h2 className="amf-section__title">Frequently Asked Questions</h2>
          </div>
          <div className="amf-faq">
            {faqs.map((f, i) => (
              <FAQItem key={i} question={f.q} answer={f.a} defaultOpen={i === 0} />
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="amf-section amf-contact">
        <div className="amf-container">
          <div className="amf-section__header amf-section__header--light">
            <div className="amf-section__tag amf-section__tag--light">Reach Us</div>
            <h2 className="amf-section__title amf-text--white">Contact AMFPAY</h2>
            <p className="amf-text--white-muted">We're always here to help you.</p>
          </div>
          <div className="amf-contact__inner">
            <div className="amf-contact__info amf-fade-right">
              <h4>Get In Touch</h4>
              {[
                { icon: 'fa-phone', text: '+234 916 136 1421' },
                { icon: 'fa-phone', text: '+234 916 827 0695' },
                { icon: 'fa-phone', text: '+234 803 529 8299' },
                { icon: 'fa-envelope', text: 'Support@amfpay.com' },
                { icon: 'fa-calendar', text: 'Founded in 2026' },
              ].map((c, i) => (
                <div key={i} className="amf-contact__info-item">
                  <div className="amf-contact__info-icon"><i className={`fas ${c.icon}`} /></div>
                  <span>{c.text}</span>
                </div>
              ))}
              <div className="amf-contact__socials">
                {['fa-facebook', 'fa-instagram', 'fa-x-twitter', 'fa-linkedin'].map((icon) => (
                  <a key={icon} href="#" className="amf-contact__social">
                    <i className={`fab ${icon}`} />
                  </a>
                ))}
              </div>
            </div>
            <div className="amf-contact__form amf-fade-left">
              {submitted ? (
                <div className="amf-form-success">
                  <i className="fas fa-check-circle" />
                  <h4>Message Sent!</h4>
                  <p>Thank you for reaching out. We'll get back to you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="amf-form-group">
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="amf-form-group">
                    <input
                      type="email"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                  <div className="amf-form-group">
                    <input
                      type="text"
                      placeholder="Subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      required
                    />
                  </div>
                  <div className="amf-form-group">
                    <textarea
                      rows={6}
                      placeholder="Write your message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                    />
                  </div>
                  <button type="submit" className="amf-btn amf-btn--warning amf-btn--lg">
                    <i className="fas fa-paper-plane" /> Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="amf-newsletter">
        <div className="amf-container amf-newsletter__inner">
          <div>
            <h2>Stay Updated</h2>
            <p>Receive updates about new services and our mobile app launch.</p>
          </div>
          {newsletterSubmitted ? (
            <div className="amf-newsletter__success">
              <i className="fas fa-check-circle" /> You're subscribed! Thank you.
            </div>
          ) : (
            <form className="amf-newsletter__form" onSubmit={handleNewsletter}>
              <input
                type="email"
                placeholder="Enter your email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                required
              />
              <button type="submit" className="amf-btn amf-btn--warning">
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="amf-footer">
        <div className="amf-container">
          <div className="amf-footer__grid">
            <div className="amf-footer__brand">
              <div className="amf-logo-circle amf-logo-circle--lg">
                <i className="fas fa-university" />
              </div>
              <h3>AMFPAY</h3>
              <p>Banking Made Easy.</p>
            </div>
            <div className="amf-footer__links">
              <h5>Quick Links</h5>
              <ul>
                {[
                  { label: 'Home', id: 'hero' },
                  { label: 'Services', id: 'services' },
                  { label: 'About', id: 'about' },
                  { label: 'Contact', id: 'contact' },
                ].map(({ label, id }) => (
                  <li key={id}>
                    <a href={`#${id}`} onClick={(e) => { e.preventDefault(); scrollTo(id) }}>{label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="amf-footer__social">
              <h5>Follow Us</h5>
              <div className="amf-footer__social-links">
                {['fa-facebook', 'fa-instagram', 'fa-x-twitter', 'fa-linkedin'].map((icon) => (
                  <a key={icon} href="#" className="amf-footer__social-link">
                    <i className={`fab ${icon}`} />
                  </a>
                ))}
              </div>
              <div className="amf-footer__social-handles">
                <p>Facebook: @amfpay</p>
                <p>Instagram: @amfpay</p>
                <p>X: @amfpay</p>
                <p>LinkedIn: @amfpay</p>
              </div>
            </div>
          </div>
          <div className="amf-footer__bottom">
            <p>© 2026 AMFPAY. All Rights Reserved.</p>
          </div>
        </div>
      </footer>

      {/* SCROLL TO TOP */}
      {showTopBtn && (
        <button className="amf-top-btn" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <i className="fas fa-arrow-up" />
        </button>
      )}
    </div>
  )
}

function FAQItem({ question, answer, defaultOpen }: { question: string; answer: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen ?? false)
  return (
    <div className={`amf-faq__item${open ? ' open' : ''}`}>
      <button className="amf-faq__question" onClick={() => setOpen(!open)}>
        <span>{question}</span>
        <i className={`fas ${open ? 'fa-minus' : 'fa-plus'}`} />
      </button>
      <div className="amf-faq__answer">
        <div className="amf-faq__answer-inner">{answer}</div>
      </div>
    </div>
  )
}
