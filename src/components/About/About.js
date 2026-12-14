import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Particle from "../Particle";
import Techstack from "./Techstack";
import Aboutcard from "./AboutCard";
import laptopImg from "../../Assets/about.png";
import ExperienceSection from "../Sections/ExperienceSection";
import AchievementsSection from "../Sections/AchievementsSection";
import EducationSection from "../Sections/EducationSection";

function About() {
  return (
    <>
      <Particle />
      <Container fluid className="about-section">
        <Container>
          <Row style={{ justifyContent: "center", padding: "10px" }}>
            <Col
              md={7}
              style={{
                justifyContent: "center",
                paddingTop: "30px",
                paddingBottom: "50px",
              }}
            >
              <h1 style={{ fontSize: "2.1em", paddingBottom: "20px" }}>
                Know Who <strong className="purple">I'M</strong>
              </h1>
              <Aboutcard />
            </Col>
            <Col
              md={5}
              style={{ paddingTop: "80px", paddingBottom: "50px" }}
              className="about-img"
            >
              <img src={laptopImg} alt="about" className="img-fluid" />
            </Col>
          </Row>

          <ExperienceSection />

          <h1 className="project-heading text-center mb-2 mt-4">
            Technical <strong className="purple">Skills</strong>
          </h1>
          <p className="section-subtitle text-center mb-5">
            Organized across languages, frameworks, AI tooling, cloud, and testing.
          </p>
          <Techstack />

          <AchievementsSection />
          <EducationSection />
        </Container>
      </Container>
    </>
  );
}

export default About;
