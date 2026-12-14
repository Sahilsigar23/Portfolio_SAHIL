import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { achievementsData } from "../../data/portfolioData";

function AchievementsSection() {
  return (
    <Container fluid className="portfolio-section" id="achievements">
      <Container>
        <h1 className="project-heading text-center mb-2">
          Key <strong className="purple">Achievements</strong>
        </h1>
        <p className="section-subtitle text-center mb-5">
          Problem solving, competitive programming, and hackathon milestones.
        </p>

        <Row className="g-4 justify-content-center">
          {achievementsData.map((item, idx) => (
            <Col sm={6} lg={3} key={idx}>
              <div className="achievement-card">
                <div className="achievement-metric">{item.metric}</div>
                <h4 className="achievement-title">{item.title}</h4>
                <p className="achievement-subtitle">{item.subtitle}</p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </Container>
  );
}

export default AchievementsSection;
