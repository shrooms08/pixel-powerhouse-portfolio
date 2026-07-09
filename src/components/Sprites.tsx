import { motion } from "framer-motion";
import { Palette, Sparkles, Layers } from "lucide-react";

const sprites = [
  {
    title: "Hero Character",
    description: "Idle, run, jump, attack animations",
    category: "Character",
    frames: 24,
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=400&fit=crop",
  },
  {
    title: "Enemy Slimes",
    description: "Various slime types with death animations",
    category: "Enemy",
    frames: 16,
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=400&fit=crop",
  },
  {
    title: "Environment Tiles",
    description: "Grass, stone, water tileset",
    category: "Tileset",
    frames: 48,
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&h=400&fit=crop",
  },
  {
    title: "UI Elements",
    description: "Buttons, icons, health bars",
    category: "UI",
    frames: 32,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
  },
  {
    title: "Power-ups",
    description: "Coins, gems, boost items",
    category: "Items",
    frames: 12,
    image: "https://images.unsplash.com/photo-1560807707-8cc77767d783?w=400&h=400&fit=crop",
  },
  {
    title: "Particle Effects",
    description: "Explosions, magic, trails",
    category: "VFX",
    frames: 20,
    image: "https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?w=400&h=400&fit=crop",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5 },
  },
};

export const Sprites = () => {
  return (
    <section id="sprites" className="py-24 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 border border-primary rotate-45" />
        <div className="absolute bottom-20 right-10 w-24 h-24 border border-accent rotate-12" />
        <div className="absolute top-1/2 left-1/4 w-16 h-16 border border-glow -rotate-12" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Palette className="w-6 h-6 text-primary" />
            <span className="text-primary font-mono text-sm tracking-wider uppercase">
              Pixel Art Gallery
            </span>
            <Palette className="w-6 h-6 text-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Sprite <span className="text-gradient">Showcase</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Hand-crafted pixel art and sprite animations. Every frame designed with 
            attention to game feel and visual clarity.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {sprites.map((sprite, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative"
            >
              <div className="card-dark rounded-xl overflow-hidden hover-lift">
                {/* Image container with pixel art effect */}
                <div className="relative aspect-square overflow-hidden bg-card">
                  <img
                    src={sprite.image}
                    alt={sprite.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    style={{ imageRendering: "auto" }}
                  />
                  
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Category badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-primary/20 backdrop-blur-sm border border-primary/30 rounded-full text-xs font-mono text-primary">
                      {sprite.category}
                    </span>
                  </div>

                  {/* Frame count */}
                  <div className="absolute top-4 right-4 flex items-center gap-1.5 px-2 py-1 bg-background/80 backdrop-blur-sm rounded-md">
                    <Layers className="w-3 h-3 text-accent" />
                    <span className="text-xs font-mono text-muted-foreground">
                      {sprite.frames} frames
                    </span>
                  </div>

                  {/* Sparkle effect on hover */}
                  <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Sparkles className="w-5 h-5 text-glow animate-pulse" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-lg font-display font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {sprite.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {sprite.description}
                  </p>
                </div>

                {/* Bottom gradient line */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 flex flex-wrap justify-center gap-8 md:gap-16"
        >
          {[
            { label: "Sprite Sheets", value: "50+" },
            { label: "Total Frames", value: "2000+" },
            { label: "Animation Sets", value: "30+" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-display font-bold text-gradient mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground font-mono">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
