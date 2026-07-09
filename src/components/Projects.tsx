import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Github, Play } from "lucide-react";

const projects = [
  {
    title: "4ALL",
    description: "A fast-paced platformer where players fall endlessly through a vertical world of platforms, hazards, and secrets. Every descent tests reflexes and timing while revealing a mysterious, ever-changing world.",
    tech: ["Godot", "GDScript"],
    image: "/images/4all.png",
    pixelated: true,
    github: null,
    demo: "https://shroomsgotsol.itch.io/4all",
    featured: true,
  },
  {
    title: "100 Bugs",
    description: "A platformer that flips game dev on its head — instead of fixing bugs, you exploit them. Across 20 levels, each with a deliberate bug (gravity reversal, invisible platforms, control swaps), you creatively abuse the glitch to reach the exit.",
    tech: ["Godot", "GDScript"],
    image: "/images/100-bugs.jpg",
    pixelated: true,
    github: null,
    demo: "https://shroomsgotsol.itch.io/100bugs",
    featured: false,
  },
  {
    title: "Mancala",
    description: "A modern, blockchain-integrated Mancala built with Godot 4.4 and Node.js, featuring on-chain progression tracking via the Honeycomb Protocol.",
    tech: ["Godot", "Node.js", "Honeycomb", "Solana"],
    image: "/images/mancala.jpg",
    pixelated: false,
    github: "https://github.com/shrooms08/mancala-game",
    demo: null,
    featured: true,
  },
  {
    title: "PlayLana",
    description: "A browser-based multiplayer gaming platform. One device (laptop, TV, or tablet) runs the shared screen while players join with their phones as controllers — no downloads, just a browser link or QR code.",
    tech: ["Web", "Multiplayer", "Real-time"],
    image: "/images/playlana.png",
    pixelated: false,
    github: null,
    demo: "https://play-lana.vercel.app/",
    featured: false,
  },
];

const ProjectCover = ({ src, title, pixelated }: { src: string; title: string; pixelated?: boolean }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    // Pixel placeholder: solid card-colored box with the game title
    return (
      <div className="w-full h-full flex items-center justify-center bg-card">
        <span className="font-pixel text-xs text-muted-foreground">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={title}
      onError={() => setFailed(true)}
      className={`w-full h-full object-contain transition-transform duration-500 group-hover:scale-110 ${
        pixelated ? "pixelated" : ""
      }`}
    />
  );
};

export const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="games" className="py-24 relative" ref={ref}>
      <div className="absolute inset-0 grid-pattern opacity-30" />
      
      <div className="container mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-heading">
            Games & <span className="text-gradient">Projects</span>
          </h2>
          <p className="section-subheading mx-auto">
            A collection of shipped games, prototypes, and blockchain experiments.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, index) => {
            const primaryUrl = project.demo ?? project.github;
            return (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group relative overflow-hidden bg-card pixel-border pixel-shadow hover:border-primary/50 transition-all hover-lift ${
                projects.length % 2 === 1 && index === projects.length - 1
                  ? "md:col-span-2 lg:col-span-1"
                  : ""
              }`}
            >
              {/* Stretched link: makes the whole card clickable without nesting <a> tags */}
              {primaryUrl && (
                <a
                  href={primaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title}`}
                  className="absolute inset-0 z-10 cursor-pointer"
                />
              )}
              <div className="aspect-video overflow-hidden bg-background">
                <ProjectCover src={project.image} title={project.title} pixelated={project.pixelated} />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-lg group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex gap-2">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} on GitHub`}
                        onClick={(e) => e.stopPropagation()}
                        className="pixel-btn pixel-btn-sm relative z-20 p-2 bg-secondary hover:bg-primary hover:text-primary-foreground"
                      >
                        <Github size={16} />
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Play ${project.title}`}
                        onClick={(e) => e.stopPropagation()}
                        className="pixel-btn pixel-btn-sm relative z-20 p-2 bg-secondary hover:bg-primary hover:text-primary-foreground"
                      >
                        <Play size={16} />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-sm text-muted-foreground mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs bg-secondary text-secondary-foreground font-mono border-2 border-foreground/40"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {project.featured && (
                <div className="absolute top-4 right-4 px-3 py-1 bg-primary text-primary-foreground text-xs font-mono border-2 border-foreground">
                  Featured
                </div>
              )}
            </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
