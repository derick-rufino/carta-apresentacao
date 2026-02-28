import '../styles/Technologies.css';
import jsIcon from '../assets/brand-javascript.svg';
import reactIcon from '../assets/brand-react.svg';
import nodeIcon from '../assets/terminal.svg';
import expressIcon from '../assets/terminal.svg';
import htmlIcon from '../assets/html.svg';
import cssIcon from '../assets/brand-css3.svg';
import gitIcon from '../assets/brand-git.svg';
import githubIcon from '../assets/brand-github.svg';
import figmaIcon from '../assets/brand-figma.svg';
import expoIcon from '../assets/brand-npm.svg';
import sqlIcon from '../assets/sql.svg';

const technologies = [
  { name: "JavaScript", iconPath: jsIcon },
  { name: "React",       iconPath: reactIcon },
  { name: "Node.js",     iconPath: nodeIcon },
  { name: "Express",     iconPath: expressIcon },
  { name: "HTML",        iconPath: htmlIcon },
  { name: "CSS",         iconPath: cssIcon },
  { name: "Git",         iconPath: gitIcon },
  { name: "GitHub",      iconPath: githubIcon },
  { name: "Figma",       iconPath: figmaIcon },
  { name: "Expo",        iconPath: expoIcon },
  { name: "SQL",         iconPath: sqlIcon },
];

export default function Technologies() {
  return (
    <div className="technologies">
        <h2>Tecnologias e Ferramentas que uso:</h2>
        <div className="technology-list">
            {technologies.map((tech) => (
                <div key={tech.name} className="technology-item">
                    <img src={tech.iconPath} alt={`${tech.name} icon`} className="technology-icon" />
                    <span>{tech.name}</span>
                </div>
            ))}
        </div>
    </div>
  );
}