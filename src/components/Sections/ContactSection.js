import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  AiFillGithub,
  AiOutlineMail,
} from "react-icons/ai";
import { FaLinkedinIn, FaMapMarkerAlt } from "react-icons/fa";
import { contactData } from "../../data/portfolioData";

function ContactSection() {
  return (
    <Container fluid className="portfolio-section contact-section" id="contact">
      <Container>
        <Row className="justify-content-center text-center">
          <Col lg={8}>
            <h1 className="project-heading mb-3">
              {contactData.heading.split("Great Together")[0]}
              <strong className="purple">Great Together</strong>
              {contactData.heading.split("Great Together")[1]}
            </h1>
            {contactData.description.map((line, idx) => (
              <p className="contact-copy" key={idx}>
                {line}
              </p>
            ))}
          </Col>
        </Row>

        <Row className="g-4 justify-content-center mt-2">
          <Col sm={6} lg={3}>
            <a
              href={`mailto:${contactData.email}`}
              className="contact-card-link"
            >
              <div className="contact-card">
                <div className="contact-card-icon">
                  <AiOutlineMail />
                </div>
                <h5>Email</h5>
                <p>{contactData.email}</p>
              </div>
            </a>
          </Col>

          <Col sm={6} lg={3}>
            <a
              href={contactData.linkedin}
              target="_blank"
              rel="noreferrer"
              className="contact-card-link"
            >
              <div className="contact-card">
                <div className="contact-card-icon">
                  <FaLinkedinIn />
                </div>
                <h5>LinkedIn</h5>
                <p>Sahil Sigar</p>
              </div>
            </a>
          </Col>

          <Col sm={6} lg={3}>
            <a
              href={contactData.github}
              target="_blank"
              rel="noreferrer"
              className="contact-card-link"
            >
              <div className="contact-card">
                <div className="contact-card-icon">
                  <AiFillGithub />
                </div>
                <h5>GitHub</h5>
                <p>@Sahilsigar23</p>
              </div>
            </a>
          </Col>

          <Col sm={6} lg={3}>
            <div className="contact-card">
              <div className="contact-card-icon">
                <FaMapMarkerAlt />
              </div>
              <h5>Location</h5>
              <p>{contactData.location}</p>
            </div>
          </Col>
        </Row>

        <Row className="justify-content-center text-center mt-5">
          <Col lg={8}>
            <p className="closing-quote">"{contactData.closingLine}"</p>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default ContactSection;
