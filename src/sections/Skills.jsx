import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import SectionHead from '../components/SectionHead';
import { portfolioData } from '../data/portfolioData';
import './Skills.css';

const EASE = [0.22, 1, 0.36, 1];

/**
 * Skills and the DSA count on the left, proof on the right: the IEEE paper
 * and the certifications, each linking to where it can be checked.
 */
const Skills = () => {
  const groups = portfolioData.skills.display;
  const paper = portfolioData.publications[0];
  const { problemSolving, certifications } = portfolioData;
  const peak = Math.max(...problemSolving.platforms.map((p) => p.count));

  return (
    <section id="skills" className="section">
      <div className="shell">
        <SectionHead index="Skills" title="What I work with" meta="& the proof" />

        <div className="sk-grid">
          {/* ── skills ── */}
          <div className="sk-matrix">
            {groups.map((group, i) => (
              <motion.div
                key={group.id}
                className="sk-row"
                initial={{ opacity: 0.35, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: i * 0.05, ease: EASE }}
              >
                <span className="sk-label">{group.label}</span>
                <ul className="sk-items">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </motion.div>
            ))}

            {/* ── problem solving: one straight row under the skills ── */}
            <motion.div
              className="sk-row sk-dsa"
              initial={{ opacity: 0.35, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: groups.length * 0.05, ease: EASE }}
            >
              <span className="sk-label">Problem solving</span>
              <div className="sk-dsa-body">
                <p className="sk-dsa-total">
                  <b>{problemSolving.total}</b> DSA problems solved
                </p>
                <ul className="sk-bars">
                  {problemSolving.platforms.map((platform, i) => (
                    <li key={platform.name}>
                      <div className="sk-bar-head">
                        {/* Links to the profile itself, so the count can be checked. */}
                        <a
                          className="sk-bar-name"
                          href={platform.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${platform.name} profile (opens in a new tab)`}
                        >
                          {platform.name}
                          <span aria-hidden="true"> ↗</span>
                        </a>
                        <span className="sk-bar-count">{platform.count}</span>
                      </div>
                      <span className="sk-track">
                        <motion.span
                          className="sk-fill"
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: platform.count / peak }}
                          viewport={{ once: true, margin: '-40px' }}
                          transition={{ duration: 0.8, delay: 0.15 + i * 0.1, ease: EASE }}
                        />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>

          {/* ── proof ── */}
          <motion.aside
            className="sk-proof"
            aria-label="Publication and certifications"
            initial={{ opacity: 0.35, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
          >
            <a
              className="sk-proof-item sk-paper"
              href={paper.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="label">Publication · {paper.venue}</span>
              <span className="sk-paper-title">{paper.title}</span>
              <span className="sk-proof-cta">
                Read on IEEE Xplore <ArrowUpRight size={14} />
              </span>
            </a>

            <div className="sk-proof-item">
              <span className="label">Certifications</span>
              <ul className="sk-certs">
                {certifications.map((cert) => (
                  <li key={cert}>{cert}</li>
                ))}
              </ul>
            </div>

          </motion.aside>
        </div>
      </div>
    </section>
  );
};

export default Skills;
