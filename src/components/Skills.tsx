import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    title: "Game Development",
    skills: [
      { name: "Godot Engine", level: 95 },
      { name: "Unity", level: 70 },
      { name: "GDScript", level: 90 },
      { name: "C#", level: 65 },
      { name: "2D Physics", level: 85 },
      { name: "Level Design", level: 80 },
    ],
  },
  {
    title: "Art & Animation",
    skills: [
      { name: "Pixel Art", level: 85 },
      { name: "Sprite Animation", level: 80 },
      { name: "Aseprite", level: 90 },
      { name: "UI/UX Design", level: 75 },
    ],
  },
  {
    title: "Blockchain",
    skills: [
      { name: "Solana", level: 85 },
      { name: "Rust", level: 75 },
      { name: "Anchor", level: 80 },
      { name: "Web3.js", level: 85 },
      { name: "Smart Contracts", level: 70 },
    ],
  },
  {
    title: "Tools & Workflow",
    skills: [
      { name: "Git", level: 90 },
      { name: "TypeScript", level: 80 },
      { name: "React", level: 75 },
      { name: "CI/CD", level: 70 },
    ],
  },
];

export const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 relative" ref={ref}>
      <div className="absolute inset-0 grid-pattern opacity-30" />
      
      <div className="container mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-heading">
            Skills & <span className="text-gradient">Expertise</span>
          </h2>
          <p className="section-subheading mx-auto">
            Core competencies across game development, art, and blockchain.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              className="p-6 bg-card pixel-border pixel-shadow hover:animate-pixel-shift"
            >
              <h3 className="font-semibold text-lg mb-6 flex items-center gap-2">
                <span className="w-2 h-2 bg-primary" />
                {category.title}
              </h3>
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-medium">{skill.name}</span>
                      <span className="text-muted-foreground">{skill.level}%</span>
                    </div>
                    {/* Segmented pixel meter: 10 discrete blocks, revealed one by one */}
                    <div className="flex gap-1" aria-hidden="true">
                      {Array.from({ length: 10 }).map((_, blockIndex) => {
                        const filled = blockIndex < Math.floor(skill.level / 10);
                        // Stepped teal→purple hue across the meter, like a quantized gradient
                        const hue = 174 + ((280 - 174) * blockIndex) / 9;
                        return (
                          <motion.span
                            key={blockIndex}
                            initial={{ opacity: 0 }}
                            animate={isInView ? { opacity: 1 } : {}}
                            transition={{
                              duration: 0.1,
                              delay: 0.3 + categoryIndex * 0.1 + skillIndex * 0.05 + blockIndex * 0.04,
                            }}
                            className={`h-3 flex-1 ${filled ? "" : "bg-secondary"}`}
                            style={filled ? { backgroundColor: `hsl(${hue} 72% 58%)` } : undefined}
                          />
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
