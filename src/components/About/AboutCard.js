import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";
import { aboutData, contactData } from "../../data/portfolioData";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          {aboutData.paragraphs.map((para, idx) => (
            <p key={idx} style={{ textAlign: "left", marginBottom: "14px" }}>
              {para}
            </p>
          ))}

          <ul className="mt-3">
            <li className="about-activity">
              <ImPointRight /> Solving Data Structures & Algorithms problems
            </li>
            <li className="about-activity">
              <ImPointRight /> Building scalable backend & AI systems
            </li>
            <li className="about-activity">
              <ImPointRight /> Exploring new developer tools and architectures
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)", marginTop: "18px" }}>
            "{contactData.closingLine}"
          </p>
          <footer className="blockquote-footer">Sahil Sigar</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
