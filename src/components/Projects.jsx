import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaGithub } from 'react-icons/fa';
import './Projects.css';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const projects = [
    {
      title: 'AI Detective Game',
      description:
        'An interactive AI-powered detective game where players solve mysteries using AI-generated clues and logic. Built with modern web technologies and AI APIs.',
      tags: ['React', 'Node.js', 'AI APIs', 'JavaScript'],
      codeLink: 'https://github.com/RaghuNova',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    },
    {
      title: 'Cucumber Disease Detector',
      description:
        'A deep learning project that detects cucumber leaf diseases using CNN models. The model was trained on agricultural datasets and deployed with a web interface.',
      tags: ['Python', 'TensorFlow', 'CNN', 'Flask'],
      codeLink: 'https://github.com/RaghuNova',
      gradient: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
    },
    {
      title: 'Blog Website',
      description:
        'A fullstack blog website where users can read and publish articles. Includes authentication and database integration.',
      tags: ['React', 'Node.js', 'MongoDB', 'JWT'],
      codeLink: 'https://github.com/RaghuNova',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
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
                      href={project.codeLink}
                      className="project-link project-link-github"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaGithub />
                      <span>View on GitHub</span>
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
