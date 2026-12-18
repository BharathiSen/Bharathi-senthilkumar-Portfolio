import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';
import { featuredPosts } from '../data/featuredPosts';
import './Contact.css';

const EASE = [0.22, 1, 0.36, 1];

/**
 * The closing call to action. Contact is the main move; BharathiGPT sits
 * beside it as the second option for anyone with a question first. The
 * footer carries the links that used to be the Writing section.
 */
const Contact = ({ onOpen, onAsk }) => {
  const { contact, socialLinks: social, hero, ask } = portfolioData;
  const medium = portfolioData.writing.find((w) => w.title === 'Medium');

  const footLinks = [
    { label: 'GitHub', href: social.github.href },
    { label: 'LinkedIn', href: social.linkedin.href },
    medium && { label: 'Medium', href: medium.href },
  ].filter(Boolean);

  return (
    <footer id="contact" className="section contact">
      <div className="shell">
        <div className="ct-grid">
          <motion.div
            className="ct-main"
            initial={{ opacity: 0.35, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <span className="sec-index">Contact</span>

            <h2 className="ct-headline">
              Hiring for backend
              <br />
              or AI roles?
              <br />
              <span className="ct-headline-accent">Let’s talk.</span>
            </h2>

            <p className="ct-intro">{contact.intro}</p>

            <div className="ct-actions">
              <a
                href={contact.emailComposeUrl}
                className="btn btn-primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Mail size={16} />
                Email me
              </a>
              <a
                href={hero.buttons.resume.href}
                className="btn"
                target="_blank"
                rel="noopener noreferrer"
              >
                Résumé
                <ArrowUpRight size={16} />
              </a>
              <a
                href={social.linkedin.href}
                className="btn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedin size={15} />
                LinkedIn
              </a>
            </div>

            <p className="ct-email">{contact.email}</p>
          </motion.div>

          {/* ── BharathiGPT, the second option ── */}
          <motion.div
            id="ask"
            className="ct-ask"
            initial={{ opacity: 0.35, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
          >
            <span className="label">Have a question first?</span>

            <button type="button" className="ct-ask-field" onClick={() => onOpen()}>
              <span className="ct-ask-dot" aria-hidden="true" />
              <span className="ct-ask-text">Ask BharathiGPT…</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>

            <ul className="ct-starters">
              {ask.starters.slice(0, 3).map((question) => (
                <li key={question}>
                  {/* Sends the question outright - a suggestion that still
                      needs a second click is friction. */}
                  <button type="button" onClick={() => onAsk(question)}>
                    {question}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>

            <p className="ct-ask-hint">
              Answers come from the projects, résumé and paper. Press <kbd>/</kbd>{' '}
              anywhere to open it.
            </p>
          </motion.div>
        </div>

        {featuredPosts.length > 0 && (
          <section className="ct-posts" aria-label="Recent posts">
            <span className="label">Recent posts</span>
            <ul>
              {featuredPosts.slice(0, 3).map((post) => (
                <li key={post.href}>
                  <a href={post.href} target="_blank" rel="noopener noreferrer">
                    <span className="ct-post-meta">
                      {post.platform} · {post.date}
                    </span>
                    <span className="ct-post-title">{post.title}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="ct-foot">
          <span>
            {contact.footer} · {new Date().getFullYear()}
          </span>
          <nav className="ct-foot-links" aria-label="Elsewhere">
            {footLinks.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label} ↗
              </a>
            ))}
          </nav>
          <span>{contact.location}</span>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
