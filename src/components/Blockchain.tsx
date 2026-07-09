import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { TrendingUp, Hexagon, Link2, ShieldCheck } from "lucide-react";

const blockchainFeatures = [
  {
    icon: TrendingUp,
    title: "On-Chain Progression",
    description: "Player progress in Mancala is tracked on Solana via the Honeycomb Protocol.",
  },
  {
    icon: Hexagon,
    title: "Honeycomb Protocol",
    description: "Missions, traits, and progression as a service — game state without custom programs.",
  },
  {
    icon: Link2,
    title: "Godot + Web3",
    description: "Connecting a Godot game to Solana through a Node.js backend.",
  },
  {
    icon: ShieldCheck,
    title: "Verifiable State",
    description: "Game milestones recorded on-chain, where anyone can verify them.",
  },
];

export const Blockchain = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="blockchain" className="py-24 relative overflow-hidden" ref={ref}>
      {/* Gradient Background */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          background: "radial-gradient(ellipse at 80% 50%, hsl(280, 80%, 65%, 0.15) 0%, transparent 50%)",
        }}
      />

      <div className="container mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-16"
        >
          <h2 className="section-heading">
            Blockchain & <span className="text-gradient">Solana</span>
          </h2>
          <p className="section-subheading">
            I bring on-chain progression into 2D games. With Mancala, I connected a Godot
            game to Solana through the Honeycomb Protocol, so player progress and milestones
            live on-chain instead of in a local save file.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {blockchainFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 bg-card/50 pixel-border pixel-shadow hover:border-accent/50 hover:animate-pixel-shift transition-all group backdrop-blur-sm"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <feature.icon className="text-accent" size={24} />
              </div>
              <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Tech Stack Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 p-8 bg-card pixel-border pixel-shadow"
        >
          <h3 className="font-semibold text-xl mb-6 text-center">Solana Tech Stack</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {["Solana", "Honeycomb Protocol", "Godot", "Node.js", "GDScript"].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-secondary/50 text-foreground font-mono text-sm border-2 border-foreground/40 hover:border-primary/50 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
