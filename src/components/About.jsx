
import { motion, useReducedMotion } from "framer-motion";

export default function About() {
  const reduceMotion = useReducedMotion();

  const highlights = [
    "Python",
    "FastAPI",
    "Flask",
    "ReactJS",
    "Node.js",
    "Express.js",
    "MySQL",
    "MongoDB",
    "SQL",
    "Microsoft Azure",
    "System Design",
    "REST APIs",
    "JWT & RBAC",
    "BFSI Domain",
  ];

  const expertise = [
    {
      icon: "💻",
      title: "Backend Development",
      description:
        "RESTful API development, backend business logic, API integrations and database operations using Python and backend frameworks.",
    },
    {
      icon: "🌐",
      title: "Frontend Development",
      description:
        "Building responsive and user-friendly web applications using ReactJS, with familiarity in Angular and frontend integrations.",
    },
    {
      icon: "🛡️",
      title: "Application Security",
      description:
        "Experience with JWT authentication, Role-Based Access Control (RBAC), OTP validation and application-level encryption.",
    },
    {
      icon: "🏦",
      title: "Digital Banking",
      description:
        "Experience in fund transfers, recurring payments, scheduled transactions, deposit management and banking workflows.",
    },
    {
      icon: "☁️",
      title: "Cloud & System Design",
      description:
        "Knowledge of Microsoft Azure, system design and object-oriented programming principles.",
    },
    {
      icon: "⚙️",
      title: "Production Support",
      description:
        "Investigating application issues, debugging production defects and maintaining reliable digital banking applications.",
    },
  ];

  const achievements = [
    {
      icon: "🎨",
      metric: "23 Banks",
      title: "Dynamic Multi-Bank Theme Management",
      description:
        "Proposed and implemented configurable bank-specific branding for a digital banking platform serving approximately 23 banks.",
      points: [
        "Developed REST APIs for bank-specific theme configuration.",
        "Stored individual bank theme configurations in MongoDB.",
        "Implemented automatic theme retrieval during application initialization.",
        "Improved frontend reusability and maintainability.",
      ],
    },
    {
      icon: "💳",
      metric: "FD & RD",
      title: "End-to-End Deposit Account Creation",
      description:
        "Implemented complete Fixed Deposit and Recurring Deposit account creation workflows.",
      points: [
        "Developed backend business logic for deposit services.",
        "Implemented REST API integrations.",
        "Connected frontend and backend functionalities.",
        "Supported end-to-end digital deposit account creation.",
      ],
    },
  ];

  const certifications = [
    {
      icon: "🏆",
      title: "Python Full Stack Development",
      provider: "Quality Thoughts",
      partner: "Hihub",
      status: "Completed",
    },
    {
      icon: "🐍",
      title: "Fundamentals of Python Programming Language",
      provider: "Infosys Springboard",
      status: "Completed",
    },
    {
      icon: "🗄️",
      title: "Database Management System",
      provider: "Infosys Springboard",
      status: "Completed",
    },
    {
      icon: "☁️",
      title: "Fundamentals of Azure",
      provider: "Infosys Springboard",
      status: "Completed",
    },
    {
      icon: "🌐",
      title: "Microsoft Azure Cloud Services",
      provider: "Infosys Springboard (Planned)",
      status: "Planned",
    },
  ];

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
        staggerChildren: reduceMotion ? 0 : 0.12,
      },
    },
  };

  return (
    <section id="about" className="about-section">
      <div className="about-container">

        {/* SECTION HEADING */}

        <motion.div
          className="about-heading"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <span className="about-eyebrow">
            GET TO KNOW ME
          </span>

          <h2>About Me</h2>

          <div className="about-title-line" />

          <p>
            My professional journey, expertise and achievements
          </p>
        </motion.div>

        {/* PROFESSIONAL SUMMARY */}

        <motion.div
          className="about-summary-card"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="about-card-header">
            <div className="about-icon">👨‍💻</div>

            <div>
              <h3>Professional Overview</h3>
              <span>Python Full Stack Developer</span>
            </div>
          </div>

          <p>
            I am a <strong>Software Engineer</strong> with
            nearly <strong>2 years of professional experience</strong>{" "}
            in the Banking, Financial Services and Insurance
            (BFSI) domain at{" "}
            <strong>Vsoft Technologies Pvt. Ltd.</strong>
          </p>

          <p>
            My professional experience includes{" "}
            <strong>
              REST API development, backend development,
              database management and responsive frontend
              development
            </strong>
            , with a focus on digital banking applications
            and production support.
          </p>

          <p>
            I am skilled in{" "}
            <strong>
              Python, FastAPI, Flask, ReactJS, MySQL and MongoDB
            </strong>
            , with knowledge of Microsoft Azure, System Design
            and object-oriented programming.
          </p>

          <p>
            I have contributed to the{" "}
            <strong>Arya Digital Banking Application</strong>,
            a multi-bank platform providing fund transfers,
            scheduled payments, deposit management, secure
            authentication and administrative operations.
          </p>

          {/* TECHNICAL HIGHLIGHTS */}

          <div className="about-highlights">
            {highlights.map((skill) => (
              <motion.span
                key={skill}
                className="about-skill-tag"
                whileHover={
                  reduceMotion ? {} : { y: -3 }
                }
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* PROFESSIONAL EXPERTISE */}

        <motion.h3
          className="about-subtitle"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          Professional Expertise
        </motion.h3>

        <motion.div
          className="about-expertise-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {expertise.map((item) => (
            <motion.article
              key={item.title}
              className="about-expertise-card"
              variants={fadeUp}
            >
              <div className="about-icon" aria-hidden="true">
                {item.icon}
              </div>

              <h4>{item.title}</h4>

              <p>{item.description}</p>
            </motion.article>
          ))}
        </motion.div>

        {/* PROFESSIONAL ACHIEVEMENTS */}

        <motion.h3
          className="about-subtitle"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          Key Professional Achievements
        </motion.h3>

        <motion.div
          className="about-achievements-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {achievements.map((item) => (
            <motion.article
              key={item.title}
              className="about-achievement-card"
              variants={fadeUp}
            >
              <div className="about-icon" aria-hidden="true">
                {item.icon}
              </div>

              <div className="achievement-metric">
                {item.metric}
              </div>

              <h4>{item.title}</h4>

              <p>{item.description}</p>

              <ul className="achievement-points">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </motion.div>


        {/* EDUCATION & CERTIFICATIONS */}

        <motion.h3
          className="about-subtitle"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          Education & Certifications
        </motion.h3>

        <motion.div
          className="education-certification-card"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >

          {/* ============ LEFT HALF: EDUCATION ============ */}

          <div className="education-left">

            <div className="about-icon">
              🎓
            </div>

            <h3 className="education-column-title">
              Education
            </h3>

            <div className="education-column-line" />

            <div className="education-details">

              <span className="about-category">
                UNDERGRADUATE DEGREE
              </span>

              <h4>
                Bachelor of Technology (B.Tech)
              </h4>

              <p className="education-specialization">
                Computer Science and Engineering
              </p>

              <p className="education-college">
                PACE Institute of Technology and Sciences
              </p>

              <div className="education-graduation">
                📅 Graduation Year: 2024
              </div>

              <span className="education-completed">
                ✓ Degree Completed
              </span>

            </div>

          </div>


          {/* ============ RIGHT HALF: CERTIFICATIONS ============ */}

          <div className="certification-right">

            <div className="about-icon">
              🏆
            </div>

            <h3 className="education-column-title">
              Professional Certifications
            </h3>

            <div className="certification-summary">

              <span className="completed-count">
                {
                  certifications.filter(
                    (cert) => cert.status === "Completed"
                  ).length
                } Completed
              </span>

              <span className="count-separator">•</span>

              <span className="planned-count">
                {
                  certifications.filter(
                    (cert) => cert.status === "Planned"
                  ).length
                } Planned
              </span>

            </div>

            <div className="education-column-line" />

            <motion.div
              className="certificate-list"
              variants={staggerContainer}
            >

              {certifications.map((cert) => (

                <motion.article
                  key={cert.title}
                  className="certificate-list-item"
                  variants={fadeUp}
                >

                  {/* Certificate Icon */}

                  <div className="certificate-item-icon">
                    {cert.icon}
                  </div>

                  {/* Certificate Information */}

                  <div className="certificate-item-content">

                    <h4>{cert.title}</h4>

                    <p className="certificate-provider">
                      {cert.provider}

                      {cert.partner && (
                        <span> • {cert.partner}</span>
                      )}
                    </p>

                    <span
                      className={`certificate-item-status ${cert.status === "Completed"
                          ? "cert-completed"
                          : "cert-planned"
                        }`}
                    >
                      {cert.status === "Completed" ? "✓" : "◷"}
                      {" "}{cert.status}
                    </span>

                  </div>

                </motion.article>

              ))}

            </motion.div>

          </div>

        </motion.div>



      </div>
    </section>
  );
}
