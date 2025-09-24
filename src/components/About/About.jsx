import React from "react";

import styles from "./About.module.css";
import { getImageUrl } from "../../utils";

export const About = () => {
  return (
    <section className={styles.container} id="about">
      <h2 className={styles.title}>About</h2>
      <div className={styles.content}>
        <img
          src={getImageUrl("about/aboutImage.png")}
          alt="Me sitting with a laptop"
          className={styles.aboutImage}
        />
        <ul className={styles.aboutItems}>
          <li className={styles.aboutItem}>
            <img src={getImageUrl("about/cursorIcon.png")} alt="Frontend icon" />
            <div className={styles.aboutItemText}>
              <h3>Full-Stack Developer</h3>
              <p>
                Skilled in React.js, Node.js, Express.js, MongoDB, Redis, and Socket.IO. 
                Building responsive UIs and scalable backend systems with real-time capabilities and live communication.
              </p>
            </div>
          </li>
          <li className={styles.aboutItem}>
            <img src={getImageUrl("about/serverIcon.png")} alt="Backend icon" />
            <div className={styles.aboutItemText}>
              <h3>Gen AI & Automation</h3>
              <p>
                Experienced in Generative AI, AI-driven web solutions, automation systems, 
                and implementing intelligent features using modern APIs, microservices, and AI models.
              </p>
            </div>
          </li>
          <li className={styles.aboutItem}>
            <img src={getImageUrl("about/uiIcon.png")} alt="Collaboration icon" />
            <div className={styles.aboutItemText}>
              <h3>Real-Time Collaboration</h3>
              <p>
                Expert in building real-time applications with Socket.IO, 
                live collaboration features, and distributed system architecture.
              </p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
};
