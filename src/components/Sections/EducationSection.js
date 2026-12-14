import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaGraduationCap } from "react-icons/fa";
import { educationData } from "../../data/portfolioData";

function EducationSection() {
  return (
    <Container fluid className="portfolio-section" id="education">
      <Container>
        <h1 className="project-heading text-center mb-2">
          <strong className="purple">Education</strong>
        </h1>
        <p className="section-subtitle text-center mb-5">
          Academic foundation in Computer Science and Engineering.
        </p>

        <Row className="justify-content-center">
          <Col lg={9}>
            <div className="education-card">
              <div className="education-icon-wrap">
                <FaGraduationCap />
              </div>
              <div className="education-details">
                <h3 className="education-institution">
                  {educationData.institution}
                </h3>
                <p className="education-degree">
                  <span className="purple">{educationData.degree}</span> —{" "}
                  {educationData.branch}
                </p>
                <div className="education-badges">
                  <span className="education-pill">
                    Graduation: {educationData.graduation}
                  </span>
                  <span className="education-pill">
                    CGPA: {educationData.cgpa}
                  </span>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default EducationSection;
