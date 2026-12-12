
import { motion, useReducedMotion } from "framer-motion";

export default function Contact() {
  const reduceMotion = useReducedMotion();

  // ================= CONTACT CONFIGURATION =================

  const email = "subbaraokunchala2811@gmail.com";
  const phone = "+91 8501892849"; // Optional public contact number

  const linkedin = "https://www.linkedin.com/in/subbarao-kunchala";
  const github = "https://github.com/SUBBARAOKUNCHALA";

  // ================= CONTACT DETAILS =================

  const contactDetails = [
    {
      icon: "📧",
      title: "Email Address",
      value: email,
      description: "Professional inquiries",
      href: email.includes("@") ? `mailto:${email}` : "",
      external: false,
    },
    {
      icon: "📱",
      title: "Phone",
      value: phone,
      description: "Direct communication",
      href: phone
        ? `tel:${phone.replace(/\s/g, "")}`
        : "",
      external: false,
    },
    {
      icon: "💼",
      title: "LinkedIn",
      value: "Connect professionally",
      description: "Professional network",
      href: linkedin,
      external: true,
    },
    {
      icon: "💻",
      title: "GitHub",
      value: "Explore my repositories",
      description: "Projects & source code",
      href: github,
      external: true,
    },
  ].filter((contact) => contact.href);

  // ================= PROFESSIONAL INTERESTS =================

  const opportunities = [
    "Python Full Stack Development",
    "Backend & REST API Development",
    "Freelance Projects",
    "Professional Collaboration",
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
        staggerChildren: reduceMotion ? 0 : 0.12,
      },
    },
  };

  // ================= SCROLL TO TOP =================

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <section id="contact" className="contact-section">

      <div className="contact-container">

        {/* ================= SECTION HEADING ================= */}

        <motion.div
          className="about-heading"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >

          <span className="about-eyebrow">
            GET IN TOUCH
          </span>

          <h2>Let's Connect</h2>

          <div className="about-title-line" />

          <p>
            Have an opportunity or a project in mind?
            Let's discuss.
          </p>

        </motion.div>

        {/* ================= CONTACT LAYOUT ================= */}

        <motion.div
          className="contact-layout"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >

          {/* ================= LEFT CONTACT CARD ================= */}

          <motion.article
            className="contact-intro-card"
            variants={fadeUp}
          >

            <div
              className="contact-main-icon"
              aria-hidden="true"
            >
              🤝
            </div>

            <span className="contact-eyebrow">
              PROFESSIONAL COLLABORATION
            </span>

            <h3>
              Let's Build Something
              <span> Great Together.</span>
            </h3>

            <p className="contact-intro-description">
              I'm interested in opportunities involving
              Python Full Stack Development, backend
              engineering, secure REST APIs, cloud
              technologies and scalable application design.
            </p>

            <p className="contact-intro-description">
              Feel free to connect with me to discuss
              professional opportunities, freelance projects
              or technical collaborations.
            </p>

            <div className="contact-card-divider" />

            <h4>Areas of Interest</h4>

            <ul className="contact-opportunities">

              {opportunities.map((opportunity) => (

                <li key={opportunity}>

                  <span
                    className="contact-check"
                    aria-hidden="true"
                  >
                    ✓
                  </span>

                  {opportunity}

                </li>

              ))}

            </ul>

            {email.includes("@") && (

              <motion.a
                href={`mailto:${email}`}
                className="contact-primary-btn"
                whileHover={
                  reduceMotion ? {} : { y: -3 }
                }
                whileTap={
                  reduceMotion ? {} : { scale: 0.97 }
                }
              >

                <span>✉ Send Email</span>

                <span aria-hidden="true">→</span>

              </motion.a>

            )}

          </motion.article>

          {/* ================= RIGHT CONTACT CARDS ================= */}

          <motion.div
            className="contact-details-grid"
            variants={staggerContainer}
          >

            {contactDetails.map((contact) => (

              <motion.a
                key={contact.title}
                href={contact.href}
                target={
                  contact.external ? "_blank" : undefined
                }
                rel={
                  contact.external
                    ? "noopener noreferrer"
                    : undefined
                }
                className="contact-detail-card"
                variants={fadeUp}
                whileHover={
                  reduceMotion ? {} : { y: -4 }
                }
              >

                <div
                  className="contact-detail-icon"
                  aria-hidden="true"
                >
                  {contact.icon}
                </div>

                <div className="contact-detail-content">

                  <span className="contact-detail-label">
                    {contact.title}
                  </span>

                  <h4>{contact.value}</h4>

                  <p>{contact.description}</p>

                </div>

                <span
                  className="contact-arrow"
                  aria-hidden="true"
                >
                  ↗
                </span>

              </motion.a>

            ))}

          </motion.div>

        </motion.div>

        {/* ================= FOOTER ================= */}

        <footer className="portfolio-footer">

          <div className="portfolio-footer-top">

            {/* FOOTER BRAND */}

            <div className="portfolio-footer-brand">

              <h3>Subbarao Kunchala</h3>

              <p>Python Full Stack Developer</p>

              <span>
                Full Stack · Cloud · System Design
              </span>

            </div>

            {/* FOOTER NAVIGATION */}

            <nav
              className="portfolio-footer-nav"
              aria-label="Footer navigation"
            >

              <a href="#about">About</a>

              <a href="#experience">Experience</a>

              <a href="#skills">Skills</a>

              <a href="#projects">Projects</a>

            </nav>

            {/* BACK TO TOP */}

            <motion.button
              type="button"
              className="contact-back-top"
              onClick={scrollToTop}
              whileHover={
                reduceMotion ? {} : { y: -4 }
              }
              aria-label="Scroll back to top"
              title="Back to top"
            >
              ↑
            </motion.button>

          </div>

          <div className="portfolio-footer-divider" />

          <div className="portfolio-footer-bottom">

            <p>
              © {new Date().getFullYear()} Subbarao Kunchala.
              All rights reserved.
            </p>

            <p>
              Built with
              <span> React </span>
              &amp;
              <span> Framer Motion</span>
            </p>

          </div>

        </footer>

      </div>

    </section>
  );
}
