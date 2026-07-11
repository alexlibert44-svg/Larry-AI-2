import { useState } from "react";
import { useLocation } from "wouter";
import { useCompleteOnboarding } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/forms";
import { motion, AnimatePresence } from "framer-motion";
import { useQueryClient } from "@tanstack/react-query";
import { getGetProfileQueryKey } from "@workspace/api-client-react";

export default function Questionnaire() {
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();
  const [step, setStep] = useState(0);
  
  const completeOnboarding = useCompleteOnboarding();

  const [formData, setFormData] = useState({
    name: "",
    mainGoal: "",
    biggestChallenge: "",
    phoneUsageHours: "4",
    currentSituation: ""
  });

  const questions = [
    {
      id: "name",
      title: "First things first, what should I call you?",
      component: (
        <Input 
          autoFocus
          value={formData.name}
          onChange={e => setFormData({...formData, name: e.target.value})}
          placeholder="Your name"
          className="text-lg py-6"
        />
      )
    },
    {
      id: "mainGoal",
      title: "What's the one big thing you want to change right now?",
      component: (
        <Textarea 
          autoFocus
          value={formData.mainGoal}
          onChange={e => setFormData({...formData, mainGoal: e.target.value})}
          placeholder="E.g., I want to actually stick to a workout routine, or I need to learn to code..."
          className="text-lg py-4 min-h-[120px]"
        />
      )
    },
    {
      id: "biggestChallenge",
      title: "What usually gets in the way?",
      component: (
        <Textarea 
          autoFocus
          value={formData.biggestChallenge}
          onChange={e => setFormData({...formData, biggestChallenge: e.target.value})}
          placeholder="E.g., I get tired after work, or I just mindlessly scroll TikTok..."
          className="text-lg py-4 min-h-[120px]"
        />
      )
    },
    {
      id: "phoneUsage",
      title: "Be honest: how many hours a day are you on your phone?",
      component: (
        <div className="flex items-center gap-4">
          <Input 
            autoFocus
            type="number"
            min="0"
            max="24"
            value={formData.phoneUsageHours}
            onChange={e => setFormData({...formData, phoneUsageHours: e.target.value})}
            className="text-2xl text-center w-32 font-bold py-6"
          />
          <span className="text-xl font-medium text-muted-foreground">hours</span>
        </div>
      )
    },
    {
      id: "currentSituation",
      title: "Lastly, describe your current day-to-day.",
      component: (
        <Textarea 
          autoFocus
          value={formData.currentSituation}
          onChange={e => setFormData({...formData, currentSituation: e.target.value})}
          placeholder="E.g., I work 9-5 at a desk, commute 30 mins, usually order takeout..."
          className="text-lg py-4 min-h-[150px]"
        />
      )
    }
  ];

  const handleNext = async () => {
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      // Submit
      try {
        await completeOnboarding.mutateAsync({
          data: {
            name: formData.name || "Friend",
            mainGoal: formData.mainGoal || "Improve myself",
            biggestChallenge: formData.biggestChallenge || "Time",
            phoneUsageHours: Number(formData.phoneUsageHours) || 4,
            currentSituation: formData.currentSituation || "Working on it"
          }
        });
        
        queryClient.invalidateQueries({ queryKey: getGetProfileQueryKey() });
        setLocation("/onboarding/meet-larry");
      } catch (err) {
        console.error(err);
      }
    }
  };

  const currentQ = questions[step];
  
  // Can proceed if current field isn't empty
  const canProceed = () => {
    switch(step) {
      case 0: return formData.name.length > 0;
      case 1: return formData.mainGoal.length > 0;
      case 2: return formData.biggestChallenge.length > 0;
      case 3: return true;
      case 4: return formData.currentSituation.length > 0;
      default: return false;
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex gap-1.5 mb-8">
        {questions.map((_, i) => (
          <div 
            key={i} 
            className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${i <= step ? 'bg-larry' : 'bg-secondary'}`} 
          />
        ))}
      </div>

      <div className="min-h-[280px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <h2 className="text-2xl md:text-3xl font-display font-semibold text-foreground leading-snug">
              {currentQ.title}
            </h2>
            <div className="pt-4">
              {currentQ.component}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex justify-between items-center pt-8 border-t border-border">
        {step > 0 ? (
          <Button variant="ghost" onClick={() => setStep(step - 1)} className="text-muted-foreground">
            Back
          </Button>
        ) : (
          <div></div>
        )}
        <Button 
          variant="larry" 
          size="lg" 
          onClick={handleNext} 
          disabled={!canProceed() || completeOnboarding.isPending}
        >
          {completeOnboarding.isPending ? "Saving..." : step === questions.length - 1 ? "Meet the Team" : "Continue"}
        </Button>
      </div>
    </div>
  );
}
