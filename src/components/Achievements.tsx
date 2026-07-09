import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Trophy, Award, Medal, Star } from "lucide-react";

const achievements = [
  {
    type: "win",
    icon: Trophy,
    title: "1st Place",
    event: "dev.fun Championship",
    description: "Won first place for 'Who', a social-deduction impostor game.",
    date: ">> YEAR <<",
    highlight: true,
  },
  {
    type: "podium",
    icon: Trophy,
    title: "3rd Place",
    event: "Superteam Nigeria Game Dev Bounty",
    description: "Placed 3rd for Mancala, an on-chain Mancala game with Honeycomb Protocol progression.",
    date: ">> YEAR <<",
    highlight: true,
  },
  {
    type: "honorable",
    icon: Award,
    title: "Honorable Mention",
    event: "Solana Indies Hackathon",
    description: "Recognized for '4ALL', a fast-paced endless vertical platformer.",
    date: ">> YEAR <<",
    highlight: false,
  },
];

export const Achievements = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="achievements" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-heading">
            <span className="text-gradient">Achievements</span> & Recognition
          </h2>
          <p className="section-subheading mx-auto">
            Hackathons, bounties, and competitions that pushed my skills.
          </p>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-3 gap-6 max-w-2xl mx-auto mb-16"
        >
          <div className="text-center p-6 bg-card pixel-border pixel-shadow">
            <Trophy className="mx-auto mb-2 text-primary" size={32} />
            <div className="text-3xl font-bold text-gradient">1</div>
            <div className="text-sm text-muted-foreground">First Place</div>
          </div>
          <div className="text-center p-6 bg-card pixel-border pixel-shadow">
            <Medal className="mx-auto mb-2 text-accent" size={32} />
            <div className="text-3xl font-bold">1</div>
            <div className="text-sm text-muted-foreground">Bounty Podium</div>
          </div>
          <div className="text-center p-6 bg-card pixel-border pixel-shadow">
            <Star className="mx-auto mb-2 text-primary" size={32} />
            <div className="text-3xl font-bold">3</div>
            <div className="text-sm text-muted-foreground">Competitions</div>
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title + achievement.event}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                className="relative pl-20"
              >
                {/* Timeline Dot */}
                <div className={`absolute left-6 w-5 h-5 border-4 ${
                  achievement.highlight 
                    ? "border-primary bg-background" 
                    : "border-accent bg-background"
                }`} />

                <div className={`p-6 border-[3px] pixel-shadow transition-all hover:border-primary/50 hover:animate-pixel-shift ${
                  achievement.highlight 
                    ? "bg-card border-primary/30" 
                    : "bg-card/50 border-border"
                }`}>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <achievement.icon 
                        size={20} 
                        className={achievement.highlight ? "text-primary" : "text-accent"} 
                      />
                      <h3 className="font-semibold">{achievement.title}</h3>
                    </div>
                    <span className="text-sm text-muted-foreground font-mono">{achievement.date}</span>
                  </div>
                  <div className="text-sm text-primary mb-2">{achievement.event}</div>
                  <p className="text-sm text-muted-foreground">{achievement.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
