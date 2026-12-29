import "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faJava, faDocker, faPython } from "@fortawesome/free-brands-svg-icons";
import Chip from "@mui/material/Chip";
import "../assets/styles/Expertise.scss";

const labelsFirst = [
  "Java",
  "Spring Boot",
  "MongoDB",
  "Maven",
  "Gradle",
  "MySQL",
  "Redis",
  "Kafka",
  "JUnit / Mockito",
  "Postman",
];

const labelsSecond = [
  "Git",
  "GitHub Actions",
  "Docker",
  "AWS",
  "Linux",
  "Nginx",
  "CI/CD",
  "Jenkins",
  "Kubernetes",
];

const labelsThird = [
  "LLM",
  "Generative AI",
  "Python",
  "PyTorch",
  "Machine Learning",
  "Computer Vision",
  "EDA",
];

function Expertise() {
  return (
    <div className="container" id="expertise">
      <div className="skills-container">
        <h1>Expertise</h1>
        <div className="skills-grid">
          <div className="skill">
            <FontAwesomeIcon icon={faJava} size="3x" />
            <h3>Back-end Development</h3>
            <p>
              I build scalable back-end systems with Java and Spring Boot,
              design RESTful APIs, and work with both SQL and NoSQL databases. I
              also do full-stack work with ReactJS, which I picked up more
              recently.
            </p>
            <div className="flex-chips">
              <span className="chip-title">Tech stack:</span>
              {labelsFirst.map((label, index) => (
                <Chip key={index} className="chip" label={label} />
              ))}
            </div>
          </div>

          <div className="skill">
            <FontAwesomeIcon icon={faDocker} size="3x" />
            <h3>DevOps & Automation</h3>
            <p>
              I configure and manage CI/CD pipelines for different environments
              to keep deployment simple and releases consistent and reliable.
              I'm self-taught in AWS, cloud architecture, containerization, and
              Kubernetes fundamentals.
            </p>
            <div className="flex-chips">
              <span className="chip-title">Tech stack:</span>
              {labelsSecond.map((label, index) => (
                <Chip key={index} className="chip" label={label} />
              ))}
            </div>
          </div>

          <div className="skill">
            <FontAwesomeIcon icon={faPython} size="3x" />
            <h3>Enthusiastic Researcher</h3>
            <p>
              I enjoy exploring the latest advances in AI and LLMs, and I have
              hands-on experience with data analysis, model training, and
              evaluation in Python and PyTorch. My research focuses on machine
              learning and computer vision on edge devices, specifically for
              person re-identification (ReID).
            </p>
            <div className="flex-chips">
              <span className="chip-title">Tech stack:</span>
              {labelsThird.map((label, index) => (
                <Chip key={index} className="chip" label={label} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Expertise;
