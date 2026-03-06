import React, { useState, useEffect, useRef } from 'react';
import emailjs from '@emailjs/browser';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Projects from './components/Project.jsx';
import Skills from './components/Skills.jsx';

export default function App() {
  const [formStatus, setFormStatus] = useState('');
  const [theme, setTheme] = useState('dark');
  const [showContactOptions, setShowContactOptions] = useState(false);
  const formRef = useRef(null);

  useEffect(() => {
    document.body.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formRef.current) return;

    setFormStatus('Sending...');

    try {
      await emailjs.sendForm(
        'service_wmflwzy',
        'template_uy1cg0b',
        formRef.current,
        'ZNXVRsA4rT31UAUwD',
      );
      formRef.current.reset();
      setFormStatus('Message sent – I will reply soon.');
      setTimeout(() => setFormStatus(''), 4000);
    } catch (error) {
      console.error('EmailJS error:', error);
      setFormStatus('Something went wrong. Please try again later.');
    }
  };

  return (
    <div className="app">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <section id="hero">
          <Hero />
        </section>
        <section id="about">
          <About />
        </section>
        <section id="skills">
          <Skills />
        </section>
        <section id="projects">
          <Projects />
        </section>
        <section id="contact" className="contact">
          <h2 className="section-title">Contact</h2>
          <p className="section-subtitle">
            Tell me about your project or idea and I&apos;ll get back to you.
          </p>
          <div className="contact-layout">
            <div className="contact-card">
              <p>
                Prefer direct contact? You can always reach me on WhatsApp or a
                phone call.
              </p>
              <button
                type="button"
                className="contact__phone"
                onClick={() => setShowContactOptions((prev) => !prev)}
              >
                Call / WhatsApp: +250 795 252 386
              </button>
              {showContactOptions && (
                <div className="contact-phone-options">
                  <a
                    href="https://wa.me/250795252386"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="secondary-button"
                  >
                    Open WhatsApp
                  </a>
                  <a href="tel:+250795252386" className="primary-button">
                    Call now
                  </a>
                </div>
              )}
            </div>
            <form
              ref={formRef}
              className="contact-form"
              onSubmit={handleSubmit}
            >
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="name">Name</label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="Your full name"
                    required
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    required
                  />
                </div>
              </div>
              <div className="form-field">
                <label htmlFor="subject">Subject</label>
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  placeholder="What do you want to build?"
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  placeholder="Share a few details about your idea or project..."
                  required
                />
              </div>
              <button type="submit" className="primary-button contact-submit">
                Send message
              </button>
              {formStatus && <p className="contact-status">{formStatus}</p>}
            </form>
          </div>
        </section>
      </main>
      <footer className="footer">
        <span>© {new Date().getFullYear()} A Gad Dev • Built with React</span>
      </footer>
    </div>
  );
}

