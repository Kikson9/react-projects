import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const skills = [
  {
    skill: "HTML+CSS",
    level: "advanced",
    color: "#2662EA",
  },
  {
    skill: "JavaScript",
    level: "advanced",
    color: "#EFD81D",
  },
  {
    skill: "Web Design",
    level: "advanced",
    color: "#C3DCAF",
  },
  {
    skill: "Git and GitHub",
    level: "intermediate",
    color: "#E84F33",
  },
  {
    skill: "React",
    level: "advanced",
    color: "#60DAFB",
  },
  {
    skill: "Svelte",
    level: "beginner",
    color: "#FF3B00",
  },
];

function App() {
  return (
    <div className="card">
      <Avatar />
      <div className="data">
        <Intro />
        {/* Should contain one Skill component
        for each web dev skill that you have,
        customized with props */}
        <SkillList />
      </div>
    </div>
  );
}

function Avatar() {
  return (
    <div>
      <img src="./jonas.jpeg" alt="jonas-avatar" className="avatar" />
    </div>
  );
}

function Intro() {
  return (
    <div>
      <h1>Jonas Schmedtmann</h1>
      <p>
        Full-stack web developer and teacher at Udemy. When not coding or
        preparing a course, I like to play board games, to cook (and eat), or to
        just enjoy the Portuguese sun at the beach.
      </p>
    </div>
  );
}

function SkillList() {
  return (
    <li className="skill-list">
      {skills.map((skill) => (
        <Skill skillObj={skill} key={skill.skill} />
      ))}

      {/* <Skill skillName="HTML+CSS" color="blue" emoji="💪" />
      <Skill skillName="JavaScript" color="yellow" emoji="💪" />
      <Skill skillName="Web Design" color="lightgreen" emoji="💪" />
      <Skill skillName="Git and Github" color="red" emoji="👍" />
      <Skill skillName="React" color="skyblue" emoji="💪" />
      <Skill skillName="Svelte" color="orange" emoji="😆" /> */}
    </li>
  );
}

function Skill({ skillObj }) {
  const style = { background: skillObj.color };
  return (
    <ul style={style}>
      <p className="skill">
        {skillObj.skill}
        <LevelEmoji skillLevel={skillObj.level} />
      </p>
    </ul>
  );
}

function LevelEmoji({ skillLevel }) {
  console.log(skillLevel);
  if (skillLevel === "advanced") return <span>💪</span>;
  if (skillLevel === "intermediate") return <span>👍</span>;
  if (skillLevel === "beginner") return <span>😆</span>;
}

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <App />
  </StrictMode>,
);
