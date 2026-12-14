import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { experienceData } from "../../data/portfolioData";

function ExperienceSection() {
  return (
    <Container fluid className="portfolio-section" id="experience">
      <Container>
        <h1 className="project-heading text-center mb-2">
          Work <strong className="purple">Experience</strong>
        </h1>
        <p className="section-subtitle text-center mb-5">
          Building production-grade platforms, APIs, and AI-powered workflows.
        </p>

        <Row className="justify-content-center">
          <Col lg={10}>
            <div className="experience-timeline">
              {experienceData.map((exp, idx) => (
                <div className="experience-card" key={idx}>
                  <div className="experience-header">
                    <div>
                      <h3 className="experience-role">{exp.role}</h3>
                      <div className="experience-company purple">
                        {exp.company}
                      </div>
                    </div>
                    <div className="experience-meta">
                      <span className="experience-badge">
                        {exp.period} | {exp.location}
                      </span>
                    </div>
                  </div>
                  <ul className="experience-list">
                    {exp.highlights.map((item, hIdx) => (
                      <li key={hIdx}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default ExperienceSection;
