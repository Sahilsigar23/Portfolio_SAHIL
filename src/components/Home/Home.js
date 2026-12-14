import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import { FaMapMarkerAlt } from "react-icons/fa";
import { AiOutlineDownload, AiOutlineMail, AiOutlineArrowRight } from "react-icons/ai";
import homeLogo from "../../Assets/home-main.svg";
import resumePdf from "../../Assets/SAHIL_Resume.pdf";
import Particle from "../Particle";
import Home2 from "./Home2";
import Type from "./Type";
import ExperienceSection from "../Sections/ExperienceSection";
import Techstack from "../About/Techstack";
import FeaturedProjectsSection from "../Sections/FeaturedProjectsSection";
import AchievementsSection from "../Sections/AchievementsSection";
import EducationSection from "../Sections/EducationSection";
import ContactSection from "../Sections/ContactSection";
import { heroData } from "../../data/portfolioData";

function Home() {
  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section>
      <Container fluid className="home-section" id="home">
        <Particle />
        <Container className="home-content">
          <Row className="align-items-center">
            <Col md={7} className="home-header">
              <div className="availability-badge">
                <span className="availability-dot" />
                {heroData.availability}
              </div>

              <h1 className="heading hero-greeting">
                Hi, I'm{" "}
                <strong className="main-name">{heroData.name}</strong>{" "}
                <span className="wave" role="img" aria-label="wave">
                  👋
                </span>
              </h1>

              <p className="hero-tagline">{heroData.tagline}</p>

              <div className="hero-typewriter">
                <Type />
              </div>

              <div className="hero-summary">
                {heroData.summary.map((line, idx) => (
                  <p key={idx}>{line}</p>
                ))}
              </div>

              <div className="hero-chips">
                {heroData.focusAreas.map((area) => (
                  <span className="hero-chip" key={area}>
                    {area}
                  </span>
                ))}
              </div>

              <div className="hero-location">
                <FaMapMarkerAlt className="purple me-2" />
                <span>{heroData.location}</span>
              </div>

              <div className="hero-actions">
                <Button
                  variant="primary"
                  className="hero-btn"
                  onClick={() => scrollToSection("projects")}
                >
                  View Projects <AiOutlineArrowRight className="ms-1" />
                </Button>

                <Button
                  variant="outline-light"
                  className="hero-btn-outline"
                  href={resumePdf}
                  download="Sahil_Sigar_Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                >
                  <AiOutlineDownload className="me-1" /> Download Resume
                </Button>

                <Button
                  variant="outline-light"
                  className="hero-btn-outline"
                  onClick={() => scrollToSection("contact")}
                >
                  <AiOutlineMail className="me-1" /> Contact Me
                </Button>
              </div>
            </Col>

            <Col md={5} className="hero-illustration-col">
              <img
                src={homeLogo}
                alt="Developer illustration"
                className="img-fluid"
                style={{ maxHeight: "440px" }}
              />
            </Col>
          </Row>
        </Container>
      </Container>

      <Home2 />

      <ExperienceSection />

      <Container fluid className="portfolio-section" id="skills">
        <Container>
          <h1 className="project-heading text-center mb-2">
            Technical <strong className="purple">Skills</strong>
          </h1>
          <p className="section-subtitle text-center mb-5">
            Categorized across languages, full-stack frameworks, databases, GenAI, cloud, and testing.
          </p>
          <Techstack />
        </Container>
      </Container>

      <FeaturedProjectsSection />

      <AchievementsSection />

      <EducationSection />

      <ContactSection />
    </section>
  );
}

export default Home;
