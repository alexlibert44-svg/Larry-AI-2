import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import senseiImg from "@/assets/sensei.jpg";
import hassanImg from "@/assets/hassan.png";
import drNeoImg from "@/assets/dr-neo.png";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

export default function MeetLarry() {
  const team = [
    {
      name: "Sensei",
      role: "Learning & Skills",
      color: "sensei",
      img: senseiImg,
      desc: "Methodical, patient, but demanding. Focuses on deep work and acquiring new skills."
    },
    {
      name: "Hassan",
      role: "Health & Fitness",
      color: "hassan",
      img: hassanImg,
      desc: "High energy, practical. Believes physical health is the foundation of mental sharpness."
    },
    {
      name: "Dr. Neo",
      role: "Focus & Behavior",
      color: "drneo",
      img: drNeoImg,
      desc: "Analytical, quiet. Rewires your habits, optimizes sleep, and protects your attention."
    }
  ] as const;

  return (
    <div className="flex flex-col space-y-10">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-3"
      >
        <h1 className="text-3xl md:text-4xl font-display font-bold tracking-tight">
          I can't do this alone.
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          I'm a coordinator, not a superhero. To fix your schedule, I've brought in specialists. You're going to meet with each of them briefly so they can assess your levels.
        </p>
      </motion.div>

      <div className="space-y-4">
        {team.map((member, i) => (
          <motion.div
            key={member.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.1 }}
            className="flex items-start gap-4 p-5 rounded-2xl bg-card border border-border shadow-sm"
          >
            <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 border border-background">
              <img src={member.img} alt={member.name} className="w-full h-full object-cover" />
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <h3 className="font-display font-bold text-lg">{member.name}</h3>
                <Badge variant={member.color}>{member.role}</Badge>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{member.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Link href="/onboarding/team-setup" className="w-full block">
          <Button variant="larry" size="lg" className="w-full">
            Start Assessments
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}
