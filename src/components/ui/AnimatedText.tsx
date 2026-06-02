import { motion } from "motion/react";

export function AnimatedText({ text, className = "" }: { text: string; className?: string }) {
  const words = text.split(" ");
  return (
    <motion.div className={className} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.25em] align-top py-1">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "110%", rotateZ: 3, opacity: 0 },
              visible: { 
                y: 0, 
                rotateZ: 0, 
                opacity: 1, 
                transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 } 
              }
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </motion.div>
  );
}
