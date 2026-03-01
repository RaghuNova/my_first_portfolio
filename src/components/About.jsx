import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import './About.css';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const stats = [
    { value: '2+', label: 'Years Coding' },
    { value: '10+', label: 'Projects Built' },
    { value: '2025', label: 'Freelancing Since' },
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
    hidden: { opacity: 0, y: 30 },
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
    <section id="about" className="about section">
      <div className="container-narrow">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={containerVariants}
        >
          <motion.h2 className="section-title" variants={itemVariants}>
            About Me
          </motion.h2>

          <motion.div className="about-content" variants={itemVariants}>
            <p className="about-text">
              I'm a passionate <strong>Full Stack Developer</strong> currently in my 2nd year
              of pursuing Information Science & Engineering at The National Institute of
              Engineering (NIE), Mysore. My journey into software development began with a
              curiosity about how things work behind the screen, and it has evolved into a
              deep commitment to building meaningful digital experiences.
            </p>
            <p className="about-text">
              I specialize in the <strong>MERN stack</strong>, crafting end-to-end solutions
              that combine intuitive user interfaces with robust backend systems. Whether
              it's architecting RESTful APIs, designing responsive frontends, or optimizing
              database queries, I approach every challenge with attention to detail and a
              focus on clean, maintainable code.
            </p>
            <p className="about-text">
              Beyond coding, I'm constantly exploring emerging technologies, contributing to
              open source projects, and collaborating with fellow developers. I believe in
              learning by building, and each project is an opportunity to push boundaries
              and refine my craft.
            </p>
          </motion.div>

          <motion.div className="stats-grid" variants={itemVariants}>
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="stat-card"
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
