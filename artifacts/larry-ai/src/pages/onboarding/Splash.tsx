import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import larryImg from "@/assets/larry.jpg";
import senseiImg from "@/assets/sensei.jpg";
import hassanImg from "@/assets/hassan.png";
import drNeoImg from "@/assets/dr-neo.png";
import { motion } from "framer-motion";

export default function Splash() {
  return (
    <div className="flex flex-col items-center justify-center text-center space-y-12">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative"
      >
        <div className="w-32 h-32 rounded-3xl overflow-hidden shadow-2xl mx-auto relative z-10 border-4 border-background">
          <img src={larryImg} alt="Larry" className="w-full h-full object-cover" />
        </div>
        
        {/* Orbiting avatars */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute inset-[-40px] z-0 pointer-events-none"
        >
          <div className="w-10 h-10 rounded-full overflow-hidden absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-background shadow-lg">
            <img src={senseiImg} alt="" className="w-full h-full object-cover" />
          </div>
          <div className="w-10 h-10 rounded-full overflow-hidden absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 border-2 border-background shadow-lg">
            <img src={hassanImg} alt="" className="w-full h-full object-cover" />
          </div>
          <div className="w-10 h-10 rounded-full overflow-hidden absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 border-2 border-background shadow-lg">
            <img src={drNeoImg} alt="" className="w-full h-full object-cover" />
          </div>
        </motion.div>
      </motion.div>

      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="space-y-4"
      >
        <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-foreground">
          Your Time with <span className="text-larry">Larry AI</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-md mx-auto leading-relaxed">
          A personal space for thinking, growing, and building the life you want. Guided by a team that actually cares.
        </p>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="w-full"
      >
        <Link href="/onboarding/welcome" className="w-full block">
          <Button variant="larry" size="lg" className="w-full shadow-xl shadow-larry/20 group">
            Begin the Journey
            <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}
