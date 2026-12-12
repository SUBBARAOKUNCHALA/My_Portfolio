
import { motion, useReducedMotion } from "framer-motion";

export default function Skills() {
  const reduceMotion = useReducedMotion();

  // ================= CORE TECHNICAL STACK =================

  const coreSkills = [
    {
      name: "Python",
      icon: "🐍",
      category: "Programming",
    },
    {
      name: "FastAPI",
      icon: "⚡",
      category: "Backend Framework",
    },
    {
      name: "Flask",
      icon: "🧪",
      category: "Backend Framework",
    },
    {
      name: "ReactJS",
      icon: "⚛️",
      category: "Frontend",
    },
    {
      name: "MySQL",
      icon: "🗄️",
      category: "Relational Database",
    },
    {
      name: "MongoDB",
      icon: "🍃",
      category: "NoSQL Database",
    },
    {
      name: "Microsoft Azure",
      icon: "☁️",
      category: "Cloud Knowledge",
    },
    {
      name: "System Design",
      icon: "🏗️",
      category: "Architecture Knowledge",
    },
  ];

  // ================= SKILL CATEGORIES =================

  const skillCategories = [
    {
      icon: "💻",
      title: "Programming Languages",
      description:
        "Programming fundamentals and application development.",
      skills: [
        "Python",
        "SQL",
        "JavaScript (ES6+)",
        "Object-Oriented Programming",
      ],
    },

    {
      icon: "⚙️",
      title: "Backend & API Development",
      description:
        "Backend services, REST APIs and application business logic.",
      skills: [
        "FastAPI",
        "Flask",
        "Node.js",
        "Express.js",
        "RESTful APIs",
        "API Integration",
        "Backend Business Logic",
      ],
    },

    {
      icon: "🌐",
      title: "Frontend Development",
      description:
        "Responsive and reusable user interface development.",
      skills: [
        "ReactJS",
        "Angular (Familiarity)",
        "HTML5",
        "CSS3",
        "Bootstrap",
        "Responsive UI Design",
        "Reusable Components",
      ],
    },

    {
      icon: "🗄️",
      title: "Databases & Data Management",
      description:
        "Relational and NoSQL database operations.",
      skills: [
        "MySQL",
        "MongoDB",
        "SQL Queries",
        "CRUD Operations",
        "Database Management",
        "Data Storage & Retrieval",
        "Application Configuration",
      ],
    },

    {
      icon: "🛡️",
      title: "Security & Authentication",
      description:
        "Secure authentication and authorization workflows.",
      skills: [
        "JWT Authentication",
        "Role-Based Access Control (RBAC)",
        "OTP Validation",
        "Data Encryption",
        "Secure API Integration",
      ],
    },

    {
      icon: "☁️",
      title: "Cloud & System Design",
      description:
        "Cloud fundamentals and software architecture knowledge.",
      note: "Knowledge & Continuous Learning",
      skills: [
        "Microsoft Azure",
        "Azure Fundamentals",
        "Cloud Computing",
        "System Design",
        "Software Architecture Fundamentals",
        "Scalability Concepts",
      ],
    },

    {
      icon: "🛠️",
      title: "Developer Tools & Deployment",
      description:
        "Development, debugging, testing and deployment tools.",
      skills: [
        "Git",
        "GitHub",
        "Postman",
        "VS Code",
        "API Testing",
        "Debugging",
        "Vercel",
        "Render",
      ],
    },

    {
      icon: "🏦",
      title: "Banking & Domain Expertise",
      description:
        "Professional experience in enterprise digital banking.",
      skills: [
        "BFSI Domain",
        "Digital Banking",
        "Payment Systems",
        "Recurring Payments",
        "Payment Scheduling",
        "Fixed Deposits (FD)",
        "Recurring Deposits (RD)",
        "Production Support",
        "Multi-Bank Configuration",
      ],
    },
  ];

  // ================= ANIMATIONS =================

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 35,
    },

    visible: {
      opacity: 1,
      y: 0,

      transition: {
        duration: reduceMotion ? 0 : 0.6,
      },
    },
  };

  const staggerContainer = {
    hidden: {},

    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.1,
      },
    },
  };

  return (
    <section id="skills" className="skills-section">

      <div className="skills-container">

        {/* ================= SECTION HEADING ================= */}

        <motion.div
          className="about-heading"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <span className="about-eyebrow">
            MY TECHNICAL EXPERTISE
          </span>

          <h2>Professional Skill Set</h2>

          <div className="about-title-line" />

          <p>
            Full Stack Development, Cloud Computing
            and System Design
          </p>

        </motion.div>

        {/* ================= CORE TECHNICAL STACK ================= */}

        <motion.div
          className="skills-core-card"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >

          <div className="skills-core-header">

            <div className="about-icon">
              🚀
            </div>

            <div>

              <span className="skills-eyebrow">
                PRIMARY TECHNICAL FOCUS
              </span>

              <h3>Core Technical Stack</h3>

              <p>
                Technologies aligned with my Python
                Full Stack Developer career focus.
              </p>

            </div>

          </div>

          <motion.div
            className="skills-core-grid"
            variants={staggerContainer}
          >

            {coreSkills.map((skill) => (

              <motion.div
                key={skill.name}
                className="skills-core-item"
                variants={fadeUp}
                whileHover={
                  reduceMotion ? {} : { y: -5 }
                }
              >

                <div
                  className="skills-core-icon"
                  aria-hidden="true"
                >
                  {skill.icon}
                </div>

                <h4>{skill.name}</h4>

                <span>{skill.category}</span>

              </motion.div>

            ))}

          </motion.div>

        </motion.div>

        {/* ================= SKILL CATEGORIES HEADING ================= */}

        <motion.h3
          className="skills-subtitle"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          Technical Skills & Expertise
        </motion.h3>

        {/* ================= SKILLS GRID ================= */}

        <motion.div
          className="skills-category-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
        >

          {skillCategories.map((category) => (

            <motion.article
              key={category.title}
              className="skills-category-card"
              variants={fadeUp}
            >

              {/* CATEGORY HEADER */}

              <div className="skills-category-header">

                <div
                  className="skills-category-icon"
                  aria-hidden="true"
                >
                  {category.icon}
                </div>

                <div>

                  <h3>{category.title}</h3>

                  {category.note && (
                    <span className="skills-learning-note">
                      {category.note}
                    </span>
                  )}

                </div>

              </div>

              {/* CATEGORY DESCRIPTION */}

              <p className="skills-category-description">
                {category.description}
              </p>

              <div className="skills-card-divider" />

              {/* SKILL TAGS */}

              <div className="skills-tag-container">

                {category.skills.map((skill) => (

                  <motion.span
                    key={skill}
                    className="skills-tag"
                    whileHover={
                      reduceMotion
                        ? {}
                        : { y: -3, scale: 1.03 }
                    }
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 20,
                    }}
                  >
                    {skill}
                  </motion.span>

                ))}

              </div>

            </motion.article>

          ))}

        </motion.div>

      </div>

    </section>
  );
}
