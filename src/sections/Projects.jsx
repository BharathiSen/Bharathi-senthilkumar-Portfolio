import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import SectionHead from '../components/SectionHead';
import { portfolioData } from '../data/portfolioData';
import './Projects.css';

const EASE = [0.22, 1, 0.36, 1];

const detailHref = (project) =>
  `${window.location.origin}${window.location.pathname}?projectDetail=${encodeURIComponent(project.title)}`;

/**
 * Three cards side by side. Each carries what a recruiter acts on - what it
 * is, one number, and the live demo - and the full write-up stays one click
 * away on the detail page.
 */
const Projects = () => {
  const projects = portfolioData.projects;

  // There are no filter chips for three projects, but BharathiGPT can still
  // point at a theme: matching cards stay lit and the rest dim.
  const [focusTag, setFocusTag] = useState(null);

  useEffect(() => {
    const handleAction = (event) => {
      const { action, payload } = event.detail || {};
      if (action !== 'FILTER_PROJECTS' || !payload) return;

      const tag = String(payload).toLowerCase();
      const known = projects.some((p) =>
        (p.tags || []).some((t) => t.toLowerCase() === tag),
      );
      setFocusTag(known && tag !== 'all' ? tag : null);
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    };

    window.addEventListener('portfolio-action', handleAction);
    return () => window.removeEventListener('portfolio-action', handleAction);
  }, [projects]);

  const isDimmed = (project) =>
    focusTag !== null &&
    !(project.tags || []).some((t) => t.toLowerCase() === focusTag);

  return (
    <section id="projects" className="section">
      <div className="shell">
        <SectionHead
          index="Selected work"
          title="Projects"
          meta={
            focusTag ? (
              <button type="button" className="pj-clear" onClick={() => setFocusTag(null)}>
                Showing {focusTag} · clear
              </button>
            ) : (
              `${projects.length} projects · ${projects.filter((p) => p.demo).length} live`
            )
          }
        />

        <div className="pj-grid">
          {projects.map((project, i) => {
            const lead = project.metrics[0];
            return (
              <motion.article
                key={project.id}
                className="pj-card"
                data-dim={isDimmed(project)}
                initial={{ opacity: 0.35, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: EASE }}
              >
                {project.shot && project.demo && (
                  <a
                    className="pj-shot"
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <img
                      src={project.shot.src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  </a>
                )}

                <div className="pj-body">
                  <div className="pj-top">
                    <h3 className="pj-title">{project.title}</h3>
                    <span className="pj-year">{project.year}</span>
                  </div>

                  <p className="pj-pitch">{project.pitch || project.tagline}</p>

                  {lead && (
                    <p className="pj-lead">
                      <b>{lead.value}</b>
                      <span>{lead.label}</span>
                    </p>
                  )}

                  <p className="pj-stack">{project.tech.join(' · ')}</p>
                </div>

                <div className="pj-actions">
                  {project.demo && (
                    <a
                      href={project.demo}
                      className="pj-btn pj-btn--live"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live demo <ArrowUpRight size={14} />
                    </a>
                  )}
                  <a
                    href={project.github}
                    className="pj-btn"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} source on GitHub`}
                  >
                    <FaGithub size={14} /> Source
                  </a>
                  <a
                    href={detailHref(project)}
                    className="pj-more"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    How it works <ArrowUpRight size={13} />
                  </a>
                </div>

                {project.demoNote && <p className="pj-note">{project.demoNote}</p>}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
