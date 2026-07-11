import { useListTasks, useCreateTask, useUpdateTask, useDeleteTask, getListTasksQueryKey } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/forms";
import { CheckCircle2, Circle, Plus, Trash2, Calendar } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export default function LarryTasks() {
  const queryClient = useQueryClient();
  const { data: tasks } = useListTasks();
  const createTask = useCreateTask();
  const updateTask = useUpdateTask();
  const deleteTask = useDeleteTask();

  const [isAdding, setIsAdding] = useState(false);
  const [newTask, setNewTask] = useState({ title: "", description: "" });

  const handleCreate = async () => {
    if (!newTask.title) return;
    await createTask.mutateAsync({ data: newTask });
    setNewTask({ title: "", description: "" });
    setIsAdding(false);
    queryClient.invalidateQueries({ queryKey: getListTasksQueryKey() });
  };

  const handleToggle = async (id: number, completed: boolean) => {
    await updateTask.mutateAsync({ id, data: { completed: !completed } });
    queryClient.invalidateQueries({ queryKey: getListTasksQueryKey() });
  };

  const handleDelete = async (id: number) => {
    await deleteTask.mutateAsync({ id });
    queryClient.invalidateQueries({ queryKey: getListTasksQueryKey() });
  };

  const pendingTasks = tasks?.filter(t => !t.completed) || [];
  const completedTasks = tasks?.filter(t => t.completed) || [];

  return (
    <div className="p-6 md:p-10 max-w-4xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Tasks</h1>
          <p className="text-muted-foreground mt-1 text-sm">Dump it here. Larry will route it.</p>
        </div>
        <Button variant="larry" onClick={() => setIsAdding(true)} className="rounded-full px-6 shadow-md">
          <Plus size={18} className="mr-2" /> New Task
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
            <Card className="border-larry shadow-md ring-1 ring-larry/20 mb-6">
              <CardContent className="p-5 space-y-4">
                <Input 
                  autoFocus
                  placeholder="What needs to be done?" 
                  value={newTask.title}
                  onChange={e => setNewTask({...newTask, title: e.target.value})}
                  className="font-semibold text-lg"
                />
                <Textarea 
                  placeholder="Details (optional)" 
                  value={newTask.description}
                  onChange={e => setNewTask({...newTask, description: e.target.value})}
                  className="h-20"
                />
                <div className="flex justify-end gap-2">
                  <Button variant="ghost" onClick={() => setIsAdding(false)}>Cancel</Button>
                  <Button variant="larry" onClick={handleCreate} disabled={!newTask.title || createTask.isPending}>Add Task</Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-8">
        {/* Pending */}
        <div className="space-y-3">
          {pendingTasks.map(task => (
            <motion.div key={task.id} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <Card className="hover:border-larry/40 transition-colors shadow-sm group">
                <CardContent className="p-4 flex items-start gap-4">
                  <button onClick={() => handleToggle(task.id, task.completed)} className="mt-0.5 text-muted-foreground hover:text-larry transition-colors shrink-0">
                    <Circle size={22} />
                  </button>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-foreground text-base leading-tight">{task.title}</h4>
                    {task.description && <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{task.description}</p>}
                  </div>
                  <button onClick={() => handleDelete(task.id)} className="text-muted-foreground/30 hover:text-destructive opacity-0 group-hover:opacity-100 transition-all">
                    <Trash2 size={18} />
                  </button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
          {!pendingTasks.length && !isAdding && (
            <div className="p-10 text-center border border-dashed rounded-3xl bg-secondary/30">
              <p className="text-muted-foreground">Inbox zero. Enjoy the silence.</p>
            </div>
          )}
        </div>

        {/* Completed */}
        {completedTasks.length > 0 && (
          <div className="space-y-3 pt-6 border-t border-border">
            <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground px-2">Completed</h3>
            {completedTasks.map(task => (
              <motion.div key={task.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <Card className="bg-secondary/30 border-transparent shadow-none">
                  <CardContent className="p-3 px-4 flex items-center gap-4">
                    <button onClick={() => handleToggle(task.id, task.completed)} className="text-larry shrink-0">
                      <CheckCircle2 size={20} />
                    </button>
                    <h4 className="font-medium text-muted-foreground line-through flex-1 truncate">{task.title}</h4>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
