import { motion } from "framer-motion";

export default function AIWork() {
 const branches = [
  /* ================= PRODUCTION AI PROJECT ================= */

  {
    title: "AI Chat Application (Frontend)",
    desc: [
      "Developed modern responsive chat UI using React and Framer Motion animations.",
      "Implemented secure authentication flow with JWT token handling.",
      "Built real-time messaging UI with dynamic conversation rendering.",
      "Integrated REST APIs for chat messages and AI responses.",
      "Optimized UI performance and component reusability.",
    ],
    tags: ["React", "Framer Motion", "JWT Auth", "UI/UX", "AI Integration"],
    github: "https://github.com/SUBBARAOKUNCHALA/Ai-Chat-App-Ui/tree/main/client",
  },

  {
    title: "AI Chat Application (Backend)",
    desc: [
      "Built scalable REST APIs using Node.js and Express.js.",
      "Implemented secure JWT authentication and authorization middleware.",
      "Designed MongoDB schemas for chat messages and user management.",
      "Integrated AI response handling APIs.",
      "Optimized database queries for high-volume chat storage.",
    ],
    tags: ["Node.js", "Express", "MongoDB", "JWT", "REST APIs", "AI Backend"],
    github: "https://github.com/SUBBARAOKUNCHALA/Ai-Chat-App-Server",
  },

  /* ================= PRACTICE / LEARNING ================= */

  {
    title: "React Practice & UI Experiments",
    desc: [
      "Built reusable UI components and animations using React & Framer Motion.",
      "Practiced routing, state management, and performance optimization.",
      "Developed dashboards and modern UI patterns.",
    ],
    tags: ["React", "Hooks", "UI Design", "Performance"],
    github: "https://github.com/SUBBARAOKUNCHALA/React_Practice",
  },

  {
    title: "LangChain & AI Workflow Practice",
    desc: [
      "Built AI-powered workflows using LangChain framework.",
      "Practiced prompt engineering and LLM chaining strategies.",
      "Experimented with integrating AI into SaaS-style applications.",
    ],
    tags: ["LangChain", "Prompt Engineering", "LLM", "AI + SaaS"],
    github: "https://github.com/SUBBARAOKUNCHALA/langchain-lessons",
  },

  {
    title: "Python Automation & Backend Practice",
    desc: [
      "Practiced Python fundamentals for automation and backend logic.",
      "Developed scripts and APIs supporting AI workflows.",
      "Explored Python integration with external services and LLM APIs.",
    ],
    tags: ["Python", "APIs", "Automation"],
    github: "https://github.com/SUBBARAOKUNCHALA/Simple_Banking_Python_Script",
  },
];


  return (
    <section id='aiwork'
      style={{
        padding: "100px 20px",
        backgroundColor: "#6366f1",
        color: "#fff",
      }}
    >
      {/* TITLE */}
      <motion.h2
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          fontSize: "2.6rem",
          textAlign: "center",
          fontWeight: 800,
        }}
      >
        AI & Full Stack Engineering Work
      </motion.h2>

      {/* CARDS */}
      <div
        style={{
          maxWidth: "1100px",
          margin: "60px auto 0",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "24px",
        }}
      >
        {branches.map((branch, index) => (
          <motion.div
            key={branch.title}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.15 }}
            whileHover={{ y: -8 }}
            style={{
              background: "#020617",
              borderRadius: "20px",
              padding: "28px",
              boxShadow: "0 25px 60px rgba(15,23,42,0.85)",
              border: "1px solid #1e293b",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <h3
                style={{
                  fontSize: "1.4rem",
                  fontWeight: 700,
                  marginBottom: "12px",
                }}
              >
                {branch.title}
              </h3>

              <ul
                style={{
                  color: "#cbd5f5",
                  lineHeight: 1.8,
                  paddingLeft: "18px",
                  marginBottom: "18px",
                }}
              >
                {branch.desc.map((point, i) => (
                  <li key={i}>✔ {point}</li>
                ))}
              </ul>

              {/* TAGS */}
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "10px",
                  marginBottom: "18px",
                }}
              >
                {branch.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      padding: "8px 14px",
                      borderRadius: "999px",
                      background: "#1e293b",
                      color: "#a5b4fc",
                      fontSize: "0.85rem",
                      border: "1px solid #334155",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* GITHUB LINK */}
            <a
              href={branch.github}
              target="_blank"
              rel="noreferrer"
              style={{
                marginTop: "auto",
                padding: "10px 18px",
                borderRadius: "12px",
                background: "#6366f1",
                color: "#fff",
                textAlign: "center",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              View Repository →
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
