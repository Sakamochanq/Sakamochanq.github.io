"use client";

import Boot from "../Boot/Boot";
import Home from "../Home/Home";
import Skill from "../Skill/Skill";
import styles from "./Experience.module.css";

export default function Experience() {
  return (
    <main
      className={styles.stage}
      onContextMenu={(event) => {
        if (event.target instanceof Element && event.target.closest("img, svg")) {
          event.preventDefault();
        }
      }}
    >
      <div className={styles.transitionLayer}>
        <Home />
        <div className={styles.bootCurtain}>
          <Boot />
        </div>
      </div>
      <Skill />
    </main>
  );
}
