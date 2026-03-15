import React, { useEffect, useRef, useState } from 'react';
import prj1 from '../assets/thumb/thumb1.png';
import prj2 from '../assets/thumb/thumb2.png';
import prj3 from '../assets/thumb/thumb3.png';
import '../assets/styles/Project.scss';

const projects = [
  {
    id: '01',
    title: 'Make My Meals',
    tag: 'AI · React',
    description:
      'An intelligent meal planner powered by OpenAI GPT-4 that suggests personalized recipes based on ingredients you already have. Built with React and integrated AI for a seamless, smart cooking experience.',
    image: prj1,
    link: 'https://make-my-meal-x5jx.vercel.app/',
  },
  {
    id: '02',
    title: 'Aqua Abode',
    tag: 'Booking · Kerala · Web',
    description:
      'A premium houseboat booking platform on the scenic backwaters of Kerala. Aqua Abode allows travelers to browse, filter, and reserve houseboats with real-time availability, curated itineraries, and an intuitive, seamless interface.',
    image: prj3,
    link: 'https://www.linkedin.com/posts/amal-m-2a1b6425a_meanstack-webdevelopment-angular-ugcPost-7295831600863293441-Fzt2?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD_jJpkB8ONeZlpeCCiURVNvy1w_K8K5GHM',
  },
  {
    id: '03',
    title: 'PostGram',
    tag: 'Social · MEAN · Web',
    description:
      'A full-stack, Instagram-inspired social media web app. Users can post photos, like and comment in real time, and explore a personalized feed — all powered by NodeJS and Angular for a responsive, dynamic experience.',
    image: prj2,
    link: 'https://www.linkedin.com/posts/amal-m-2a1b6425a_meanstack-webdevelopment-angular-activity-7297619752766554112-Kupk?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD_jJpkB8ONeZlpeCCiURVNvy1w_K8K5GHM',
  },
];

function Project() {
  const [visible, setVisible] = useState<Set<number>>(new Set());
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers = refs.current.map((el, i) => {
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisible((prev) => new Set(Array.from(prev).concat(i)));
            obs.disconnect();
          }
        },
        { threshold: 0.15 }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, []);

  return (
    <section className="projects-section" id="projects">
      <div className="projects-inner">
        <div className="projects-header">
          <span className="projects-eyebrow">Selected Work</span>
          <h1 className="projects-title">Personal Projects</h1>
          <div className="projects-title-line" />
        </div>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <div
              key={project.id}
              className={`project-card${visible.has(i) ? ' visible' : ''}`}
              ref={(el) => { refs.current[i] = el; }}
              style={{ transitionDelay: `${i * 0.12}s` }}
            >
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="project-image-link"
              >
                <div className="project-image-wrap">
                  <img src={project.image} alt={project.title} className="project-image" />
                  <div className="project-image-overlay">
                    <span className="project-visit">View Project ↗</span>
                  </div>
                </div>
              </a>

              <div className="project-body">
                <div className="project-meta">
                  <span className="project-index">{project.id}</span>
                  <span className="project-tag">{project.tag}</span>
                </div>
                <a href={project.link} target="_blank" rel="noreferrer" className="project-title-link">
                  <h2 className="project-name">{project.title}</h2>
                </a>
                <p className="project-desc">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Project;
