
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import { useState, useEffect } from "react";

// Arya Digital Banking Images
import img1 from "../assets/projectimage1.jpeg";
import img2 from "../assets/projectimage2.jpeg";
import img3 from "../assets/projectimage3.jpeg";
import img4 from "../assets/projectimage4.jpeg";
import img5 from "../assets/projectimage5.jpeg";
import img6 from "../assets/projectimage6.jpeg";
import img7 from "../assets/projectimage7.jpeg";

// ================= PROJECT DATA =================

const projects = [
  // ================= PROJECT 1 =================

  {
    id: 1,
    type: "Enterprise Project",
    icon: "🏦",
    title: "Arya Digital Banking Application",
    company: "VSoft Technologies Pvt. Ltd.",

    tech: [
      "Angular",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "JWT",
      "RBAC",
    ],

    desc:
      "Enterprise-grade digital banking application serving approximately 23 banks, providing secure financial transactions, deposit management, payment scheduling and multi-bank configuration.",

    highlights: [
      "23 Banks",
      "Digital Banking",
      "BFSI",
      "Secure Transactions",
    ],

    details: [
      "Implemented dynamic bank-specific theming and branding using REST APIs and MongoDB configurations.",

      "Developed secure authentication and authorization workflows using JWT, RBAC, OTP validation and encryption.",

      "Contributed to administrative and customer banking portals with configurable dashboards.",

      "Integrated NEFT, RTGS, IMPS and account transfer functionalities.",

      "Implemented recurring payments and future-dated transaction workflows.",

      "Developed end-to-end Fixed Deposit (FD) and Recurring Deposit (RD) account creation functionalities.",

      "Contributed to debit card management, ATM PIN reset and transaction reporting modules.",

      "Developed backend business logic, API integrations and database operations.",

      "Investigated and resolved production issues to improve application reliability.",
    ],

    achievements: [
      {
        title: "Dynamic Multi-Bank Configuration",
        description:
          "Implemented configuration-driven branding for approximately 23 banks, reducing the need for bank-specific frontend code changes.",
      },
      {
        title: "End-to-End Deposit Services",
        description:
          "Implemented complete FD and RD account creation workflows, including backend business logic and frontend integration.",
      },
    ],

    images: [
      img1,
      img2,
      img3,
      img4,
      img5,
      img6,
      img7,
    ],
  },

  // ================= PROJECT 2 =================

  {
    id: 2,
    type: "Freelance Project",
    icon: "🔐",
    title: "Freelance Full Stack Application",

    tech: [
      "Full Stack Development",
      "OAuth",
      "Rate Limiting",
      "REST APIs",
      "API Security",
    ],

    desc:
      "A full-stack freelance application developed with a focus on secure authentication, API protection and end-to-end application development.",

    highlights: [
      "OAuth",
      "Rate Limiting",
      "API Security",
      "End-to-End Development",
    ],

    details: [
      "Developed an end-to-end full-stack application.",

      "Implemented OAuth-based authentication and authorization workflows.",

      "Integrated authentication flows with frontend and backend application components.",

      "Implemented rate limiting to control incoming API requests and protect backend resources.",

      "Integrated API security mechanisms into the application architecture.",

      "Connected frontend application workflows with backend services.",
    ],

    achievements: [
      {
        title: "End-to-End OAuth Integration",
        description:
          "Integrated OAuth-based authentication across the application to support secure user access.",
      },
      {
        title: "API Rate Limiting",
        description:
          "Implemented request rate limiting to manage excessive API traffic and improve backend resource protection.",
      },
    ],

    // Add actual URLs when available.

    frontendGithub: "",
    backendGithub: "",
    live: "",
  },

  // ================= PROJECT 3 =================

  {
    id: 3,
    type: "Personal Project",
    icon: "🛒",
    title: "Order Management SaaS Platform",

    tech: [
      "Angular",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "RBAC",
    ],

    desc:
      "A full-stack SaaS application for managing products, inventory, users and the complete order lifecycle with secure authentication and administrative dashboards.",

    highlights: [
      "SaaS Architecture",
      "Order Management",
      "Admin Dashboard",
      "RBAC",
    ],

    details: [
      "Developed a modular Angular frontend using reusable components.",

      "Implemented JWT-based authentication and Role-Based Access Control (RBAC).",

      "Developed an Admin Portal for product creation, updates and inventory management.",

      "Implemented order lifecycle management including cart, checkout and order tracking.",

      "Created analytics dashboards for order and revenue insights.",

      "Developed RESTful APIs using Node.js and Express.js.",

      "Implemented MongoDB data models for product, user and order management.",
    ],

    achievements: [
      {
        title: "Complete Order Lifecycle",
        description:
          "Implemented product selection, cart management, checkout and order tracking workflows.",
      },
      {
        title: "Role-Based Administration",
        description:
          "Developed administrative functionality for managing products, inventory and application users.",
      },
    ],

    frontendGithub:
      "https://github.com/SUBBARAOKUNCHALA/Order_Management_SaaS_FRONTEND",

    backendGithub:
      "https://github.com/SUBBARAOKUNCHALA/order-management-backend",

    live:
      "https://order-management-saas-frontend.vercel.app/",
  },
];

