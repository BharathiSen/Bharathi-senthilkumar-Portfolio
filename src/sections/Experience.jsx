import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import SectionHead from '../components/SectionHead';
import { portfolioData } from '../data/portfolioData';
import './Experience.css';

const EASE = [0.22, 1, 0.36, 1];

/**
 * A compact timeline: one line per role, details on demand. The current
 * role starts open because it is the one a recruiter asks about first.
 * Native <details> keeps it keyboard- and screen-reader-friendly for free.
 */
const Experience = () => {
  const timeline = portfolioData.experience;

  return (
    <section id="experience" className="section">
      <div className="shell">
        <SectionHead
          index="Experience"
          title="Internships"
          meta={`${timeline.length} roles · 1 current`}
        />

        <div className="xp-list">
          {timeline.map((item, i) => (
            <motion.details
              key={item.org}
              className="xp-item"
              open={i === 0}
              initial={{ opacity: 0.35, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: i * 0.06, ease: EASE }}
            >
              <summary className="xp-line">
                <span className="xp-year">{item.year}</span>
                <span className="xp-head">
                  <span className="xp-role">{item.role}</span>
                  <span className="xp-org">
                    {item.org}
                    {item.unit && <span className="xp-unit"> · {item.unit}</span>}
                  </span>
                </span>
                <span className="xp-summary">{item.summary}</span>
                <ChevronDown className="xp-chev" size={18} aria-hidden="true" />
              </summary>

              <div className="xp-detail">
                <ul className="xp-points">
                  {item.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <div className="xp-stack">
                  {item.stack.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>
              </div>
            </motion.details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
