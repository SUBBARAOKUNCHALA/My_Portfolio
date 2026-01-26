import { motion } from "framer-motion";

export default function Experience() {
  return (
    <section id="experience"
      style={{
        padding: "100px 20px",
        //  background: "linear-gradient(135deg, #1e3a8a, #020617)",
        backgroundColor: "#6366f1",
        color: "#fff",
      }}
    >
      {/* SECTION TITLE */}
      <motion.h2
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          fontSize: "2.6rem",
          textAlign: "center",
          fontWeight: 800,
          color: "#ffffffff",
        }}
      >
        Professional Experience
      </motion.h2>

      {/* EXPERIENCE CARD */}
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        style={{
          maxWidth: "950px",
          margin: "50px auto 0",
          background: "#020617",
          borderRadius: "20px",
          padding: "32px",
          boxShadow: "0 25px 60px rgba(15,23,42,0.85)",
          border: "1px solid #1e293b",
        }}
      >
        {/* COMPANY HEADER */}
        <div style={{ marginBottom: "18px" }}>
          <h3
            style={{
              fontSize: "1.5rem",
              fontWeight: 700,
              marginBottom: "4px",
            }}
          >
            VSoft Technologies Pvt. Ltd.
          </h3>

          <p style={{ color: "#38bdf8", marginBottom: "4px" }}>
            Jr. Engineer – Development (MEAN Stack)
          </p>

          <p style={{ color: "#94a3b8", fontSize: "0.95rem" }}>
            Hyderabad, India • Feb 2025 – Present
          </p>
        </div>

        {/* PROJECT INFO */}
        <p
          style={{
            marginBottom: "14px",
            color: "#c7d2fe",
            fontWeight: 600,
          }}
        >
          Project: <span style={{ color: "#818cf8" }}>
            Arya Digital Net Banking Platform (FinTech Domain)
          </span>
        </p>

        {/* RESPONSIBILITIES */}
        <ul
          style={{
            lineHeight: 1.9,
            color: "#cbd5f5",
            paddingLeft: "18px",
          }}
        >
          <li>
            Contributed to the development of <strong>enterprise-level net banking modules</strong>
            including user onboarding, transaction workflows, dashboards, and customer profile management.
          </li>

          <li>
            Implemented <strong>secure authentication and authorization systems</strong> using
            JWT, Angular Guards, HTTP Interceptors, and
            <strong> Role-Based Access Control (RBAC)</strong> to protect sensitive banking data.
          </li>

          <li>
            Designed and developed <strong>scalable RESTful APIs</strong> using
            Node.js and Express.js, with optimized MongoDB schemas for high-volume financial data.
          </li>

          <li>
            Built responsive, reusable, and performance-optimized UI components using
            <strong> Angular, Angular Material, and Bootstrap</strong>.
          </li>

          <li>
            Improved application performance and reliability by optimizing API response handling,
            frontend rendering strategies, and database queries.
          </li>

          <li>
            Actively collaborated with QA engineers, backend teams, and product stakeholders in
            <strong> Agile/Scrum development cycles</strong> to deliver production-ready features.
          </li>
        </ul>


        {/* SKILL TAGS */}
        <div
          style={{
            marginTop: "22px",
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
          }}
        >
          {[
            "MEAN Stack",
            "FinTech",
            "JWT",
            "RBAC",
            "REST APIs",
            "MongoDB",
            "Angular",
            "Node.js",
          ].map((skill) => (
            <span
              key={skill}
              style={{
                padding: "8px 14px",
                borderRadius: "999px",
                background: "#1e293b",
                color: "#a5b4fc",
                fontSize: "0.85rem",
                border: "1px solid #334155",
              }}
            >
              {skill}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
