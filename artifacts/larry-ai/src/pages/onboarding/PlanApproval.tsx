import { useGetTodayPlan, useGetProfile } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import larryImg from "@/assets/larry.jpg";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";

export default function PlanApproval() {
  const { data: profile } = useGetProfile();
  // We'll just fetch today's plan to show a preview of what Larry built
  const { data: planItems, isLoading } = useGetTodayPlan({
    query: {
      enabled: !!profile?.lifestylePlanCompleted,
      queryKey: ["/api/plan/today"]
    }
  });

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center space-y-4 py-20">
        <div className="w-8 h-8 rounded-full border-4 border-larry border-t-transparent animate-spin" />
        <p className="text-muted-foreground font-medium animate-pulse">Larry is finalizing the details...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <div className="w-20 h-20 rounded-3xl mx-auto overflow-hidden shadow-xl mb-6">
          <img src={larryImg} alt="Larry" className="w-full h-full object-cover" />
        </div>
        <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground">
          Your blueprint is ready.
        </h1>
        <p className="text-lg text-muted-foreground max-w-sm mx-auto">
          We've distributed your time optimally. Here's a glimpse of how today is structured.
        </p>
      </div>

      <div className="space-y-3 max-h-[40vh] overflow-y-auto pr-2 no-scrollbar">
        {planItems?.length ? planItems.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="border border-border/50 shadow-sm bg-card hover:bg-accent/50 transition-colors">
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex flex-col items-center justify-center w-14 h-14 rounded-xl bg-secondary/50 shrink-0">
                    <Clock size={16} className="text-muted-foreground mb-1" />
                    <span className="text-xs font-bold text-foreground">{item.startTime}</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.durationMinutes} mins</p>
                  </div>
                </div>
                <Badge variant={item.character}>{item.character}</Badge>
              </CardContent>
            </Card>
          </motion.div>
        )) : (
          <div className="p-8 text-center bg-secondary/30 rounded-3xl border border-border border-dashed">
            <p className="text-muted-foreground">Your plan is being assembled in the background. You'll see it in the Command Center.</p>
          </div>
        )}
      </div>

      <div className="pt-6">
        <Link href="/" className="w-full block">
          <Button variant="larry" size="lg" className="w-full shadow-xl shadow-larry/20 group">
            Enter Command Center
            <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
          </Button>
        </Link>
      </div>
    </div>
  );
}
