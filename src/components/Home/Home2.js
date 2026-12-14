import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.svg";
import Tilt from "react-parallax-tilt";
import { aboutData } from "../../data/portfolioData";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row className="align-items-center">
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.4em", textAlign: "left" }}>
              ABOUT <span className="purple">ME</span>
            </h1>
            <div className="home-about-body">
              {aboutData.paragraphs.map((para, idx) => (
                <p key={idx} className="about-paragraph">
                  {para}
                </p>
              ))}
            </div>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="Sahil Sigar avatar" />
            </Tilt>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Home2;
