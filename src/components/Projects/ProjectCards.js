import React from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { CgWebsite } from "react-icons/cg";
import { BsGithub } from "react-icons/bs";

function ProjectCards({
  imgPath,
  title,
  description,
  techStack = [],
  highlights = [],
  ghLink,
  demoLink,
}) {
  return (
    <Card className="project-card-view">
      <Card.Img variant="top" src={imgPath} alt={`${title} preview`} />
      <Card.Body className="d-flex flex-column">
        <Card.Title className="project-card-title">{title}</Card.Title>
        <Card.Text className="project-card-desc">{description}</Card.Text>

        {techStack.length > 0 && (
          <div className="project-tag-group">
            {techStack.map((tech) => (
              <span className="project-tech-tag" key={tech}>
                {tech}
              </span>
            ))}
          </div>
        )}

        {highlights.length > 0 && (
          <div className="project-highlight-group">
            {highlights.map((item) => (
              <span className="project-highlight-tag" key={item}>
                {item}
              </span>
            ))}
          </div>
        )}

        <div className="project-card-actions mt-auto pt-3">
          {demoLink && (
            <Button
              variant="primary"
              href={demoLink}
              target="_blank"
              rel="noreferrer"
            >
              <CgWebsite /> &nbsp;Live Demo
            </Button>
          )}
          {ghLink && (
            <Button
              variant="primary"
              href={ghLink}
              target="_blank"
              rel="noreferrer"
              className={demoLink ? "ms-2" : ""}
            >
              <BsGithub /> &nbsp;GitHub
            </Button>
          )}
        </div>
      </Card.Body>
    </Card>
  );
}

export default ProjectCards;
