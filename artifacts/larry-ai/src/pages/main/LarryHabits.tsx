import { useListHabits, useCreateHabit, useCheckinHabit, getListHabitsQueryKey } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Flame, Check, Target, Plus } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/forms";

export default function LarryHabits() {
  const queryClient = useQueryClient();
  const { data: habits } = useListHabits();
  const createHabit = useCreateHabit();
  const checkinHabit = useCheckinHabit();

  const [isAdding, setIsAdding] = useState(false);
  const [newHabitTitle, setNewHabitTitle] = useState("");
  const [newHabitCat, setNewHabitCat] = useState<"learning"|"health"|"behavior"|"personal">("personal");

  const handleCreate = async () => {
    if (!newHabitTitle) return;
    await createHabit.mutateAsync({ data: { title: newHabitTitle, category: newHabitCat } });
    setNewHabitTitle("");
    setIsAdding(false);
    queryClient.invalidateQueries({ queryKey: getListHabitsQueryKey() });
  };

  const handleCheckin = async (id: number) => {
    await checkinHabit.mutateAsync({ id });
    queryClient.invalidateQueries({ queryKey: getListHabitsQueryKey() });
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Habits</h1>
          <p className="text-muted-foreground mt-1 text-sm">Consistency is the only metric.</p>
        </div>
        <Button variant="larry" onClick={() => setIsAdding(true)} className="rounded-full px-6 shadow-md">
          <Plus size={18} className="mr-2" /> New Habit
        </Button>
      </div>

      <AnimatePresence>
        {isAdding && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <Card className="border-larry shadow-md ring-1 ring-larry/20 mb-6 bg-card">
              <CardContent className="p-5 space-y-4">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1 block">Habit Name</label>
                  <Input 
                    autoFocus
                    placeholder="e.g. Read 10 pages, Drink 2L water" 
                    value={newHabitTitle}
                    onChange={e => setNewHabitTitle(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2 block">Category</label>
                  <div className="flex gap-2">
                    {(['personal', 'learning', 'health', 'behavior'] as const).map(cat => (
                      <Badge 
                        key={cat} 
                        variant={newHabitCat === cat ? (cat === 'personal' ? 'larry' : cat === 'learning' ? 'sensei' : cat === 'health' ? 'hassan' : 'drneo') : 'outline'}
                        className="cursor-pointer capitalize px-3 py-1.5"
                        onClick={() => setNewHabitCat(cat)}
                      >
                        {cat}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <Button variant="ghost" onClick={() => setIsAdding(false)}>Cancel</Button>
                  <Button variant="larry" onClick={handleCreate} disabled={!newHabitTitle || createHabit.isPending}>Add Habit</Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {habits?.map(habit => {
          // Simplistic check for demo purposes
          const isDoneToday = habit.lastCheckinDate?.startsWith(today);
          const catColor = habit.category === 'personal' ? 'text-larry' : habit.category === 'learning' ? 'text-sensei' : habit.category === 'health' ? 'text-hassan' : 'text-drneo';
          const badgeVariant = habit.category === 'personal' ? 'larry' : habit.category;

          return (
            <Card key={habit.id} className="shadow-sm hover:shadow-md transition-all flex flex-col h-full">
              <CardContent className="p-5 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-4">
                  <Badge variant={badgeVariant as any} className="capitalize">{habit.category}</Badge>
                  <div className="flex items-center gap-1 font-bold text-orange-500 bg-orange-500/10 px-2 py-0.5 rounded-md text-sm">
                    <Flame size={14} className="fill-orange-500" /> {habit.streak}
                  </div>
                </div>
                
                <h3 className="font-bold text-lg mb-6 flex-1 text-foreground leading-tight">{habit.title}</h3>
                
                <div className="space-y-4 mt-auto">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-medium text-muted-foreground">
                      <span>Completion Rate</span>
                      <span>{Math.round(habit.completionRate)}%</span>
                    </div>
                    <Progress value={habit.completionRate} className="h-1.5" indicatorClassName={`bg-${habit.category === 'personal' ? 'larry' : habit.category}`} />
                  </div>
                  
                  <Button 
                    className={`w-full justify-center gap-2 transition-all ${isDoneToday ? 'bg-secondary text-muted-foreground hover:bg-secondary border-none' : ''}`}
                    variant={isDoneToday ? 'outline' : badgeVariant as any}
                    onClick={() => !isDoneToday && handleCheckin(habit.id)}
                    disabled={isDoneToday}
                  >
                    {isDoneToday ? (
                      <><Check size={16} /> Completed</>
                    ) : (
                      <><Target size={16} /> Check In</>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}

        {!habits?.length && !isAdding && (
          <div className="col-span-full p-12 text-center border-2 border-dashed rounded-3xl bg-secondary/20">
            <Target size={40} className="mx-auto text-muted-foreground/50 mb-4" />
            <h3 className="text-xl font-bold mb-2">No habits tracked.</h3>
            <p className="text-muted-foreground mb-6">Start building your foundation.</p>
            <Button variant="larry" onClick={() => setIsAdding(true)}>Create First Habit</Button>
          </div>
        )}
      </div>
    </div>
  );
}
