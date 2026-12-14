import React from "react";
import { Col, Row } from "react-bootstrap";
import {
  FaCode,
  FaServer,
  FaDatabase,
  FaRobot,
  FaTools,
  FaLaptopCode,
  FaBrain,
  FaProjectDiagram,
  FaSitemap,
  FaSearch,
  FaSyncAlt,
  FaMemory,
} from "react-icons/fa";
import {
  SiCplusplus,
  SiPython,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiRedux,
  SiHtml5,
  SiNodedotjs,
  SiExpress,
  SiFastapi,
  SiSocketdotio,
  SiApachekafka,
  SiJsonwebtokens,
  SiPostgresql,
  SiMongodb,
  SiMysql,
  SiRedis,
  SiFirebase,
  SiGooglecloud,
  SiGoogle,
  SiOpenai,
  SiGithub,
  SiDocker,
  SiGithubactions,
  SiPytest,
  SiVitest,
  SiPostman,
  SiVercel,
} from "react-icons/si";
import { skillCategories } from "../../data/portfolioData";

const categoryIcons = {
  "Programming Languages": <FaCode />,
  "Frontend Development": <FaLaptopCode />,
  "Backend Development": <FaServer />,
  "Databases & Cloud": <FaDatabase />,
  "AI & Generative AI": <FaRobot />,
  "Tools, DevOps & Testing": <FaTools />,
};

const skillIcons = {
  // Programming Languages
  "C++": <SiCplusplus />,
  Python: <SiPython />,
  JavaScript: <SiJavascript />,
  TypeScript: <SiTypescript />,
  SQL: <FaDatabase />,

  // Frontend Development
  "React.js": <SiReact />,
  "Next.js": <SiNextdotjs />,
  "Tailwind CSS": <SiTailwindcss />,
  Zustand: <FaMemory />,
  "Redux Toolkit": <SiRedux />,
  "TanStack Query": <FaSyncAlt />,
  "HTML5 / CSS3": <SiHtml5 />,

  // Backend Development
  "Node.js": <SiNodedotjs />,
  "Express.js": <SiExpress />,
  FastAPI: <SiFastapi />,
  "REST APIs": <FaServer />,
  "Socket.IO": <SiSocketdotio />,
  "Apache Kafka": <SiApachekafka />,
  "JWT Authentication": <SiJsonwebtokens />,

  // Databases & Cloud
  PostgreSQL: <SiPostgresql />,
  MongoDB: <SiMongodb />,
  MySQL: <SiMysql />,
  Redis: <SiRedis />,
  Firebase: <SiFirebase />,
  "Google Cloud Platform (GCP)": <SiGooglecloud />,

  // AI & Generative AI
  "Google Gemini": <SiGoogle />,
  "OpenAI API": <SiOpenai />,
  LangChain: <FaProjectDiagram />,
  LangGraph: <FaSitemap />,
  LlamaIndex: <FaSearch />,
  RAG: <FaBrain />,
  "AI Agents": <FaRobot />,

  // Tools, DevOps & Testing
  "Git & GitHub": <SiGithub />,
  Docker: <SiDocker />,
  "CI/CD": <FaSyncAlt />,
  "GitHub Actions": <SiGithubactions />,
  n8n: <FaProjectDiagram />,
  Pytest: <SiPytest />,
  Vitest: <SiVitest />,
  Postman: <SiPostman />,
  Vercel: <SiVercel />,
};

function Techstack() {
  return (
    <Row className="g-4 justify-content-center" style={{ paddingBottom: "40px" }}>
      {skillCategories.map((group) => (
        <Col
          xs={12}
          md={group.colSpan?.md || 6}
          lg={group.colSpan?.lg || 4}
          key={group.category}
        >
          <div className="skill-category-card">
            <div className="skill-category-header">
              <span className="skill-category-icon" aria-hidden="true">
                {categoryIcons[group.category] || <FaCode />}
              </span>
              <div className="skill-category-title-wrap">
                <h3 className="skill-category-title">{group.category}</h3>
                <span className="skill-category-count">
                  {group.items.length} skills
                </span>
              </div>
            </div>
            <div className="skill-pill-wrap">
              {group.items.map((skill) => (
                <span className="skill-pill" key={skill}>
                  <span className="skill-pill-icon" aria-hidden="true">
                    {skillIcons[skill] || <FaCode />}
                  </span>
                  <span className="skill-pill-label">{skill}</span>
                </span>
              ))}
            </div>
          </div>
        </Col>
      ))}
    </Row>
  );
}

export default Techstack;
