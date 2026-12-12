
import { motion, useReducedMotion } from "framer-motion";

export default function Experience() {
  const reduceMotion = useReducedMotion();

  // ================= EXPERIENCE STATISTICS =================

  const statistics = [
    {
      value: "2 Years",
      label: "Professional Experience",
    },
    {
      value: "23 Banks",
      label: "Approx. Platform Reach",
    },
    {
      value: "BFSI",
      label: "Industry Domain",
    },
  ];

  // ================= ROLES & RESPONSIBILITIES =================

  const responsibilities = [
    {
      icon: "💻",
      title: "Backend Development",
      description:
        "Developed and maintained RESTful APIs, backend business logic and API integrations for enterprise digital banking operations.",
    },
    {
      icon: "🗄️",
      title: "Database Management",
      description:
        "Managed database operations including data storage, retrieval, updates and bank-specific application configurations.",
    },
    {
      icon: "🌐",
      title: "Frontend Development",
      description:
        "Developed responsive frontend features and reusable components to provide a consistent user experience across devices.",
    },
    {
      icon: "🛡️",
      title: "Security & Authentication",
      description:
        "Contributed to secure banking workflows involving JWT authentication, Role-Based Access Control (RBAC), OTP validation and application-level encryption.",
    },
    {
      icon: "💳",
      title: "Payment Systems",
      description:
        "Implemented recurring payment, payment scheduling and future-dated transaction functionalities for digital banking customers.",
    },
    {
      icon: "⚙️",
      title: "Production Support",
      description:
        "Investigated, debugged and resolved production issues to improve application reliability and maintain existing banking functionalities.",
    },
  ];

  // ================= BANKING APPLICATION MODULES =================

  const bankingModules = [
    "NEFT",
    "RTGS",
    "IMPS",
    "Account Transfers",
    "Recurring Payments",
    "Scheduled Transactions",
    "Fixed Deposits",
    "Recurring Deposits",
    "Debit Card Management",
    "ATM PIN Reset",
    "Transaction Reports",
    "Admin & Customer Dashboards",
    "JWT & RBAC",
  ];

  // ================= KEY CONTRIBUTIONS =================

  const contributions = [
    {
      icon: "🎨",
      title: "Dynamic Multi-Bank Theme Management",
      description:
        "Proposed and implemented a configuration-driven branding solution for a digital banking platform serving approximately 23 banks.",
      points: [
        "Developed REST APIs for bank-specific theme configuration.",
        "Stored individual bank theme configurations in MongoDB.",
        "Implemented automatic theme retrieval during application initialization.",
        "Improved frontend reusability and maintainability without maintaining separate applications for each bank.",
      ],
    },
    {
      icon: "🏦",
      title: "End-to-End FD & RD Account Creation",
      description:
        "Implemented complete Fixed Deposit and Recurring Deposit account creation workflows.",
      points: [
        "Developed backend business logic for deposit services.",
        "Implemented REST API integrations for deposit account creation.",
        "Connected frontend and backend functionalities.",
        "Supported end-to-end digital deposit services.",
      ],
    },
  ];

  // ================= PROFESSIONAL SKILLS =================

  const skills = [
    "RESTful APIs",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Angular",
    "Responsive Web Development",
    "JWT Authentication",
    "RBAC",
    "OTP Validation",
    "API Integration",
    "Database Management",
    "Payment Scheduling",
    "Production Support",
    "Digital Banking",
    "BFSI",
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
    <section id="experience" className="experience-section">

      <div className="experience-container">

        {/* ================= SECTION HEADING ================= */}

        <motion.div
          className="about-heading"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <span className="about-eyebrow">
            MY CAREER JOURNEY
          </span>

          <h2>Professional Experience</h2>

          <div className="about-title-line" />

          <p>
            Building secure and scalable enterprise
            banking applications
          </p>
        </motion.div>

        {/* ================= MAIN EXPERIENCE CARD ================= */}

        <motion.article
          className="experience-card"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
        >

          {/* ================= COMPANY HEADER ================= */}

          <div className="experience-company-header">

            <div className="experience-company-icon">
              🏢
            </div>

            <div className="experience-company-info">

              <h3>Vsoft Technologies Pvt. Ltd.</h3>

              <h4>Junior Software Engineer</h4>

              <div className="experience-meta">

                <span>Hyderabad, India</span>

                <span>
                  Present
                </span>

              </div>

            </div>

          </div>

          {/* ================= EXPERIENCE STATISTICS ================= */}

          <div className="experience-stats">

            {statistics.map((stat) => (

              <div
                key={stat.label}
                className="experience-stat"
              >
                <h3>{stat.value}</h3>

                <p>{stat.label}</p>
              </div>

            ))}

          </div>

          {/* ================= ENTERPRISE PROJECT ================= */}

          <div className="experience-project">

            <div className="experience-project-header">

              <div className="about-icon">🏦</div>

              <div>

                <span className="experience-label">
                  ENTERPRISE PROJECT
                </span>

                <h3>
                  Arya Digital Banking Application
                </h3>

              </div>

            </div>

            <p className="experience-project-description">
              A multi-bank digital banking platform providing
              secure banking services, fund transfers,
              scheduled payments, deposit management,
              debit card management, transaction reporting
              and administrative operations.
            </p>

            <p className="experience-project-description">
              The platform supports dedicated administrative
              and customer interfaces with secure authentication,
              authorization and transaction workflows.
            </p>

            <h4 className="experience-module-title">
              Key Application Modules
            </h4>

            <div className="experience-module-tags">

              {bankingModules.map((module) => (

                <span
                  key={module}
                  className="experience-module-tag"
                >
                  {module}
                </span>

              ))}

            </div>

          </div>

          {/* ================= ROLES & RESPONSIBILITIES ================= */}

          <h3 className="experience-subtitle">
            Roles & Responsibilities
          </h3>

          <motion.div
            className="experience-responsibilities-grid"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >

            {responsibilities.map((item) => (

              <motion.article
                key={item.title}
                className="experience-responsibility-card"
                variants={fadeUp}
              >

                <div
                  className="about-icon"
                  aria-hidden="true"
                >
                  {item.icon}
                </div>

                <h4>{item.title}</h4>

                <p>{item.description}</p>

              </motion.article>

            ))}

          </motion.div>

          {/* ================= KEY CONTRIBUTIONS ================= */}

          <h3 className="experience-subtitle">
            Key Professional Contributions
          </h3>

          <motion.div
            className="experience-contributions-grid"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >

            {contributions.map((item) => (

              <motion.article
                key={item.title}
                className="experience-contribution-card"
                variants={fadeUp}
              >

                <div className="about-icon">
                  {item.icon}
                </div>

                <h4>{item.title}</h4>

                <p>{item.description}</p>

                <ul className="experience-contribution-points">

                  {item.points.map((point) => (

                    <li key={point}>
                      {point}
                    </li>

                  ))}

                </ul>

              </motion.article>

            ))}

          </motion.div>

          {/* ================= PROFESSIONAL SKILLS ================= */}

          <h3 className="experience-subtitle">
            Technologies & Professional Skills
          </h3>

          <div className="experience-skill-tags">

            {skills.map((skill) => (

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

        </motion.article>

      </div>

    </section>
  );
}
