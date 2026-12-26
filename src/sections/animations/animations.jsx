import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

// Runs a component's animations and undoes only those when it unmounts.
// The setup gets { reduceMotion }, true when the visitor asked for less motion.
export const useAnimations = (setup) => {
  const setupRef = useRef(setup);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        reduceMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => setupRef.current(context.conditions)
    );
    return () => media.revert();
  }, []);
};

const lessMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Letters rise into place, one after the other
const riseLetters = (element, vars) => {
  const split = SplitText.create(element, { type: "words,chars", mask: "chars" });
  return gsap.from(split.chars, {
    yPercent: 110,
    duration: 0.8,
    ease: "power4.out",
    stagger: 0.035,
    ...vars,
  });
};

export const animateSectionTitle = (ref) => {
  if (!ref.current || lessMotion()) return;
  riseLetters(ref.current, {
    scrollTrigger: { trigger: ref.current, start: "top 88%", once: true },
  });
};

export const animateFadeInUp = (ref) => {
  if (!ref.current || lessMotion()) return;
  gsap.from(ref.current, {
    autoAlpha: 0,
    y: 50,
    duration: 0.9,
    ease: "power3.out",
    scrollTrigger: { trigger: ref.current, start: "top 88%", once: true },
  });
};

// A group of items, such as skills, that appears when the group is reached
export const animateStaggerIn = (refs) => {
  const elements = refs.map((ref) => ref.current).filter(Boolean);
  if (elements.length === 0 || lessMotion()) return;
  gsap.from(elements, {
    autoAlpha: 0,
    y: 28,
    scale: 0.92,
    duration: 0.6,
    ease: "power3.out",
    stagger: 0.05,
    clearProps: "transform",
    scrollTrigger: { trigger: elements[0], start: "top 92%", once: true },
  });
};

// Cards rise in the order they come into view while their image settles.
// Only opacity and transforms: the page does not have to repaint the images.
export const animateProjectCards = (gridRef) => {
  if (!gridRef.current || lessMotion()) return;
  const cards = gsap.utils.toArray(gridRef.current.children);
  // Image and video move as one, or both would show when the video fades in
  const mediaOf = (card) => [...card.querySelectorAll("[data-media] img, [data-media] video")];

  gsap.set(cards, { autoAlpha: 0, y: 70, willChange: "transform,opacity" });
  gsap.set(cards.flatMap(mediaOf), { scale: 1.14, willChange: "transform" });

  ScrollTrigger.batch(cards, {
    start: "top 92%",
    once: true,
    onEnter: (batch) => {
      gsap
        .timeline({ defaults: { stagger: 0.1, ease: "power3.out" } })
        .to(batch, { autoAlpha: 1, y: 0, duration: 0.9, clearProps: "transform,willChange" }, 0)
        .to(batch.flatMap(mediaOf), { scale: 1, duration: 1.3, stagger: (i) => Math.floor(i / 2) * 0.1, clearProps: "transform,willChange" }, 0);
    },
  });
};

// Opening: the photo comes in, the name rises and the rest follows
export const animateHero = ({ photo, name, details, themeButton }) => {
  if (lessMotion()) return;
  gsap
    .timeline({ defaults: { ease: "power3.out" } })
    .from(photo, { autoAlpha: 0, scale: 0.9, duration: 1.1 }, 0)
    .add(riseLetters(name), 0.15)
    .from(details, { autoAlpha: 0, y: 24, duration: 0.7, stagger: 0.09 }, 0.55)
    .from(themeButton, { autoAlpha: 0, rotation: 180, duration: 0.8 }, 0.7);

  // The photo stays a little behind while the page moves
  gsap.to(photo.parentElement, {
    yPercent: 12,
    ease: "none",
    scrollTrigger: { trigger: photo, start: "center center", end: "+=700", scrub: true },
  });
};

export const animateThemeIcon = (icon) => {
  if (!icon || lessMotion()) return;
  gsap.fromTo(icon, { rotation: -120, scale: 0.4 }, { rotation: 0, scale: 1, duration: 0.6, ease: "back.out(1.8)" });
};
