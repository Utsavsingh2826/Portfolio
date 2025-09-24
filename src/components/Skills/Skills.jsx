import React from "react";
import styles from "./Skills.module.css";
import { 
  SiReact, 
  SiNodedotjs, 
  SiExpress, 
  SiMongodb, 
  SiSocketdotio, 
  SiDocker, 
  SiJavascript, 
  SiHtml5, 
  SiCss3, 
  SiTailwindcss, 
  SiMysql,
  SiOpenai
} from "react-icons/si";
import { 
  FaJava,
  FaPassport 
} from "react-icons/fa";

export const Skills = () => {
  const skills = [
    { name: "React.js", icon: SiReact, color: "#61DAFB" },
    { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
    { name: "Express.js", icon: SiExpress, color: "#000000" },
    { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
    { name: "Socket.IO", icon: SiSocketdotio, color: "#010101" },
    { name: "Docker", icon: SiDocker, color: "#2496ED" },
    { name: "SQL", icon: SiMysql, color: "#4479A1" },
    { name: "Java", icon: FaJava, color: "#ED8B00" },
    { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
    { name: "HTML", icon: SiHtml5, color: "#E34F26" },
    { name: "CSS", icon: SiCss3, color: "#1572B6" },
    { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
    { name: "Passport.js", icon: FaPassport, color: "#34E27A" },
    { name: "Gen AI 🤖", icon: SiOpenai, color: "#412991" }
  ];

  return (
    <section className={styles.container} id="skills">
      <h2 className={styles.title}>Skills</h2>
      <div className={styles.skills}>
        {skills.map((skill, id) => {
          const IconComponent = skill.icon;
          return (
            <div key={id} className={styles.skill}>
              <div className={styles.skillImageContainer}>
                <IconComponent 
                  size={40} 
                  color={skill.color}
                  className={styles.skillIcon}
                />
              </div>
              <p className={styles.skillTitle}>{skill.name}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
