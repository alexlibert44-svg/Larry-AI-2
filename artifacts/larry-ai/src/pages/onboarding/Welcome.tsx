import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import larryImg from "@/assets/larry.jpg";
import { motion } from "framer-motion";

export default function Welcome() {
  return (
    <div className="flex flex-col space-y-8">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="w-16 h-16 rounded-2xl overflow-hidden shadow-md"
      >
        <img src={larryImg} alt="Larry" className="w-full h-full object-cover" />
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="space-y-4"
      >
        <h1 className="text-3xl md:text-4xl font-display font-bold tracking-tight text-foreground">
          Hey, I'm Larry.
        </h1>
        <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
          <p>
            I'm your coordinator. My job isn't to tell you what to do—it's to help you figure out what you <em>want</em> to do, and then bring in the right experts to make it happen.
          </p>
          <p>
            We're going to build a schedule that feels like a tailored suit, not a straitjacket. But first, I need to know where you're starting from.
          </p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="pt-8"
      >
        <Link href="/onboarding/questionnaire" className="w-full block">
          <Button variant="larry" size="lg" className="w-full">
            Let's get into it
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}
