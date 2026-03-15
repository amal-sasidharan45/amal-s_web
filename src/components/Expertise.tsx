import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faReact,
  faNode,
  faJs,
  faHtml5,
  faCss3,
  faSass,
  faGit,
  faDocker,
  faAws,
  faAngular,
} from "@fortawesome/free-brands-svg-icons";
import { faDatabase } from "@fortawesome/free-solid-svg-icons";
import Chip from "@mui/material/Chip";
import "../assets/styles/Expertise.scss";

const techStack = [
  { label: "MongoDB", icon: faDatabase },
  { label: "Express JS", icon: faJs },
  { label: "Angular", icon: faAngular },
  { label: "React", icon: faReact },
  { label: "Node JS", icon: faNode },
  { label: "JavaScript", icon: faJs },
  { label: "HTML5", icon: faHtml5 },
  { label: "CSS3", icon: faCss3 },
  { label: "Git", icon: faGit },
];
function Expertise() {
  return (
    <div className="container-skills" id="expertise">
      <div className="skills-container">
        <h1>Expertise</h1>

        <div className="skills-grid">
          <div className="skill">
            <div className="icons-row">
              <FontAwesomeIcon icon={faAngular} size="3x" />
              <FontAwesomeIcon icon={faReact} size="3x" />
              <FontAwesomeIcon icon={faNode} size="3x" />
            </div>

            <h3>MEARN Stack Development</h3>

            <p>
              I build end to end applications with the MEARN stack, covering
              everything from dynamic frontends in Angular and React to scalable
              backend APIs in Node and Express. I use MongoDB to design fast,
              flexible data layers that power production ready applications.
            </p>

            <div className="flex-chips">
              <span className="chip-title">Tech stack:</span>

              {techStack.map((item, index) => (
                <Chip
                  key={index}
                  className="chip"
                  label={
                    <span>
                      <FontAwesomeIcon
                        icon={item.icon}
                        style={{ marginRight: "6px", color: "black" }}
                      />
                      {item.label}
                    </span>
                  }
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Expertise;
