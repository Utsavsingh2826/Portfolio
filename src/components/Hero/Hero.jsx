import React from "react";

import styles from "./Hero.module.css";
import { getImageUrl } from "../../utils";

export const Hero = () => {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Hi, I'm Utsav Singh</h1>
        <p className={styles.description}>
          I'm a Full-Stack Developer skilled in React.js, Node.js, Express.js, MongoDB, Redis, Socket.IO, and Gen AI, 
          with experience in real-time applications, REST APIs, automation, and responsive UIs. 
          Passionate about building scalable, AI-driven web solutions with expertise in microservices architecture and Generative AI.
        </p>
        <a href="mailto:utsavsingh2826@gmail.com" className={styles.contactBtn}>
          Contact Me
        </a>
      </div>
      <img
        src={getImageUrl("hero/heroImage.png")}
        alt="Hero image of me"
        className={styles.heroImg}
      />
      <div className={styles.topBlur} />
      <div className={styles.bottomBlur} />
    </section>
  );
};
