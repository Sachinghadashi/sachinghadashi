import { FaReact, FaJava, FaPython, FaDatabase, FaAndroid, FaNodeJs, FaHtml5, FaCss3 } from "react-icons/fa";
import "./Skills.css";

export default function Skills() {
  const skills = [
    { icon: <FaHtml5 />, title: "Html5" },
    { icon: <FaCss3 />, title: "Css3" },
    { icon: <FaReact />, title: "ReactJS" },
    { icon: <FaNodeJs />, title: "NodeJs" },
    { icon: <FaJava />, title: "Java" },
    { icon: <FaPython />, title: "Python" },
    { icon: <FaDatabase />, title: "MongoDB" },
    { icon: <FaDatabase />, title: "MySQL" },
    { icon: <FaAndroid />, title: "Android" }
  ];

  return (
    <div className="skills">
      <h1>My Skills</h1>
      <div className="grid">
        {skills.map((s) => (
          <div className="card" key={s.title}>
            {s.icon}
            <h3>{s.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}
