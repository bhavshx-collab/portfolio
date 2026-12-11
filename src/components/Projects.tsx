import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, GitBranch, X, ChevronRight, Users, Sparkles } from 'lucide-react';
import { projects, type Project, type ProjectCategory } from '../data/config';
import './Projects.css';

type FilterType = 'all' | ProjectCategory;

const ease = [0.22, 1, 0.36, 1] as const;

const filterOptions: { id: FilterType; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'backend', label: 'Backend' },
  { id: 'ai-ml', label: 'AI & ML' },
  { id: 'web', label: 'Web' },
];

const statusLabel: Record<Project['status'], string> = {
  complete: 'Production',
  'in-progress': 'Active Build',
  experimental: 'Experiment',
};

// ─── Editorial Alternating Case Study (for projects with screenshots) ───
function CaseStudyRow({
  project,
  index,
  onSelect,
}: {
  project: Project;
  index: number;
  onSelect: (p: Project) => void;
}) {
  const isReversed = index % 2 === 1;
  const isFeatured = Boolean(project.featured);

  return (
    <motion.article
      className={`case-study ${isReversed ? 'case-study--reversed' : ''} ${
        isFeatured ? 'case-study--featured' : ''
      }`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.5, ease }}
    >
      {/* Screenshot Frame with Editorial Reveal */}
      <motion.div
        className="case-study__media"
        onClick={() => onSelect(project)}
        role="button"
        tabIndex={0}
        aria-label={`Open ${project.title} case study`}
        onKeyDown={(e) => e.key === 'Enter' && onSelect(project)}
        initial={{ opacity: 0, scale: 0.985 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.45, ease }}
      >
        <div className="case-study__browser-bar" aria-hidden="true">
          <div className="case-study__browser-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="case-study__browser-url font-mono">
            {project.liveUrl ? project.liveUrl.replace('https://', '') : `${project.id}.local`}
          </span>
          <span className="case-study__browser-num font-mono">{project.number}</span>
        </div>

        <div className="case-study__img-wrap">
          <img
            src={project.thumbnailUrl}
            alt={`${project.title} application interface`}
            className="case-study__img"
            loading={isFeatured ? 'eager' : 'lazy'}
          />
        </div>
      </motion.div>

      {/* Editorial Copy */}
      <div className="case-study__content">
        <div className="case-study__meta font-mono">
          <span className="case-study__num">{project.number}</span>
          {project.projectType && (
            <span className="case-study__type">
              {project.featured ? <Sparkles size={11} /> : <Users size={11} />}
              {project.projectType}
            </span>
          )}
          <span className="case-study__year">{project.year}</span>
          <span className="case-study__status">{statusLabel[project.status]}</span>
        </div>

        <h3 className="case-study__title">
          <button
            type="button"
            className="case-study__title-btn"
            onClick={() => onSelect(project)}
          >
            {project.title}
          </button>
        </h3>
        <p className="case-study__subtitle">{project.subtitle}</p>

        {project.role && (
          <div className="case-study__role font-mono">Role · {project.role}</div>
        )}

        <p className="case-study__desc">{project.description}</p>

        {project.contributions && project.contributions.length > 0 && (
          <div className="case-study__contrib-box">
            <div className="case-study__contrib-label font-mono">MY CONTRIBUTION</div>
            <ul className="case-study__contrib-list">
              {project.contributions.slice(0, 3).map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="case-study__stack">
          {project.stack.map((tech) => (
            <span key={tech} className="tag">
              {tech}
            </span>
          ))}
        </div>

        <div className="case-study__actions">
          <button
            type="button"
            className="btn btn-primary case-study__btn"
            onClick={() => onSelect(project)}
          >
            Case Study
            <ArrowUpRight size={14} />
          </button>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link case-study__ext"
            >
              <GitBranch size={14} />
              GitHub
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link case-study__ext"
            >
              Live Demo
              <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

// ─── Secondary Architectural Plate (for non-screenshot projects) ───
function ProjectPlate({
  project,
  onSelect,
}: {
  project: Project;
  onSelect: (p: Project) => void;
}) {
  return (
    <motion.article
      className="project-plate"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, ease }}
    >
      <div className="project-plate__header font-mono">
        <span className="project-plate__num">{project.number}</span>
        <span>{project.year}</span>
        <span className="project-plate__status">{statusLabel[project.status]}</span>
      </div>

      <h3 className="project-plate__title">
        <button
          type="button"
          className="case-study__title-btn"
          onClick={() => onSelect(project)}
        >
          {project.title}
        </button>
      </h3>
      <p className="project-plate__subtitle">{project.subtitle}</p>
      <p className="project-plate__desc">{project.description}</p>

      <div className="project-plate__stack">
        {project.stack.map((tech) => (
          <span key={tech} className="tag">
            {tech}
          </span>
        ))}
      </div>

      <div className="project-plate__footer">
        <button
          type="button"
          className="editorial-link"
          onClick={() => onSelect(project)}
        >
          Read Case Study
          <ArrowUpRight size={14} />
        </button>

        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link"
          >
            <GitBranch size={14} />
            GitHub
          </a>
        ) : (
          <span className="project-plate__private font-mono">Research Experiment</span>
        )}
      </div>
    </motion.article>
  );
}

