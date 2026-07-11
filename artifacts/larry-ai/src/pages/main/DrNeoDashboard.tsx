import { useGetDrNeoDashboard, useListBehaviorPrograms, useListMoodEntries, useLogMood, getListMoodEntriesQueryKey } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/forms";
import drNeoImg from "@/assets/dr-neo.png";
import { Brain, Focus, Smile, Moon, ArrowRight } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

export default function DrNeoDashboard() {
  const queryClient = useQueryClient();
  const { data: dashboard } = useGetDrNeoDashboard();
  const { data: programs } = useListBehaviorPrograms();
  const { data: moods } = useListMoodEntries();
  const logMood = useLogMood();

  const [moodNote, setMoodNote] = useState("");
  const [selectedMood, setSelectedMood] = useState<any>(null);
  const [isLoggingMood, setIsLoggingMood] = useState(false);

  const handleLogMood = async () => {
    if (!selectedMood) return;
    try {
      await logMood.mutateAsync({
        data: { mood: selectedMood, note: moodNote }
      });
      setSelectedMood(null);
      setMoodNote("");
      setIsLoggingMood(false);
      queryClient.invalidateQueries({ queryKey: getListMoodEntriesQueryKey() });
      toast.success("State recorded.");
    } catch (err) {
      toast.error("Failed to log mood.");
    }
  };

  const moodEmojis: Record<string, string> = {
    great: "🚀", good: "✨", okay: "😐", low: "🔋", stressed: "🌩️"
  };

  return (
    <div className="p-6 md:p-10 space-y-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-border">
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-lg border-2 border-drneo/20">
            <img src={drNeoImg} alt="Dr. Neo" className="w-full h-full object-cover" />
          </div>
          <div>
            <h1 className="text-3xl font-display font-bold text-drneo">The Lab</h1>
            <p className="text-muted-foreground mt-1 max-w-md text-sm leading-relaxed">
              "We are what we repeatedly do. Excellence, then, is not an act, but a habit. Let's rewire."
            </p>
          </div>
        </div>
        
        <div className="bg-card border border-drneo/20 px-6 py-4 rounded-2xl shadow-sm flex items-center gap-6">
          <div>
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">Focus Score</p>
            <div className="text-2xl font-bold text-foreground flex items-center gap-2">
              <Focus className="text-drneo" size={20} />
              {dashboard?.focusScore || 0}/100
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Active Program */}
          {dashboard?.currentProgramTitle ? (
            <Card className="bg-drneo text-white border-transparent shadow-md relative overflow-hidden">
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
              <CardContent className="p-8 relative z-10">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <Badge className="bg-white/20 text-white hover:bg-white/30 border-none mb-4">Behavioral Protocol</Badge>
                    <h2 className="text-3xl font-display font-bold">{dashboard.currentProgramTitle}</h2>
                  </div>
                  <Brain className="opacity-50" size={40} />
                </div>
                
                <div className="bg-black/20 rounded-2xl p-5 mb-6 backdrop-blur-sm">
                  <p className="text-sm font-medium uppercase tracking-wider text-white/70 mb-2">Today's Session</p>
                  <p className="text-lg font-bold">{dashboard.todaySessionTitle || "No session scheduled"}</p>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm font-medium">
                    <span className="text-white/70">Protocol Completion</span>
                    <span>{dashboard.currentProgramProgress}%</span>
                  </div>
                  <Progress value={dashboard.currentProgramProgress} className="h-2 bg-black/20" indicatorClassName="bg-white" />
                </div>
              </CardContent>
            </Card>
          ) : null}

          {/* Behavior Programs List */}
          <div>
            <h3 className="font-display font-bold text-xl mb-4 text-foreground">Available Protocols</h3>
            <div className="space-y-3">
              {programs?.map(prog => (
                <Card key={prog.id} className="shadow-sm hover:border-drneo/50 transition-all">
                  <CardContent className="p-4 flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-foreground mb-1">{prog.title}</h4>
                      <p className="text-sm text-muted-foreground">{prog.description}</p>
                    </div>
                    {prog.status === 'in_progress' ? (
                      <Badge variant="drneo">Active</Badge>
                    ) : (
                      <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-drneo"><ArrowRight size={20} /></Button>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          
          {/* Mood Logger */}
          <Card className="shadow-sm border-drneo/10 bg-card">
            <CardContent className="p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2"><Smile size={18} className="text-drneo" /> Internal State</h3>
              
              {!isLoggingMood ? (
                <Button variant="outline" className="w-full border-dashed" onClick={() => setIsLoggingMood(true)}>
                  Record State
                </Button>
              ) : (
                <div className="space-y-4">
                  <div className="flex justify-between">
                    {Object.keys(moodEmojis).map(m => (
                      <button 
                        key={m}
                        onClick={() => setSelectedMood(m)}
                        className={`text-2xl p-2 rounded-xl transition-all ${selectedMood === m ? 'bg-drneo/20 scale-110' : 'hover:bg-secondary grayscale opacity-50 hover:grayscale-0 hover:opacity-100'}`}
                        title={m}
                      >
                        {moodEmojis[m]}
                      </button>
                    ))}
                  </div>
                  <Textarea 
                    placeholder="Briefly note what is influencing this state..." 
                    value={moodNote}
                    onChange={e => setMoodNote(e.target.value)}
                    className="h-20 text-sm"
                  />
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" className="flex-1" onClick={() => setIsLoggingMood(false)}>Cancel</Button>
                    <Button variant="drneo" size="sm" className="flex-1" onClick={handleLogMood} disabled={!selectedMood || logMood.isPending}>Save</Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recent Moods */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground pl-1">Recent States</h4>
            {moods?.slice(0, 5).map(entry => (
              <div key={entry.id} className="flex gap-4 p-3 rounded-2xl bg-secondary/30 items-center">
                <span className="text-2xl">{moodEmojis[entry.mood]}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-muted-foreground">{new Date(entry.date).toLocaleDateString()}</p>
                  {entry.note && <p className="text-sm font-medium truncate">{entry.note}</p>}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
