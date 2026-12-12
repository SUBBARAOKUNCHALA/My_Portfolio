
import { motion } from "framer-motion";
import ProfilePic from "../assets/profile4.png";
import HeroNav from "./HeroNav";
import '../App.css'

export default function Hero() {
  const skills = [
    "Python",
    "FastAPI",
    "Flask",
    "ReactJS",
    "MySQL",
    "MongoDB",
    "Azure Cloud",
    "System Design",
  ];

  const stats = [
    { value: "~2 Years", label: "Professional Experience" },
    { value: "23 Banks", label: "Platform Reach" },
    { value: "BFSI", label: "Domain Expertise" },
  ];

  return (
    <section className="portfolio-hero" id="home">

      {/* Background Design */}
      <div className="hero-diagonal" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />

      <div className="hero-container">

        {/* Navigation */}
        <HeroNav />

        <div className="hero-layout">

          {/* Profile Image */}
          <motion.div
            className="hero-profile"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="profile-ring">
              <img
                src={ProfilePic}
                alt="Subbarao Kunchala"
                className="hero-profile-image"
              />
            </div>

            <div className="profile-designation">
              Software Engineer
            </div>

            <div className="profile-location">
              Hyderabad, India
            </div>

            {/* Social Links */}
            <div className="hero-socials">
              <a
                href="https://www.linkedin.com/in/subbarao-kunchala"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>

              <a
                href="https://github.com/SUBBARAOKUNCHALA"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>

              <a href="mailto:subbaraokunchala2811@gmail.com">
                Email
              </a>
            </div>
          </motion.div>

          {/* Professional Summary */}
          <motion.div
            className="hero-content-card"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="hero-intro">
              HELLO, I'M
            </span>

            <h1 className="hero-name">
              Subbarao Kunchala
            </h1>

            <h2 className="hero-role">
              Python Full Stack Developer
            </h2>

            <div className="hero-specialization">
              Software Engineering • BFSI • Digital Banking
            </div>

            <p className="hero-description">
              Junior Software Engineer with nearly{" "}
              <strong>2 years of professional experience</strong>{" "}
              in the Banking, Financial Services and Insurance
              (BFSI) domain.
            </p>

            <p className="hero-description">
              Skilled in building secure and scalable applications
              using <strong>Python, FastAPI, Flask, ReactJS,
              MySQL and MongoDB</strong>, with knowledge of
              Microsoft Azure and System Design.
            </p>

            <p className="hero-description">
              Professional experience in digital banking,
              REST API development, payment scheduling,
              deposit management, JWT authentication,
              RBAC and production support.
            </p>

            {/* Technical Skills */}
            <div className="hero-skills">
              {skills.map((skill, index) => (
                <motion.span
                  key={skill}
                  className="hero-skill"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + index * 0.07 }}
                  whileHover={{ y: -3 }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="hero-actions">
              <a
                href="#projects"
                className="hero-btn hero-btn-primary"
              >
                Explore Projects
              </a>

              <a
                href="#contact"
                className="hero-btn hero-btn-outline"
              >
                Contact Me
              </a>
            </div>
          </motion.div>
        </div>

        {/* Professional Statistics */}
        <motion.div
          className="hero-stats"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {stats.map((stat) => (
            <div className="hero-stat-card" key={stat.label}>
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