// ─── Detailed Case Study Modal ────────────────────────────────
function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <motion.div
      className="project-modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
    >
      <motion.div
        className="project-modal"
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.28, ease }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} case study`}
      >
        <div className="project-modal__header">
          <div className="project-modal__meta font-mono">
            <span className="project-modal__num">{project.number}</span>
            <span>{project.year}</span>
            <span>·</span>
            <span>{statusLabel[project.status]}</span>
            {project.projectType && (
              <>
                <span>·</span>
                <span className="project-modal__type">{project.projectType}</span>
              </>
            )}
            {project.role && (
              <>
                <span>·</span>
                <span className="project-modal__role">{project.role}</span>
              </>
            )}
          </div>
          <h2 className="project-modal__title">{project.title}</h2>
          <p className="project-modal__subtitle">{project.subtitle}</p>
          <button
            type="button"
            className="project-modal__close"
            onClick={onClose}
            aria-label="Close case study"
          >
            <X size={18} />
          </button>
        </div>

        <div className="project-modal__body">
          {project.thumbnailUrl && (
            <div className="project-modal__preview">
              <img
                src={project.thumbnailUrl}
                alt={`${project.title} application preview`}
              />
            </div>
          )}

          {project.problem && (
            <div className="project-modal__section">
              <h3 className="project-modal__section-title font-mono">THE PROBLEM</h3>
              <p className="project-modal__text">{project.problem}</p>
            </div>
          )}

          <div className="project-modal__section">
            <h3 className="project-modal__section-title font-mono">OVERVIEW</h3>
            <p className="project-modal__text">{project.longDescription}</p>
          </div>

          {project.contributions && project.contributions.length > 0 && (
            <div className="project-modal__section project-modal__contributions">
              <h3 className="project-modal__section-title font-mono">
                MY CONTRIBUTIONS{project.role ? ` — ${project.role.toUpperCase()}` : ''}
              </h3>
              <ul className="project-modal__list">
                {project.contributions.map((item) => (
                  <li key={item}>
                    <ChevronRight size={14} className="project-modal__chevron--accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="project-modal__section">
            <h3 className="project-modal__section-title font-mono">
              {project.projectType === 'Team Project' ? 'KEY FEATURES (TEAM PLATFORM)' : 'KEY FEATURES'}
            </h3>
            <ul className="project-modal__list">
              {project.features.map((feat) => (
                <li key={feat}>
                  <ChevronRight size={14} />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {project.architecture && (
            <div className="project-modal__section">
              <h3 className="project-modal__section-title font-mono">ARCHITECTURE</h3>
              <div className="project-modal__arch">
                <p>{project.architecture}</p>
              </div>
            </div>
          )}

          {project.challenges && project.challenges.length > 0 && (
            <div className="project-modal__section">
              <h3 className="project-modal__section-title font-mono">ENGINEERING CHALLENGES</h3>
              <ul className="project-modal__list">
                {project.challenges.map((c) => (
                  <li key={c}>
                    <ChevronRight size={14} />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.lessons && project.lessons.length > 0 && (
            <div className="project-modal__section">
              <h3 className="project-modal__section-title font-mono">LESSONS LEARNED</h3>
              <ul className="project-modal__list">
                {project.lessons.map((l) => (
                  <li key={l}>
                    <ChevronRight size={14} />
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="project-modal__section">
            <h3 className="project-modal__section-title font-mono">TECH STACK</h3>
            <div className="project-modal__tags">
              {project.stack.map((s) => (
                <span key={s} className="tag">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="project-modal__footer">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              <GitBranch size={15} />
              View on GitHub
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Live Demo
              <ArrowUpRight size={15} />
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Main Projects Section ────────────────────────────────────
export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.category.includes(activeFilter));

  const showcaseProjects = filtered.filter((p) => Boolean(p.thumbnailUrl));
  const archivePlates = filtered.filter((p) => !p.thumbnailUrl);

  return (
    <section id="projects" className="section section--bordered projects">
      <div className="container">
        <div className="projects__header-row">
          <div>
            <motion.div
              className="section-index"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, ease }}
            >
              <span className="section-index__num">02</span>
              <span className="section-index__rule" />
              <span>SELECTED WORK</span>
            </motion.div>

            <motion.h2
              className="section-title projects__headline"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, ease }}
            >
              Case studies in engineering
              <br />
              <span className="projects__headline-muted">&amp; product architecture.</span>
            </motion.h2>
          </div>

          <div className="projects__filters" role="tablist" aria-label="Project categories">
            {filterOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === opt.id}
                className={`projects__filter-btn font-mono ${
                  activeFilter === opt.id ? 'projects__filter-btn--active' : ''
                }`}
                onClick={() => setActiveFilter(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Alternating Featured Case Studies */}
        {showcaseProjects.length > 0 && (
          <div className="projects__showcase">
            {showcaseProjects.map((project, index) => (
              <CaseStudyRow
                key={project.id}
                project={project}
                index={index}
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        )}

        {/* Architectural Index Plates for Backend / ML Projects */}
        {archivePlates.length > 0 && (
          <div className="projects__archive">
            <div className="projects__archive-label font-mono">
              ADDITIONAL SYSTEMS &amp; EXPERIMENTS
            </div>
            <div className="projects__plates-grid">
              {archivePlates.map((project) => (
                <ProjectPlate
                  key={project.id}
                  project={project}
                  onSelect={setSelectedProject}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
