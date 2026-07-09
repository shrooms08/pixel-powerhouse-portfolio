import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Gamepad2, Code2, Blocks, Zap } from "lucide-react";

const highlights = [
  { icon: Gamepad2, label: "2D Platformers", description: "Physics, game feel, tight controls" },
  { icon: Code2, label: "Godot & GDScript", description: "My main engine and language" },
  { icon: Blocks, label: "On-Chain Games", description: "Honeycomb Protocol, Solana integration" },
  { icon: Zap, label: "Rapid Prototyping", description: "Game jams, shipping small and sharp" },
];

export const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-heading">
              About <span className="text-gradient">Me</span>
            </h2>
            <p className="section-subheading mb-6">
              I'm Minos, a game developer who builds fast-paced 2D platformers
              in <span className="text-foreground font-medium">Godot</span>.
            </p>
            <div className="space-y-4 text-muted-foreground">
              <p>
                My games play with the medium itself — endless vertical descents, levels built
                around exploiting bugs, and classic games
                reimagined <span className="text-gradient font-medium">on-chain</span>.
              </p>
              <p>
                I ship small, sharp experiences and obsess over how they feel to play.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                className="p-6 bg-card pixel-border pixel-shadow hover:border-primary/50 hover:animate-pixel-shift transition-colors group"
              >
                <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                  <item.icon className="text-primary" size={24} />
                </div>
                <h3 className="font-semibold mb-1">{item.label}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
