import { useGetLarryDashboard, useGetTodayPlan, useCompletePlanItem, getGetTodayPlanQueryKey, getGetLarryDashboardQueryKey } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, Circle, Clock, Flame, Star, Award } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { cn } from "@/lib/utils";
import larryImg from "@/assets/larry.jpg";

export default function LarryDashboard() {
  const queryClient = useQueryClient();
  const { data: dashboard, isLoading: dashLoading } = useGetLarryDashboard();
  const { data: todayPlan, isLoading: planLoading } = useGetTodayPlan();
  const completeItem = useCompletePlanItem();

  const handleComplete = async (id: number, currentCompleted: boolean) => {
    if (currentCompleted) return;
    await completeItem.mutateAsync({ id, data: { completed: true } });
    queryClient.invalidateQueries({ queryKey: getGetTodayPlanQueryKey() });
    queryClient.invalidateQueries({ queryKey: getGetLarryDashboardQueryKey() });
  };

  if (dashLoading || planLoading) {
    return <div className="p-8 animate-pulse text-muted-foreground">Syncing command center...</div>;
  }

  const completionPct = dashboard?.todayCompletionPercent || 0;

  return (
    <div className="p-6 md:p-10 space-y-8 max-w-5xl mx-auto">
      
      {/* Hero Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-lg border-2 border-background">
            <img src={larryImg} alt="Larry" className="w-full h-full object-cover" />
          </div>
          <div>
            <h1 className="text-3xl font-display font-bold text-foreground">Command Center</h1>
            <p className="text-muted-foreground mt-1">
              {completionPct >= 100 ? "All blocks cleared. Excellent day." : 
               completionPct > 50 ? "Making solid progress. Keep pushing." : 
               "Let's get this day structured."}
            </p>
          </div>
        </div>
        
        {/* Stats Row */}
        <div className="flex gap-4">
          <div className="bg-card border px-4 py-3 rounded-2xl shadow-sm flex flex-col items-center min-w-[90px]">
            <div className="text-larry font-bold text-2xl flex items-center gap-1">
              <Star size={18} className="fill-larry" />
              {dashboard?.level || 1}
            </div>
            <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider mt-1">Level</span>
          </div>
          <div className="bg-card border px-4 py-3 rounded-2xl shadow-sm flex flex-col items-center min-w-[90px]">
            <div className="text-orange-500 font-bold text-2xl flex items-center gap-1">
              <Flame size={18} className="fill-orange-500" />
              {dashboard?.streak || 0}
            </div>
            <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider mt-1">Streak</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Column */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Now & Next */}
          <div className="grid sm:grid-cols-2 gap-4">
            <Card className="bg-larry text-white border-transparent shadow-md">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="secondary" className="bg-white/20 text-white hover:bg-white/30 border-none">Current Task</Badge>
                  <Clock size={18} className="opacity-70" />
                </div>
                <h3 className="text-xl font-bold mb-2">
                  {dashboard?.currentTaskTitle || "Free Time"}
                </h3>
                {dashboard?.currentTaskTitle && (
                  <p className="text-sm opacity-80">Stay locked in.</p>
                )}
              </CardContent>
            </Card>

            <Card className="bg-card shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="outline">Up Next</Badge>
                  <span className="text-sm font-medium text-muted-foreground">{dashboard?.nextSessionTime || "--:--"}</span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {dashboard?.nextSessionTitle || "No scheduled sessions"}
                </h3>
                <p className="text-sm text-muted-foreground">Prepare mentally.</p>
              </CardContent>
            </Card>
          </div>

          {/* Today's Protocol */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-display font-bold">Today's Protocol</h2>
              <span className="text-sm font-medium text-muted-foreground">{todayPlan?.length || 0} blocks</span>
            </div>

            <div className="space-y-3">
              {todayPlan?.map((item) => (
                <div 
                  key={item.id}
                  className={cn(
                    "flex items-center gap-4 p-4 rounded-2xl border transition-all",
                    item.completed ? "bg-secondary/50 border-transparent opacity-60" : "bg-card border-border shadow-sm hover:shadow-md"
                  )}
                >
                  <button 
                    onClick={() => handleComplete(item.id, item.completed)}
                    className="shrink-0 text-muted-foreground hover:text-larry transition-colors"
                  >
                    {item.completed ? 
                      <CheckCircle2 size={24} className="text-larry" /> : 
                      <Circle size={24} />
                    }
                  </button>
                  
                  <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h4 className={cn("font-semibold text-base truncate", item.completed && "line-through")}>
                        {item.title}
                      </h4>
                      <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                        <Clock size={14} />
                        <span>{item.startTime} • {item.durationMinutes}m</span>
                      </div>
                    </div>
                    <Badge variant={item.character} className="w-fit">{item.category}</Badge>
                  </div>
                </div>
              ))}
              
              {!todayPlan?.length && (
                <div className="p-10 text-center rounded-3xl border border-dashed border-border bg-secondary/20">
                  <p className="text-muted-foreground">No blocks scheduled for today.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* Progress Card */}
          <Card className="shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg">Daily Completion</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end justify-between mb-2">
                <span className="text-3xl font-display font-bold text-foreground">{Math.round(completionPct)}%</span>
              </div>
              <Progress value={completionPct} className="h-3 bg-secondary" indicatorClassName="bg-larry" />
              <p className="text-sm text-muted-foreground mt-4">
                XP: {dashboard?.xp || 0}
              </p>
            </CardContent>
          </Card>

          {/* Quick Actions (Simulated) */}
          <Card className="shadow-sm bg-accent/20 border-accent/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm uppercase tracking-widest text-muted-foreground">Coordinator Logs</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-larry mt-1.5 shrink-0" />
                <p className="text-sm text-foreground leading-snug">"Sensei noted you missed learning time yesterday. We're double-blocking it today."</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-hassan mt-1.5 shrink-0" />
                <p className="text-sm text-foreground leading-snug">"Hydration goal hit early. Good job."</p>
              </div>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}
