import styles from "./HeroStyles.module.css";
import heroImg from "../../assets/hero-img.webp";
import sun from "../../assets/sun.svg";
import moon from "../../assets/moon.svg";
import linkedinLight from "../../assets/linkedin-light.svg";
import linkedinDark from "../../assets/linkedin-dark.svg";
import githubLight from "../../assets/github-light.svg";
import githubDark from "../../assets/github-dark.svg";
import CV from "../../assets/cv.pdf";
import { useTheme } from "../common/Theme.Context";
import { useRef } from "react";
import { animateHero, animateThemeIcon, useAnimations } from "../animations/animations";

function Hero() {
  const { theme, toggleTheme } = useTheme();
  const photoRef = useRef(null);
  const nameRef = useRef(null);
  const infoRef = useRef(null);
  const themeButtonRef = useRef(null);

  const themeIcon = theme === "light" ? sun : moon;
  const linkedinIcon = theme === "light" ? linkedinLight : linkedinDark;
  const githubIcon = theme === "light" ? githubLight : githubDark;

  useAnimations(() => {
    animateHero({
      photo: photoRef.current,
      name: nameRef.current,
      details: [...infoRef.current.children].slice(1),
      themeButton: themeButtonRef.current,
    });
  });

  const handleTheme = () => {
    toggleTheme();
    animateThemeIcon(themeButtonRef.current.firstElementChild);
  };

  return (
    <section id="hero" className={styles.container}>
      <div className={styles.colorModeContainer}>
        <img
          ref={photoRef}
          className={styles.hero}
          src={heroImg}
          alt="Samuel Rivero"
        />
        <button
          ref={themeButtonRef}
          type="button"
          className={styles.colorMode}
          onClick={handleTheme}
          aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
        >
          <img src={themeIcon} alt="" />
        </button>
      </div>
      <div ref={infoRef} className={styles.info}>
        <h1 ref={nameRef}>
          Samuel <br />
          Rivero
        </h1>
        <h2>Full Stack Developer</h2>
        <span>
          <a
            href="https://www.linkedin.com/in/rivero-dev/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={linkedinIcon} alt="LinkedIn" />
          </a>
          <a href="https://github.com/SamuelRivero50" target="_blank" rel="noopener noreferrer">
            <img src={githubIcon} alt="GitHub" />
          </a>
        </span>
        <p className={styles.description}>
          Building Full Stack solutions focused on solving real-world problems.
        </p>
        <a href={CV} download="Samuel-Rivero-Resume.pdf" className={styles.resume}>Resume</a>
      </div>
    </section>
  );
}

export default Hero;
