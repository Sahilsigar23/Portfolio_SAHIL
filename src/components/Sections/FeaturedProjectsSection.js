import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "../Projects/ProjectCards";
import { projectsData } from "../../data/portfolioData";
import githubBotImg from "../../Assets/Projects/github-bot.svg";
import watchLensImg from "../../Assets/Projects/watchlens.svg";
import tripManagerImg from "../../Assets/Projects/tripmanager.svg";
import chatAppImg from "../../Assets/Projects/chatapp.svg";

const projectImages = {
  githubBot: githubBotImg,
  watchLens: watchLensImg,
  tripManager: tripManagerImg,
  chatApp: chatAppImg,
};

function FeaturedProjectsSection() {
  return (
    <Container fluid className="portfolio-section" id="projects">
      <Container>
        <h1 className="project-heading text-center mb-2">
          Featured <strong className="purple">Projects</strong>
        </h1>
        <p className="section-subtitle text-center mb-5">
          Full-stack systems, AI automation tools, and real-time web applications.
        </p>

        <Row className="g-4 justify-content-center">
          {projectsData.map((project) => (
            <Col md={6} className="d-flex" key={project.id}>
              <ProjectCard
                imgPath={projectImages[project.imageKey]}
                title={project.title}
                description={project.description}
                techStack={project.techStack}
                highlights={project.highlights}
                ghLink={project.ghLink}
                demoLink={project.demoLink}
              />
            </Col>
          ))}
        </Row>
      </Container>
    </Container>
  );
}

export default FeaturedProjectsSection;