// ================= PROJECT COMPONENT =================

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);

  const reduceMotion = useReducedMotion();

  // Close image preview using Escape key

  useEffect(() => {
    if (!previewImage) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setPreviewImage(null);
      }
    };

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);

      document.body.style.overflow = previousOverflow;
    };
  }, [previewImage]);

  // ================= ANIMATIONS =================

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 30,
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

  // ================= PROJECT NAVIGATION =================

  const scrollToProjects = () => {
    document
      .getElementById("projects")
      ?.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
  };

  const handleViewProject = (project) => {
    setActiveProject(project);
    scrollToProjects();
  };

  const handleBack = () => {
    setActiveProject(null);
    setPreviewImage(null);
    scrollToProjects();
  };

  return (
    <section id="projects" className="projects-section">

      <div className="projects-container">

        {/* ================= SECTION HEADING ================= */}

        <motion.div
          className="about-heading"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <span className="about-eyebrow">
            MY PROFESSIONAL WORK
          </span>

          <h2>Featured Projects</h2>

          <div className="about-title-line" />

          <p>
            Enterprise Applications, Freelance Development
            and Personal Projects
          </p>
        </motion.div>

        <AnimatePresence mode="wait">

          {/* ================= PROJECT GRID ================= */}

          {!activeProject ? (

            <motion.div
              key="project-grid"
              className="projects-grid"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0 }}
            >

              {projects.map((project) => (

                <motion.article
                  key={project.id}
                  className="portfolio-project-card"
                  variants={fadeUp}
                  whileHover={
                    reduceMotion ? {} : { y: -6 }
                  }
                >

                  {/* PROJECT HEADER */}

                  <div className="project-card-top">

                    <div
                      className="project-card-icon"
                      aria-hidden="true"
                    >
                      {project.icon}
                    </div>

                    <span className="project-number">
                      {String(project.id).padStart(2, "0")}
                    </span>

                  </div>

                  {/* PROJECT TYPE */}

                  <span className="project-type">
                    {project.type}
                  </span>

                  <h3>{project.title}</h3>

                  {project.company && (
                    <p className="project-company">
                      {project.company}
                    </p>
                  )}

                  <p className="project-description">
                    {project.desc}
                  </p>

                  {/* PROJECT HIGHLIGHTS */}

                  <div className="project-highlights">

                    {project.highlights.map((item) => (

                      <span
                        key={item}
                        className="project-highlight"
                      >
                        {item}
                      </span>

                    ))}

                  </div>

                  {/* PROJECT ACTION */}

                  <div className="project-card-footer">

                    <motion.button
                      type="button"
                      className="project-view-btn"
                      whileTap={
                        reduceMotion ? {} : { scale: 0.97 }
                      }
                      onClick={() =>
                        handleViewProject(project)
                      }
                    >
                      View Details
                      <span aria-hidden="true">→</span>
                    </motion.button>

                  </div>

                </motion.article>

              ))}

            </motion.div>

          ) : (

            /* ================= PROJECT DETAILS ================= */

            <motion.article
              key={`project-${activeProject.id}`}
              className="project-details-card"
              initial={{
                opacity: 0,
                y: reduceMotion ? 0 : 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{ opacity: 0 }}
            >

              {/* BACK BUTTON */}

              <button
                type="button"
                className="project-back-btn"
                onClick={handleBack}
              >
                ← Back to Projects
              </button>

              {/* PROJECT HEADER */}

              <div className="project-details-header">

                <div className="project-card-icon">
                  {activeProject.icon}
                </div>

                <div>

                  <span className="project-type">
                    {activeProject.type}
                  </span>

                  <h3>{activeProject.title}</h3>

                  {activeProject.company && (
                    <p className="project-company">
                      {activeProject.company}
                    </p>
                  )}

                </div>

              </div>

              <p className="project-details-description">
                {activeProject.desc}
              </p>

              {/* TECHNOLOGY STACK */}

              <h4 className="project-subtitle">
                Technology Stack
              </h4>

              <div className="project-tech-stack">

                {activeProject.tech.map((tech) => (

                  <span
                    key={tech}
                    className="project-highlight"
                  >
                    {tech}
                  </span>

                ))}

              </div>

              {/* PROJECT FEATURES */}

              <h4 className="project-subtitle">
                Key Features & Responsibilities
              </h4>

              <ul className="project-feature-list">

                {activeProject.details.map((point) => (

                  <li key={point}>

                    <span
                      className="project-check"
                      aria-hidden="true"
                    >
                      ✓
                    </span>

                    <span>{point}</span>

                  </li>

                ))}

              </ul>

              {/* TECHNICAL ACHIEVEMENTS */}

              <h4 className="project-subtitle">
                Key Technical Contributions
              </h4>

              <div className="project-achievements-grid">

                {activeProject.achievements.map((item) => (

                  <div
                    key={item.title}
                    className="project-achievement-card"
                  >

                    <span
                      className="project-achievement-icon"
                      aria-hidden="true"
                    >
                      ✦
                    </span>

                    <h5>{item.title}</h5>

                    <p>{item.description}</p>

                  </div>

                ))}

              </div>

              {/* ================= PROJECT GALLERY ================= */}

              {activeProject.images?.length > 0 && (

                <>

                  <h4 className="project-subtitle">
                    Application Screenshots
                  </h4>

                  <p className="project-gallery-caption">
                    Select an image to view it in full size.
                  </p>

                  <div className="project-gallery">

                    {activeProject.images.map((img, index) => (

                      <motion.button
                        type="button"
                        key={img}
                        className="project-gallery-item"
                        whileHover={
                          reduceMotion ? {} : { y: -4 }
                        }
                        onClick={() => setPreviewImage(img)}
                        aria-label={`View screenshot ${index + 1}`}
                      >

                        <img
                          src={img}
                          alt={`${activeProject.title} screenshot ${index + 1}`}
                          loading="lazy"
                        />

                        <span className="project-gallery-overlay">
                          View Screenshot ↗
                        </span>

                      </motion.button>

                    ))}

                  </div>

                </>

              )}

              {/* ================= PROJECT LINKS ================= */}

              {(activeProject.frontendGithub ||
                activeProject.backendGithub ||
                activeProject.live) && (

                <>

                  <h4 className="project-subtitle">
                    Explore Project
                  </h4>

                  <div className="project-links">

                    {activeProject.frontendGithub && (

                      <a
                        href={activeProject.frontendGithub}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link-btn"
                      >
                        Frontend GitHub ↗
                      </a>

                    )}

                    {activeProject.backendGithub && (

                      <a
                        href={activeProject.backendGithub}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link-btn"
                      >
                        Backend GitHub ↗
                      </a>

                    )}

                    {activeProject.live && (

                      <a
                        href={activeProject.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link-btn project-live-btn"
                      >
                        Live Demo ↗
                      </a>

                    )}

                  </div>

                </>

              )}

            </motion.article>

          )}

        </AnimatePresence>

      </div>

      {/* ================= IMAGE PREVIEW ================= */}

      <AnimatePresence>

        {previewImage && (

          <motion.div
            className="project-preview-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewImage(null)}
          >

            <motion.div
              className="project-preview-modal"
              role="dialog"
              aria-modal="true"
              aria-label="Project screenshot preview"
              initial={{
                scale: reduceMotion ? 1 : 0.92,
                opacity: 0,
              }}
              animate={{
                scale: 1,
                opacity: 1,
              }}
              exit={{ opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
            >

              <button
                type="button"
                className="project-preview-close"
                onClick={() => setPreviewImage(null)}
                aria-label="Close image preview"
                autoFocus
              >
                ✕
              </button>

              <img
                src={previewImage}
                alt="Expanded project screenshot"
              />

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>

    </section>
  );
}
