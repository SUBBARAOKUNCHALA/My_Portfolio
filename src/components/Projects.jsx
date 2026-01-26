import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

// Arya Banking Images
import img1 from "../assets/projectimage1.jpeg";
import img2 from "../assets/projectimage2.jpeg";
import img3 from "../assets/projectimage3.jpeg";
import img4 from "../assets/projectimage4.jpeg";
import img5 from "../assets/projectimage5.jpeg";
import img6 from "../assets/projectimage6.jpeg";
import img7 from "../assets/projectimage7.jpeg";

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null);
    const [previewImage, setPreviewImage] = useState(null);

  const projects = [
  /* ================= ENTERPRISE PROJECT ================= */
  {
    id: 1,
    type: "enterprise",
    title: "Arya Digital Banking Platform",
    tech: "FinTech • Angular • Node.js • Secure Banking Systems",
    desc:
      "Enterprise-grade digital banking platform developed at VSoft Technologies, focused on secure financial workflows, modular architecture, and scalable multi-bank deployment.",
    details: [
      "Implemented dynamic theming and branding configuration for multi-bank deployment",
      "Developed secure authentication flows using JWT and session-based authorization",
      "Built Admin Portal for customer onboarding, role management, and system configuration",
      "Designed User Portal with configurable dashboards, widgets, and account management modules",
      "Integrated NEFT and RTGS fund transfer workflows with validation and transaction tracking",
      "Implemented FD and RD modules with maturity calculation logic and reporting",
      "Developed transaction history and real-time account summary dashboards",
      "Applied Role-Based Access Control (RBAC) for fine-grained feature authorization",
    ],
    images: [img1, img2, img3, img4, img5, img6, img7],
  },

  /* ================= SAAS PROJECT ================= */
  {
    id: 2,
    type: "personal",
    title: "Order Management SaaS Platform",
    tech: "MEAN Stack • SaaS Architecture • Role-Based System",
    desc:
      "Full-stack SaaS platform for managing products, orders, and users with secure authentication, admin dashboards, and scalable backend architecture.",
    details: [
      "Developed modular Angular frontend with clean component-based architecture",
      "Implemented JWT-based authentication and Role-Based Access Control (RBAC)",
      "Built Admin Portal for product creation, updates, and inventory management",
      "Designed order lifecycle management including cart, checkout, and order tracking",
      "Created analytics dashboards with charts for order and revenue insights",
      "Developed secure REST APIs using Node.js and Express.js",
      "Implemented MongoDB data models optimized for scalability",
    ],
    frontendGithub:
      "https://github.com/SUBBARAOKUNCHALA/Order_Management_SaaS_FRONTEND",
    backendGithub:
      "https://github.com/SUBBARAOKUNCHALA/order-management-backend",
    live: "https://order-management-saas-frontend.vercel.app/",
  },

  /* ================= AI PROJECT ================= */
  {
    id: 3,
    type: "personal",
    title: "AI Chat Application Platform",
    tech: "MERN Stack • AI Integration • Secure Messaging",
    desc:
      "AI-powered real-time chat application with secure authentication, encrypted communication, and scalable backend infrastructure.",
    details: [
      "Implemented end-to-end encrypted messaging architecture",
      "Developed responsive chat UI using modern frontend components",
      "Integrated JWT authentication and role-based authorization",
      "Built admin dashboard for monitoring users and system activity",
      "Designed scalable REST APIs for chat message handling",
      "Optimized MongoDB collections for high-volume message storage",
      "Deployed full-stack application using cloud hosting platforms",
    ],
    frontendGithub:
      "https://github.com/SUBBARAOKUNCHALA/Ai-Chat-App-Ui/tree/main/client",
    backendGithub:
      "https://github.com/SUBBARAOKUNCHALA/Ai-Chat-App-Server",
    live: "https://ai-chat-app-kappa-three.vercel.app/",
  },
];

  return (
    <section
      id="projects"
      style={{
        padding: "100px 20px",
        background: "#6366f1",
        minHeight: "100vh",
        color: "#fff",
      }}
    >
      {/* TITLE */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          fontSize: "2.6rem",
          textAlign: "center",
          fontWeight: 800,
        }}
      >
        Featured Projects
      </motion.h2>

      <AnimatePresence mode="wait">
        {/* ================= GRID VIEW ================= */}
        {!activeProject && (
          <motion.div
            key="grid"
            initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
            exit={{ opacity: 0 }}
            style={{
              maxWidth: "1100px",
              margin: "50px auto 0",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "24px",
            }}
          >
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -8 }}
                style={{
                  background: "#020617",
                  borderRadius: "20px",
                  padding: "28px",
                  boxShadow: "0 25px 60px rgba(15,23,42,0.85)",
                  border: "1px solid #1e293b",
                }}
              >
                <h3 style={{ fontSize: "1.4rem", fontWeight: 700 }}>
                  {project.title}
                </h3>

                <p style={{ color: "#38bdf8", margin: "8px 0" }}>
                  {project.tech}
                </p>

                <p style={{ color: "#cbd5f5", lineHeight: 1.7 }}>
                  {project.desc}
                </p>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveProject(project)}
                  style={{
                    marginTop: "22px",
                    padding: "10px 18px",
                    borderRadius: "12px",
                    background: "#6366f1",
                    color: "#fff",
                    border: "none",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  View Details
                </motion.button>
              </motion.div>
            ))}
          </motion.div>
        )}
        

        {/* ================= DETAILS VIEW ================= */}
        {activeProject && (
          <motion.div
            key="details"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            style={{
              maxWidth: "1000px",
              margin: "60px auto 0",
              background: "#020617",
              borderRadius: "24px",
              padding: "40px",
              boxShadow: "0 4px 70px rgba(15,23,42,0.95)",
            }}
          >
            <h3 style={{ fontSize: "2rem", fontWeight: 800 }}>
              {activeProject.title}
            </h3>

            <p style={{ color: "#38bdf8", marginBottom: "18px" }}>
              {activeProject.tech}
            </p>

            <ul style={{ color: "#cbd5f5", lineHeight: 1.9 }}>
              {activeProject.details.map((point, i) => (
                <li key={i}>✔ {point}</li>
              ))}
            </ul>

            {/* ENTERPRISE IMAGE GALLERY */}
            {activeProject.images && (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                  gap: "20px",
                  marginTop: "30px",
                }}
              >
                {activeProject.images.map((img, i) => (
                    <motion.img
                        key={i}
                        src={img}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setPreviewImage(img)}
                        style={{
                            width: "100%",
                            borderRadius: "18px",
                            cursor: "pointer",
                            boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
                        }}
                    />

                ))}
              </div>
              
            )}
            

            {/* LINKS (PERSONAL PROJECT ONLY) */}
            {activeProject.frontendGithub && (
              <div
                style={{
                  display: "flex",
                  gap: "14px",
                  marginTop: "30px",
                  flexWrap: "wrap",
                }}
              >
                <a
                  href={activeProject.frontendGithub}
                  target="_blank"
                  rel="noreferrer"
                  style={linkBtn}
                >
                  Frontend GitHub
                </a>

                <a
                  href={activeProject.backendGithub}
                  target="_blank"
                  rel="noreferrer"
                  style={backendBtn}
                >
                  Backend GitHub
                </a>

                <a
                  href={activeProject.live}
                  target="_blank"
                  rel="noreferrer"
                  style={linkBtn}
                >
                  Live Demo
                </a>
              </div>
            )}

            {/* BACK */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveProject(null)}
              style={{
                marginTop: "40px",
                padding: "10px 22px",
                borderRadius: "14px",
                background: "#1e293b",
                color: "#fff",
                border: "1px solid #334155",
                cursor: "pointer",
              }}
            >
              ← Back to Projects
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
  {previewImage && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => setPreviewImage(null)}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(2,6,23,0.85)",
        backdropFilter: "blur(6px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 999,
      }}
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.85, opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#020617",
          padding: "18px",
          borderRadius: "20px",
          maxWidth: "520px",
          width: "90%",
          boxShadow: "0 40px 100px rgba(0,0,0,0.8)",
          position: "relative",
        }}
      >
        {/* CLOSE BUTTON */}
        <button
          onClick={() => setPreviewImage(null)}
          style={{
            position: "absolute",
            top: "12px",
            right: "12px",
            background: "#1e293b",
            border: "none",
            color: "#fff",
            borderRadius: "50%",
            width: "34px",
            height: "34px",
            cursor: "pointer",
            fontSize: "18px",
          }}
        >
          ✕
        </button>

        {/* IMAGE */}
        <img
          src={previewImage}
          alt="Project Preview"
          style={{
            width: "100%",
            borderRadius: "14px",
          }}
        />
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>

      
    </section>
  );
}

/* ================= BUTTON STYLES ================= */
const linkBtn = {
  padding: "10px 20px",
  borderRadius: "12px",
  background: "#6366f1",
  color: "#fff",
  fontWeight: 600,
  textDecoration: "none",
};

const backendBtn = {
  ...linkBtn,
  background: "#0ea5e9",
};
