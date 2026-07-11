import { useState } from "react";
import { useLocation } from "wouter";
import { useSubmitLifestylePlan } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/forms";
import larryImg from "@/assets/larry.jpg";
import { motion } from "framer-motion";

export default function LifestylePlan() {
  const [, setLocation] = useLocation();
  const submitPlan = useSubmitLifestylePlan();

  const [formData, setFormData] = useState({
    wakeTime: "07:00",
    sleepTime: "23:00",
    learningTime: "1 hour",
    exerciseTime: "45 mins",
    developmentTime: "30 mins",
    scheduleStyle: "flexible" as const
  });

  const handleSubmit = async () => {
    try {
      await submitPlan.mutateAsync({
        data: formData
      });
      // The submitPlan returns the plan items, we could save them to state,
      // but they are also persisted. We'll just route to approval.
      setLocation("/onboarding/plan-approval");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4 border-b border-border pb-6">
        <div className="w-14 h-14 rounded-2xl overflow-hidden shrink-0 shadow-sm">
          <img src={larryImg} alt="Larry" className="w-full h-full object-cover" />
        </div>
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">Lifestyle Protocol</h1>
          <p className="text-sm text-muted-foreground">Let's build the scaffolding of your day.</p>
        </div>
      </div>

      <div className="space-y-8">
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label className="text-foreground font-medium">Target Wake Time</Label>
            <Input type="time" value={formData.wakeTime} onChange={e => setFormData({...formData, wakeTime: e.target.value})} className="text-lg" />
          </div>
          <div className="space-y-2">
            <Label className="text-foreground font-medium">Target Sleep Time</Label>
            <Input type="time" value={formData.sleepTime} onChange={e => setFormData({...formData, sleepTime: e.target.value})} className="text-lg" />
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="font-display font-bold text-lg text-foreground">Daily Time Allocations</h3>
          
          <div className="space-y-4">
            <div className="flex items-center gap-4 bg-sensei/5 p-4 rounded-2xl border border-sensei/10">
              <div className="w-10 h-10 rounded-xl bg-sensei/20 flex items-center justify-center text-sensei font-bold shrink-0">L</div>
              <div className="flex-1">
                <Label className="text-sensei font-semibold mb-1 block">Learning</Label>
                <Input value={formData.learningTime} onChange={e => setFormData({...formData, learningTime: e.target.value})} className="bg-background border-sensei/20 h-9" />
              </div>
            </div>

            <div className="flex items-center gap-4 bg-hassan/5 p-4 rounded-2xl border border-hassan/10">
              <div className="w-10 h-10 rounded-xl bg-hassan/20 flex items-center justify-center text-hassan font-bold shrink-0">E</div>
              <div className="flex-1">
                <Label className="text-hassan font-semibold mb-1 block">Exercise</Label>
                <Input value={formData.exerciseTime} onChange={e => setFormData({...formData, exerciseTime: e.target.value})} className="bg-background border-hassan/20 h-9" />
              </div>
            </div>

            <div className="flex items-center gap-4 bg-drneo/5 p-4 rounded-2xl border border-drneo/10">
              <div className="w-10 h-10 rounded-xl bg-drneo/20 flex items-center justify-center text-drneo font-bold shrink-0">D</div>
              <div className="flex-1">
                <Label className="text-drneo font-semibold mb-1 block">Development & Focus</Label>
                <Input value={formData.developmentTime} onChange={e => setFormData({...formData, developmentTime: e.target.value})} className="bg-background border-drneo/20 h-9" />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <Label className="text-foreground font-medium text-lg">Schedule Style</Label>
          <div className="grid grid-cols-2 gap-4">
            <button 
              className={`p-4 rounded-2xl border text-left transition-all ${formData.scheduleStyle === 'fixed' ? 'border-larry bg-larry/5 ring-1 ring-larry' : 'border-border bg-card hover:bg-accent'}`}
              onClick={() => setFormData({...formData, scheduleStyle: 'fixed'})}
            >
              <h4 className="font-bold mb-1">Fixed</h4>
              <p className="text-xs text-muted-foreground">Specific times for everything. Highly structured.</p>
            </button>
            <button 
              className={`p-4 rounded-2xl border text-left transition-all ${formData.scheduleStyle === 'flexible' ? 'border-larry bg-larry/5 ring-1 ring-larry' : 'border-border bg-card hover:bg-accent'}`}
              onClick={() => setFormData({...formData, scheduleStyle: 'flexible'})}
            >
              <h4 className="font-bold mb-1">Flexible</h4>
              <p className="text-xs text-muted-foreground">Block routing. Fits around your day dynamically.</p>
            </button>
          </div>
        </div>
      </div>

      <div className="pt-4">
        <Button variant="larry" size="lg" className="w-full shadow-lg shadow-larry/20" onClick={handleSubmit} disabled={submitPlan.isPending}>
          {submitPlan.isPending ? "Generating Plan..." : "Generate My Plan"}
        </Button>
      </div>
    </div>
  );
}
