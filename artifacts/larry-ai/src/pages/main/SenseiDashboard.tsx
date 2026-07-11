import { useGetSenseiDashboard, useListLearningPaths, useStartLearningPath, useListStudyNotes, useCreateStudyNote, getListLearningPathsQueryKey, getGetSenseiDashboardQueryKey, getListStudyNotesQueryKey } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Input, Textarea } from "@/components/ui/forms";
import senseiImg from "@/assets/sensei.jpg";
import { PlayCircle, BookOpen, BrainCircuit, CheckCircle2, FileText, Plus } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";

export default function SenseiDashboard() {
  const queryClient = useQueryClient();
  const { data: dashboard } = useGetSenseiDashboard();
  const { data: paths } = useListLearningPaths();
  const { data: notes } = useListStudyNotes();
  const startPath = useStartLearningPath();
  const createNote = useCreateStudyNote();

  const [newNoteTitle, setNewNoteTitle] = useState("");
  const [newNoteContent, setNewNoteContent] = useState("");
  const [isWriting, setIsWriting] = useState(false);

  const handleStartPath = async (id: number) => {
    try {
      await startPath.mutateAsync({ id });
      queryClient.invalidateQueries({ queryKey: getListLearningPathsQueryKey() });
      queryClient.invalidateQueries({ queryKey: getGetSenseiDashboardQueryKey() });
      toast.success("Path started. Discipline is key.");
    } catch (err) {
      toast.error("Failed to start path.");
    }
  };

  const handleSaveNote = async () => {
    if (!newNoteTitle || !newNoteContent) return;
    try {
      await createNote.mutateAsync({
        data: { title: newNoteTitle, content: newNoteContent }
      });
      setNewNoteTitle("");
      setNewNoteContent("");
      setIsWriting(false);
      queryClient.invalidateQueries({ queryKey: getListStudyNotesQueryKey() });
      toast.success("Knowledge secured.");
    } catch (err) {
      toast.error("Failed to save note.");
    }
  };

  return (
    <div className="p-6 md:p-10 space-y-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-border">
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-lg border-2 border-sensei/20">
            <img src={senseiImg} alt="Sensei" className="w-full h-full object-cover" />
          </div>
          <div>
            <h1 className="text-3xl font-display font-bold text-sensei">The Dojo</h1>
            <p className="text-muted-foreground mt-1 max-w-md text-sm leading-relaxed">
              "Mastery is not an accident. It is a daily practice. Show me your focus."
            </p>
          </div>
        </div>
        
        <div className="bg-card border border-sensei/20 px-6 py-4 rounded-2xl shadow-sm flex items-center gap-6">
          <div>
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">Hours this week</p>
            <div className="text-2xl font-bold text-foreground flex items-center gap-2">
              <BrainCircuit className="text-sensei" size={20} />
              {dashboard?.learningHoursThisWeek || 0}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Content: Paths */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Active Path Spotlight */}
          {dashboard?.currentPathTitle ? (
            <Card className="bg-sensei/5 border-sensei/20 shadow-none">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <Badge variant="sensei">Current Focus</Badge>
                  <span className="text-sm font-medium text-sensei">{dashboard.currentPathProgress}% Complete</span>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-1">{dashboard.currentPathTitle}</h2>
                  <p className="text-muted-foreground">Current Lesson: {dashboard.currentLessonTitle || "Next module"}</p>
                </div>
                <Progress value={dashboard.currentPathProgress} className="h-2" indicatorClassName="bg-sensei" />
                <Button variant="sensei" className="w-full sm:w-auto">Resume Training</Button>
              </CardContent>
            </Card>
          ) : null}

          {/* All Paths */}
          <div>
            <h3 className="font-display font-bold text-xl mb-4 flex items-center gap-2">
              <BookOpen className="text-sensei" size={20} /> Curriculum
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {paths?.map(path => (
                <Card key={path.id} className="hover:border-sensei/50 transition-colors shadow-sm">
                  <CardContent className="p-5 flex flex-col h-full">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-foreground line-clamp-1">{path.title}</h4>
                      {path.status === 'completed' && <CheckCircle2 size={18} className="text-sensei shrink-0" />}
                    </div>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-1">{path.description}</p>
                    
                    {path.status === 'not_started' ? (
                      <Button variant="outline" size="sm" className="w-full text-sensei hover:bg-sensei hover:text-white" onClick={() => handleStartPath(path.id)}>
                        <PlayCircle size={16} className="mr-2" /> Begin Path
                      </Button>
                    ) : (
                      <div className="space-y-2 mt-auto">
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>{path.modulesCompleted}/{path.totalModules} modules</span>
                          <span>{path.progressPercent}%</span>
                        </div>
                        <Progress value={path.progressPercent} className="h-1.5" indicatorClassName="bg-sensei" />
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
              {!paths?.length && (
                <div className="col-span-full p-8 text-center text-muted-foreground bg-secondary/30 rounded-2xl border-dashed border">
                  No learning paths defined yet.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar: Notes */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-xl flex items-center gap-2">
              <FileText className="text-sensei" size={20} /> Study Notes
            </h3>
            {!isWriting && (
              <Button variant="ghost" size="icon" onClick={() => setIsWriting(true)} className="h-8 w-8 text-sensei hover:bg-sensei/10">
                <Plus size={18} />
              </Button>
            )}
          </div>

          {isWriting && (
            <Card className="border-sensei shadow-md ring-1 ring-sensei/20">
              <CardContent className="p-4 space-y-3">
                <Input 
                  placeholder="Topic / Title" 
                  value={newNoteTitle} 
                  onChange={e => setNewNoteTitle(e.target.value)}
                  className="font-bold text-lg border-none px-0 shadow-none focus-visible:ring-0"
                />
                <Textarea 
                  placeholder="Capture your insights..." 
                  value={newNoteContent}
                  onChange={e => setNewNoteContent(e.target.value)}
                  className="min-h-[120px] resize-none border-none px-0 shadow-none focus-visible:ring-0"
                />
                <div className="flex justify-end gap-2 pt-2 border-t">
                  <Button variant="ghost" size="sm" onClick={() => setIsWriting(false)}>Cancel</Button>
                  <Button variant="sensei" size="sm" onClick={handleSaveNote}>Save Note</Button>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="space-y-3">
            {notes?.map(note => (
              <Card key={note.id} className="bg-card shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-4">
                  <h4 className="font-semibold text-foreground mb-1">{note.title}</h4>
                  <p className="text-sm text-muted-foreground line-clamp-2">{note.content}</p>
                  <p className="text-xs text-muted-foreground/60 mt-3">{new Date(note.createdAt).toLocaleDateString()}</p>
                </CardContent>
              </Card>
            ))}
            {!notes?.length && !isWriting && (
              <p className="text-sm text-muted-foreground text-center py-6">Your mind is a sieve until you write it down.</p>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
