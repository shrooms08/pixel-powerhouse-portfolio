import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowDown } from "lucide-react";

// steps()-style easing so framer-motion reveals land in chunky increments
const pixelSteps = (t: number) => (t >= 1 ? 1 : Math.floor(t * 5) / 5);

const TAGLINE = "Building fast-paced 2D platformers in Godot, plus on-chain game experiments.";

export const Hero = () => {
  const [typedCount, setTypedCount] = useState(0);
  const typingDone = typedCount >= TAGLINE.length;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTypedCount(TAGLINE.length);
      return;
    }
    const id = window.setInterval(() => {
      setTypedCount((count) => {
        if (count >= TAGLINE.length) {
          window.clearInterval(id);
          return count;
        }
        return count + 1;
      });
    }, 24);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Pixel scene: twinkling stars, drifting clouds, layered hills */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="pixel-stars animate-twinkle" />
        <div className="pixel-stars pixel-stars--alt animate-twinkle" />

        <div
          className="pixel-cloud-track animate-drift"
          style={{ top: "14%", transform: "translateX(12vw)", animationDuration: "110s", animationDelay: "-25s" }}
        >
          <div className="pixel-cloud pixel-cloud--lg" />
        </div>
        <div
          className="pixel-cloud-track animate-drift"
          style={{ top: "32%", transform: "translateX(55vw)", animationDuration: "150s", animationDelay: "-80s" }}
        >
          <div className="pixel-cloud pixel-cloud--sm" />
        </div>
        <div
          className="pixel-cloud-track animate-drift"
          style={{ top: "22%", transform: "translateX(78vw)", animationDuration: "85s", animationDelay: "-50s" }}
        >
          <div className="pixel-cloud" />
        </div>

        <svg
          className="absolute bottom-0 left-0 w-full h-36"
          viewBox="0 0 480 64"
          preserveAspectRatio="none"
          shapeRendering="crispEdges"
        >
          <path
            d="M0 64 V30 H24 V22 H44 V14 H64 V22 H84 V30 H116 V38 H148 V26 H172 V18 H196 V26 H228 V34 H260 V22 H284 V14 H304 V22 H332 V30 H364 V38 H396 V24 H424 V16 H448 V28 H480 V64 Z"
            fill="hsl(174 30% 11%)"
          />
        </svg>
        <svg
          className="absolute bottom-0 left-0 w-full h-20"
          viewBox="0 0 480 40"
          preserveAspectRatio="none"
          shapeRendering="crispEdges"
        >
          <path
            d="M0 40 V22 H36 V14 H72 V22 H120 V30 H168 V18 H216 V26 H264 V12 H308 V20 H356 V28 H408 V18 H448 V26 H480 V40 Z"
            fill="hsl(222 20% 9%)"
          />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-secondary font-mono text-xs text-muted-foreground border-2 border-foreground/40">
              <span className="w-2 h-2 bg-primary animate-glow-pulse" />
              Available for hire
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: pixelSteps }}
            className="text-2xl md:text-4xl lg:text-5xl font-bold mb-6 leading-[1.4] tracking-wide"
          >
            Minos
            <br />
            <span className="text-gradient">Game Developer</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: pixelSteps }}
            className="relative text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto"
            aria-label={TAGLINE}
          >
            {/* Invisible full text reserves the final layout; typed text overlays it */}
            <span className="invisible" aria-hidden="true">{TAGLINE}</span>
            <span className="absolute inset-0" aria-hidden="true">
              {TAGLINE.slice(0, typedCount)}
              {!typingDone && <span className="text-primary">_</span>}
            </span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: pixelSteps }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href="#games"
              className="pixel-btn animate-blink group px-8 py-4 bg-primary text-primary-foreground font-semibold text-lg"
            >
              View Games
            </a>
            <a
              href="#contact"
              className="pixel-btn px-8 py-4 bg-card font-semibold text-lg"
            >
              Contact Me
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-16"
          >
            <a
              href="#about"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <span className="text-sm">Scroll to explore</span>
              <span className="inline-block animate-bob-steps">
                <ArrowDown size={20} />
              </span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
