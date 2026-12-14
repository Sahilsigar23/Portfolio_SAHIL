import React from "react";
import { Container } from "react-bootstrap";
import Particle from "../Particle";
import FeaturedProjectsSection from "../Sections/FeaturedProjectsSection";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <FeaturedProjectsSection />
    </Container>
  );
}

export default Projects;
