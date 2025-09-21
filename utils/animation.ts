import { Variants } from "motion";

export const SlideRight = (delay: number): Variants => {
  return {
    hidden: { opacity: 0, x: -100 },
    visible: { 
        opacity: 1, 
        x: 0,
        transition: { 
            delay: delay, 
            duration: 0.8,
            ease: [0.4, 0, 0.2, 1]
        }
    },
  };
};

export const slideLeft = (delay: number): Variants => {
  return {
    initial: { opacity: 0, x: -200 },
    animate: { opacity: 1, x: 0 },
  };
};
