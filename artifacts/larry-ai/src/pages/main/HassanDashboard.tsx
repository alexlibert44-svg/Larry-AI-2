import { useGetHassanDashboard, useListTrainingPrograms, useGetWaterToday, useLogWater, getGetWaterTodayQueryKey, getGetHassanDashboardQueryKey } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import hassanImg from "@/assets/hassan.png";
import { Activity, Droplet, Dumbbell, CalendarDays, Plus } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export default function HassanDashboard() {
  const queryClient = useQueryClient();
  const { data: dashboard } = useGetHassanDashboard();
  const { data: programs } = useListTrainingPrograms();
  const { data: water } = useGetWaterToday();
  const logWater = useLogWater();

  const handleLogWater = async () => {
    try {
      await logWater.mutateAsync({ data: { glasses: 1 } });
      queryClient.invalidateQueries({ queryKey: getGetWaterTodayQueryKey() });
      queryClient.invalidateQueries({ queryKey: getGetHassanDashboardQueryKey() });
      toast.success("+1 Glass logged.");
    } catch (err) {
      toast.error("Failed to log water.");
    }
  };

  const waterPct = water ? Math.min(100, (water.glassesConsumed / water.dailyGoal) * 100) : 0;

  return (
    <div className="p-6 md:p-10 space-y-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-border">
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-lg border-2 border-hassan/20">
            <img src={hassanImg} alt="Hassan" className="w-full h-full object-cover" />
          </div>
          <div>
            <h1 className="text-3xl font-display font-bold text-hassan">The Iron Temple</h1>
            <p className="text-muted-foreground mt-1 max-w-md text-sm leading-relaxed">
              "The body feeds the mind. You neglect one, you lose both. Let's move."
            </p>
          </div>
        </div>
        
        <div className="flex gap-3">
          <div className="bg-card border border-hassan/20 px-4 py-3 rounded-2xl shadow-sm flex flex-col items-center min-w-[100px]">
            <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">Streak</span>
            <div className="text-2xl font-bold text-foreground flex items-center gap-1.5">
              <Activity className="text-hassan" size={20} />
              {dashboard?.streakDays || 0}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Active Program */}
          {dashboard?.currentProgramTitle ? (
            <Card className="bg-card shadow-sm border border-hassan/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-hassan/5 rounded-bl-full pointer-events-none" />
              <CardContent className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <Badge variant="hassan" className="mb-3">Active Regimen</Badge>
                    <h2 className="text-3xl font-display font-bold text-foreground">{dashboard.currentProgramTitle}</h2>
                  </div>
                  <Dumbbell className="text-hassan opacity-50" size={48} />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm font-medium">
                    <span className="text-muted-foreground">Program Progress</span>
                    <span className="text-hassan">{dashboard.currentProgramProgress}%</span>
                  </div>
                  <Progress value={dashboard.currentProgramProgress} className="h-3" indicatorClassName="bg-hassan" />
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="bg-secondary/30 shadow-none border-dashed">
              <CardContent className="p-8 text-center text-muted-foreground">
                No active training program. Ask Hassan to assign one.
              </CardContent>
            </Card>
          )}

          {/* Programs Library */}
          <div>
            <h3 className="font-display font-bold text-xl mb-4 flex items-center gap-2">
              <CalendarDays className="text-hassan" size={20} /> Programs
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {programs?.map(prog => (
                <Card key={prog.id} className="shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-5">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-bold text-foreground">{prog.title}</h4>
                    </div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-4 font-semibold">{prog.goal}</p>
                    <div className="flex justify-between items-end">
                      <div className="text-sm text-muted-foreground">
                        {prog.daysRemaining} days left
                      </div>
                      <Badge variant="secondary" className="capitalize">{prog.status.replace('_', ' ')}</Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          
          {/* Hydration */}
          <Card className="shadow-sm border-blue-500/20 bg-gradient-to-b from-card to-blue-500/5">
            <CardContent className="p-6 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center mb-4">
                <Droplet size={32} className="text-blue-500 fill-blue-500/20" />
              </div>
              <h3 className="font-bold text-lg mb-1">Hydration</h3>
              <p className="text-sm text-muted-foreground mb-6">
                {water?.glassesConsumed || 0} / {water?.dailyGoal || 8} glasses today
              </p>
              
              <Progress value={waterPct} className="h-2 w-full mb-6" indicatorClassName="bg-blue-500" />
              
              <Button 
                variant="outline" 
                className="w-full border-blue-500/30 text-blue-600 hover:bg-blue-500 hover:text-white"
                onClick={handleLogWater}
                disabled={logWater.isPending}
              >
                <Plus size={16} className="mr-2" /> Log Water
              </Button>
            </CardContent>
          </Card>

          {/* Mini Logs */}
          <Card className="shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm uppercase tracking-widest text-muted-foreground">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground italic">Connect wearables or log workouts via chat with Hassan to see history here.</p>
            </CardContent>
          </Card>

        </div>
      </div>
    </div>
  );
}
