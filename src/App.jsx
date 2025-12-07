import React, { useState } from "react";
import "./App.css";

function App() {
  // Mobile nav state
  const [navOpen, setNavOpen] = useState(false);

  // Quote state
  const [quote, setQuote] = useState(
    "Click the button below to load an encouraging quote."
  );
  const [author, setAuthor] = useState("");
  const [quoteStatus, setQuoteStatus] = useState("");
  const [quoteLoading, setQuoteLoading] = useState(false);

  // Contact form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [formStatus, setFormStatus] = useState("");

  const fetchQuote = async () => {
    setQuoteStatus("Loading quote...");
    setQuoteLoading(true);

    try {
      const res = await fetch(
        "https://api.quotable.io/random?tags=inspirational"
      );
      if (!res.ok) throw new Error("Failed to fetch quote");
      const data = await res.json();

      setQuote(`"${data.content}"`);
      setAuthor(data.author ? `— ${data.author}` : "");
      setQuoteStatus("Quote loaded successfully.");
    } catch (err) {
      setQuoteStatus("Could not load quote. Please try again.");
    } finally {
      setQuoteLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      setFormStatus("Please fill out all fields.");
      return;
    }

    setFormStatus(
      "Thank you for reaching out! This is a demo, so your message is not actually sent."
    );

    setName("");
    setEmail("");
    setMessage("");
  };

  const closeNav = () => setNavOpen(false);

  return (
    <div className="page">
      {/* ===== Hero / Landing Section ===== */}
      <header className="hero">
        <nav className="nav">
          <div className="logo">🎗 HopeCare</div>

          {/* Desktop links */}
          <ul className="nav-links nav-links-desktop">
            <li>
              <a href="#about">Awareness</a>
            </li>
            <li>
              <a href="#support">Support</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>

          {/* Mobile hamburger */}
          <button
            className="nav-toggle"
            aria-label="Toggle navigation"
            onClick={() => setNavOpen((prev) => !prev)}
          >
            <span className={navOpen ? "line line1 open" : "line line1"} />
            <span className={navOpen ? "line line2 open" : "line line2"} />
            <span className={navOpen ? "line line3 open" : "line line3"} />
          </button>
        </nav>

        {/* Mobile dropdown menu */}
        {navOpen && (
          <div className="nav-menu-mobile">
            <a href="#about" onClick={closeNav}>
              Awareness
            </a>
            <a href="#support" onClick={closeNav}>
              Support
            </a>
            <a href="#contact" onClick={closeNav}>
              Contact
            </a>
          </div>
        )}

        <div className="hero-inner">
          <div className="hero-text">
            <h1>Together Against Cancer</h1>
            <p>
              Early detection, emotional support, and awareness can save lives.
              You are not alone in this journey — we are here to stand beside
              you.
            </p>
            <div className="hero-actions">
              <a href="#support" className="btn primary">
                Get Support
              </a>
              <a href="#about" className="btn ghost">
                Learn More
              </a>
            </div>
          </div>

          <div className="hero-banner" aria-hidden="true" />
        </div>
      </header>

      <main>
        {/* ===== Awareness Section ===== */}
        <section id="about" className="section section-light">
          <div className="section-content">
            <h2>Cancer Awareness</h2>
            <p>
              Cancer is a group of diseases involving abnormal cell growth with
              the potential to invade or spread to other parts of the body.
              Awareness helps people recognize early warning signs, go for
              timely screening, and support those undergoing treatment.
            </p>
            <div className="cards">
              <article className="info-card">
                <h3>Early Detection</h3>
                <p>
                  Regular check-ups, self-exams, and screenings can help detect
                  cancer at an early, more treatable stage.
                </p>
              </article>
              <article className="info-card">
                <h3>Healthy Lifestyle</h3>
                <p>
                  A balanced diet, regular physical activity, avoiding tobacco,
                  and limiting alcohol can reduce the risk of cancer.
                </p>
              </article>
              <article className="info-card">
                <h3>Emotional Support</h3>
                <p>
                  Emotional and mental health support is just as important as
                  medical treatment for patients and caregivers.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* ===== Support Quotes (Bonus: API) ===== */}
        <section id="support" className="section section-dark">
          <div className="section-content">
            <h2>Support & Strength</h2>
            <p>
              A few words of encouragement can make a huge difference. Get a
              real-time quote of hope and strength.
            </p>

            <div className="quote-card">
              <p className="quote-text">{quote}</p>
              <p className="quote-author">{author}</p>
              <button
                className="btn primary small"
                onClick={fetchQuote}
                disabled={quoteLoading}
              >
                {quoteLoading ? "Loading..." : "Get Support Quote"}
              </button>
              <p className="quote-status" aria-live="polite">
                {quoteStatus}
              </p>
            </div>
          </div>
        </section>

        {/* ===== Contact Section ===== */}
        <section id="contact" className="section section-light">
          <div className="section-content section-grid">
            <div>
              <h2>Contact & Reach Out</h2>
              <p>
                If you or your loved one needs support, has questions, or simply
                wants to talk, please send us a message. Our volunteer support
                team will respond as soon as possible.
              </p>
              <ul className="contact-points">
                <li>📧 support@hopecare.org</li>
                <li>📞 +91-XXXXX-XXXXX </li>
                <li>⏱ Mon–Sat, 10:00 AM – 6:00 PM</li>
              </ul>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your full name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  placeholder="Share your story, doubts, or questions..."
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <button type="submit" className="btn primary full-width">
                Send Message
              </button>

              <p
                className="form-status"
                aria-live="polite"
                style={{
                  color: formStatus.includes("Please") ? "#b91c1c" : "#047857",
                }}
              >
                {formStatus}
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>
          🎗 Cancer Awareness & Support • HopeCare •
          only
        </p>
      </footer>
    </div>
  );
}

export default App;
