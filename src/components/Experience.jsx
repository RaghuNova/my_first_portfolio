import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaBriefcase, FaGraduationCap, FaCode } from 'react-icons/fa';
import './Experience.css';

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const timeline = [
    {
      type: 'education',
      icon: <FaGraduationCap />,
      title: 'B.E. Information Science & Engineering',
      organization: 'The National Institute of Engineering (NIE)',
      location: 'Mysore, Karnataka',
      period: '2023 - Present',
      description:
        'Currently in my 2nd year, maintaining strong academic performance while actively participating in coding clubs and technical events. Focused on software engineering, data structures, algorithms, and full-stack development.',
      highlights: [
        'Active member of the college coding club',
        'Participated in multiple hackathons',
        'Core team member of technical symposium',
      ],
    },
    {
      type: 'experience',
      icon: <FaBriefcase />,
      title: 'Freelance Web Developer',
      organization: 'Self-Employed',
      location: 'Remote',
      period: '2023 - Present',
      description:
        'Building custom web solutions for small businesses and startups. Specialized in creating responsive, performant websites and web applications using modern technologies.',
      highlights: [
        'Delivered 5+ successful projects',
        'Maintained 100% client satisfaction rate',
        'Specialized in MERN stack development',
      ],
    },
    {
      type: 'experience',
      icon: <FaCode />,
      title: 'Open Source Contributor',
      organization: 'GitHub Community',
      location: 'Remote',
      period: '2022 - Present',
      description:
        'Contributing to open source projects focused on web development tools and educational resources. Collaborating with developers worldwide to build better software.',
      highlights: [
        'Contributed to 10+ repositories',
        'Improved documentation and bug fixes',
        'Active participant in code reviews',
      ],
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

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section id="experience" className="experience section">
      <div className="container-narrow">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={containerVariants}
        >
          <motion.h2 className="section-title" variants={itemVariants}>
            Experience & Education
          </motion.h2>

          <div className="timeline">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                className="timeline-item"
                variants={itemVariants}
              >
                <div className="timeline-marker">
                  <div className={`timeline-icon ${item.type}`}>
                    {item.icon}
                  </div>
                  {index !== timeline.length - 1 && (
                    <div className="timeline-line"></div>
                  )}
                </div>

                <motion.div
                  className="timeline-content"
                  whileHover={{ x: 8 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="timeline-period">{item.period}</div>
                  <h3 className="timeline-title">{item.title}</h3>
                  <div className="timeline-organization">
                    {item.organization} • {item.location}
                  </div>
                  <p className="timeline-description">{item.description}</p>
                  <ul className="timeline-highlights">
                    {item.highlights.map((highlight, hIndex) => (
                      <li key={hIndex}>{highlight}</li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
