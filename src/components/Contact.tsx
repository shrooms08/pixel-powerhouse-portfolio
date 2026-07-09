import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Github, Twitter, Gamepad2, Send } from "lucide-react";

const socialLinks = [
  { icon: Github, href: "https://github.com/shrooms08", label: "GitHub" },
  { icon: Twitter, href: "https://x.com/shroomsgotsol", label: "X / Twitter" },
  { icon: Gamepad2, href: "https://shroomsgotsol.itch.io", label: "itch.io" },
];

export const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-24 relative" ref={ref}>
      <div 
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at 50% 100%, hsl(174, 72%, 56%, 0.1) 0%, transparent 60%)",
        }}
      />

      <div className="container mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center"
        >
          <h2 className="section-heading">
            Let's <span className="text-gradient">Build</span> Together
          </h2>
          <p className="section-subheading mx-auto mb-8">
            Available for full-time roles, contract work, and interesting collaborations. 
            Let's create something amazing.
          </p>

          {/* Availability Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border-2 border-primary/40 mb-8">
            <span className="w-2 h-2 bg-primary animate-glow-pulse" />
            <span className="text-xs text-primary font-mono">Available for hire</span>
          </div>

          {/* Email CTA */}
          <motion.a
            href="mailto:rukevwe.eminokanju08@gmail.com"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ x: 2, y: 2 }}
            whileTap={{ x: 4, y: 4 }}
            className="pixel-btn group flex items-center justify-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-semibold text-lg mb-8 mx-auto max-w-md"
          >
            <Mail size={20} />
            <span>rukevwe.eminokanju08@gmail.com</span>
            <Send size={16} className="group-hover:translate-x-1 transition-transform" />
          </motion.a>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex justify-center gap-4"
          >
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="pixel-btn pixel-btn-sm p-4 bg-card hover:bg-primary/5 group"
                aria-label={social.label}
              >
                <social.icon size={24} className="text-muted-foreground group-hover:text-primary transition-colors" />
              </a>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
