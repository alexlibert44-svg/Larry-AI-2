import { useState } from "react";
import { useLocation } from "wouter";
import { useSubmitSenseiSetup, useSubmitHassanSetup, useSubmitDrNeoSetup } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/forms";
import senseiImg from "@/assets/sensei.jpg";
import hassanImg from "@/assets/hassan.png";
import drNeoImg from "@/assets/dr-neo.png";
import { motion, AnimatePresence } from "framer-motion";
import { useQueryClient } from "@tanstack/react-query";
import { getGetProfileQueryKey } from "@workspace/api-client-react";

export default function TeamSetup() {
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();
  const [currentSpecialist, setCurrentSpecialist] = useState<"sensei" | "hassan" | "drneo">("sensei");

  const submitSensei = useSubmitSenseiSetup();
  const submitHassan = useSubmitHassanSetup();
  const submitDrNeo = useSubmitDrNeoSetup();

  // State for forms
  const [senseiData, setSenseiData] = useState({
    skillsToLearn: "",
    currentLevel: "beginner" as any,
    availableTimePerWeek: "",
    learningGoal: ""
  });

  const [hassanData, setHassanData] = useState({
    age: "",
    gender: "other" as any,
    heightCm: "",
    weightKg: "",
    healthGoal: "improve_fitness" as any,
    activityLevel: "moderate" as any,
    trainingDaysPerWeek: "3"
  });

  const [drNeoData, setDrNeoData] = useState({
    improvementFocus: "",
    habitsToChange: "",
    focusLevel: "3",
    stressLevel: "3",
    sleepQuality: "3",
    developmentGoal: ""
  });

  const handleSenseiSubmit = async () => {
    await submitSensei.mutateAsync({
      data: {
        isStudent: false,
        skillsToLearn: senseiData.skillsToLearn.split(",").map(s => s.trim()).filter(Boolean),
        currentLevel: senseiData.currentLevel,
        availableTimePerWeek: senseiData.availableTimePerWeek || "5 hours",
        learningGoal: senseiData.learningGoal || "General improvement"
      }
    });
    queryClient.invalidateQueries({ queryKey: getGetProfileQueryKey() });
    setCurrentSpecialist("hassan");
  };

  const handleHassanSubmit = async () => {
    await submitHassan.mutateAsync({
      data: {
        age: Number(hassanData.age) || 25,
        gender: hassanData.gender,
        heightCm: Number(hassanData.heightCm) || 170,
        weightKg: Number(hassanData.weightKg) || 70,
        healthGoal: hassanData.healthGoal,
        activityLevel: hassanData.activityLevel,
        trainingDaysPerWeek: Number(hassanData.trainingDaysPerWeek) || 3
      }
    });
    queryClient.invalidateQueries({ queryKey: getGetProfileQueryKey() });
    setCurrentSpecialist("drneo");
  };

  const handleDrNeoSubmit = async () => {
    await submitDrNeo.mutateAsync({
      data: {
        improvementFocus: drNeoData.improvementFocus || "Focus",
        habitsToChange: drNeoData.habitsToChange.split(",").map(s => s.trim()).filter(Boolean),
        focusLevel: Number(drNeoData.focusLevel) || 3,
        stressLevel: Number(drNeoData.stressLevel) || 3,
        sleepQuality: Number(drNeoData.sleepQuality) || 3,
        developmentGoal: drNeoData.developmentGoal || "Be more present"
      }
    });
    queryClient.invalidateQueries({ queryKey: getGetProfileQueryKey() });
    setLocation("/onboarding/lifestyle-plan");
  };

  const renderSensei = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <div>
          <Label className="text-muted-foreground mb-2 block">What skills do you want to master? (comma separated)</Label>
          <Input value={senseiData.skillsToLearn} onChange={e => setSenseiData({...senseiData, skillsToLearn: e.target.value})} placeholder="e.g. Python, Japanese, Guitar" />
        </div>
        <div>
          <Label className="text-muted-foreground mb-2 block">Current level</Label>
          <select 
            className="flex h-11 w-full rounded-xl border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
            value={senseiData.currentLevel}
            onChange={e => setSenseiData({...senseiData, currentLevel: e.target.value as any})}
          >
            <option value="beginner">Beginner - starting from scratch</option>
            <option value="intermediate">Intermediate - know the basics</option>
            <option value="advanced">Advanced - looking for mastery</option>
          </select>
        </div>
        <div>
          <Label className="text-muted-foreground mb-2 block">Available learning time per week</Label>
          <Input value={senseiData.availableTimePerWeek} onChange={e => setSenseiData({...senseiData, availableTimePerWeek: e.target.value})} placeholder="e.g. 5 hours" />
        </div>
        <div>
          <Label className="text-muted-foreground mb-2 block">Ultimate learning goal</Label>
          <Textarea value={senseiData.learningGoal} onChange={e => setSenseiData({...senseiData, learningGoal: e.target.value})} placeholder="Why do you want to learn these things?" />
        </div>
      </div>
      <Button variant="sensei" size="lg" className="w-full" onClick={handleSenseiSubmit} disabled={submitSensei.isPending}>
        Submit to Sensei
      </Button>
    </div>
  );

  const renderHassan = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label className="text-muted-foreground mb-2 block">Age</Label>
          <Input type="number" value={hassanData.age} onChange={e => setHassanData({...hassanData, age: e.target.value})} />
        </div>
        <div>
          <Label className="text-muted-foreground mb-2 block">Gender</Label>
          <select 
            className="flex h-11 w-full rounded-xl border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
            value={hassanData.gender}
            onChange={e => setHassanData({...hassanData, gender: e.target.value as any})}
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label className="text-muted-foreground mb-2 block">Height (cm)</Label>
          <Input type="number" value={hassanData.heightCm} onChange={e => setHassanData({...hassanData, heightCm: e.target.value})} />
        </div>
        <div>
          <Label className="text-muted-foreground mb-2 block">Weight (kg)</Label>
          <Input type="number" value={hassanData.weightKg} onChange={e => setHassanData({...hassanData, weightKg: e.target.value})} />
        </div>
      </div>
      <div>
        <Label className="text-muted-foreground mb-2 block">Primary Health Goal</Label>
        <select 
          className="flex h-11 w-full rounded-xl border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
          value={hassanData.healthGoal}
          onChange={e => setHassanData({...hassanData, healthGoal: e.target.value as any})}
        >
          <option value="lose_weight">Lose Weight</option>
          <option value="build_muscle">Build Muscle</option>
          <option value="increase_activity">Increase Activity</option>
          <option value="improve_fitness">General Fitness</option>
          <option value="maintain_health">Maintain Health</option>
        </select>
      </div>
      <Button variant="hassan" size="lg" className="w-full" onClick={handleHassanSubmit} disabled={submitHassan.isPending}>
        Submit to Hassan
      </Button>
    </div>
  );

  const renderDrNeo = () => (
    <div className="space-y-6">
      <div>
        <Label className="text-muted-foreground mb-2 block">What behavior do you want to improve?</Label>
        <Input value={drNeoData.improvementFocus} onChange={e => setDrNeoData({...drNeoData, improvementFocus: e.target.value})} placeholder="e.g. Stop procrastinating, wake up earlier" />
      </div>
      <div>
        <Label className="text-muted-foreground mb-2 block">Habits to break (comma separated)</Label>
        <Input value={drNeoData.habitsToChange} onChange={e => setDrNeoData({...drNeoData, habitsToChange: e.target.value})} placeholder="e.g. late night snacking, doomscrolling" />
      </div>
      
      <div className="space-y-4 pt-2">
        <div>
          <div className="flex justify-between mb-1">
            <Label className="text-muted-foreground">Current Focus Level</Label>
            <span className="text-sm font-medium text-drneo">{drNeoData.focusLevel}/5</span>
          </div>
          <input type="range" min="1" max="5" value={drNeoData.focusLevel} onChange={e => setDrNeoData({...drNeoData, focusLevel: e.target.value})} className="w-full accent-drneo" />
        </div>
        <div>
          <div className="flex justify-between mb-1">
            <Label className="text-muted-foreground">Current Stress Level</Label>
            <span className="text-sm font-medium text-drneo">{drNeoData.stressLevel}/5</span>
          </div>
          <input type="range" min="1" max="5" value={drNeoData.stressLevel} onChange={e => setDrNeoData({...drNeoData, stressLevel: e.target.value})} className="w-full accent-drneo" />
        </div>
        <div>
          <div className="flex justify-between mb-1">
            <Label className="text-muted-foreground">Sleep Quality</Label>
            <span className="text-sm font-medium text-drneo">{drNeoData.sleepQuality}/5</span>
          </div>
          <input type="range" min="1" max="5" value={drNeoData.sleepQuality} onChange={e => setDrNeoData({...drNeoData, sleepQuality: e.target.value})} className="w-full accent-drneo" />
        </div>
      </div>

      <Button variant="drneo" size="lg" className="w-full" onClick={handleDrNeoSubmit} disabled={submitDrNeo.isPending}>
        Submit to Dr. Neo
      </Button>
    </div>
  );

  const configs = {
    sensei: { name: "Sensei", title: "Learning Assessment", img: senseiImg, color: "text-sensei", bg: "bg-sensei/10", content: renderSensei() },
    hassan: { name: "Hassan", title: "Health Assessment", img: hassanImg, color: "text-hassan", bg: "bg-hassan/10", content: renderHassan() },
    drneo: { name: "Dr. Neo", title: "Behavior Assessment", img: drNeoImg, color: "text-drneo", bg: "bg-drneo/10", content: renderDrNeo() },
  };

  const current = configs[currentSpecialist];

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <div className={`w-16 h-16 rounded-2xl overflow-hidden shrink-0 border-2 shadow-md ${current.color.replace('text-', 'border-')}`}>
          <img src={current.img} alt={current.name} className="w-full h-full object-cover" />
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">{current.name}</h2>
          <h1 className={`text-3xl font-display font-bold ${current.color}`}>{current.title}</h1>
        </div>
      </div>

      <div className="bg-card border border-border p-6 md:p-8 rounded-3xl shadow-sm relative overflow-hidden">
        <div className={`absolute top-0 right-0 w-64 h-64 blur-3xl opacity-20 pointer-events-none rounded-full ${current.bg.replace('/10', '')}`} />
        
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSpecialist}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="relative z-10"
          >
            {current.content}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
