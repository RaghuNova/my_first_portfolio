import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import './Projects.css';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const projects = [
    {
      title: 'TaskFlow',
      description:
        'A comprehensive task management application featuring user authentication, drag-and-drop functionality, and real-time updates. Built with MERN stack to streamline project workflows and boost team productivity.',
      tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io'],
      demoLink: '#',
      codeLink: '#',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    },
    {
      title: 'DevConnect',
      description:
        'A social platform designed specifically for developers to showcase their work, share code snippets, and connect with peers. Features include customizable profiles, real-time messaging, and collaborative coding spaces.',
      tags: ['React', 'Node.js', 'MongoDB', 'JWT', 'REST API'],
      demoLink: '#',
      codeLink: '#',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    },
    {
      title: 'WeatherLens',
      description:
        'An intuitive weather dashboard that provides location-based forecasts with interactive charts and visualizations. Integrates multiple weather APIs to deliver accurate, real-time meteorological data.',
      tags: ['React', 'Chart.js', 'Weather API', 'Geolocation'],
      demoLink: '#',
      codeLink: '#',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    },
    {
      title: 'CodeVault',
      description:
        'A powerful code snippet manager with syntax highlighting, tagging system, and search capabilities. Organize and retrieve your code snippets efficiently with markdown support and multiple language syntax.',
      tags: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Prism.js'],
      demoLink: '#',
      codeLink: '#',
      gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const projectVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={containerVariants}
        >
          <motion.h2 className="section-title" variants={projectVariants}>
            Featured Projects
          </motion.h2>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                className="project-card"
                variants={projectVariants}
                whileHover={{ y: -12 }}
                transition={{ duration: 0.3 }}
              >
                <div
                  className="project-header"
                  style={{ background: project.gradient }}
                >
                  <div className="project-header-overlay"></div>
                </div>

                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>

                  <div className="project-tags">
                    {project.tags.map((tag, tagIndex) => (
                      <span key={tagIndex} className="project-tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="project-links">
                    <a
                      href={project.demoLink}
                      className="project-link"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="View project demo"
                    >
                      <FaExternalLinkAlt />
                      <span>View Project</span>
                    </a>
                    <a
                      href={project.codeLink}
                      className="project-link"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="View source code"
                    >
                      <FaGithub />
                      <span>Source Code</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
