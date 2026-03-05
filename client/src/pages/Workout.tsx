import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Dumbbell, Clock, Flame, Plus, Check, ChevronDown, ChevronUp } from "lucide-react";
import { exercises } from "@/lib/fitnessData";
import type { WorkoutLog } from "@shared/schema";

const today = new Date().toISOString().split("T")[0];

export default function Workout() {
  const { data: workouts = [] } = useQuery<WorkoutLog[]>({
    queryKey: ["/api/workouts", today],
    queryFn: async () => {
      const res = await fetch(`/api/workouts?date=${today}`, { credentials: "include" });
      return res.json();
    },
  });
  const [selectedGroup, setSelectedGroup] = useState<typeof exercises[0] | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [logOpen, setLogOpen] = useState(false);
  const { toast } = useToast();
  const qc = useQueryClient();

  const logWorkoutMutation = useMutation({
    mutationFn: async (group: typeof exercises[0]) => {
      const res = await apiRequest("POST", "/api/workouts", {
        date: today,
        workoutName: `${group.muscleGroup} Workout`,
        muscleGroup: group.muscleGroup,
        durationMin: group.duration,
        caloriesBurned: group.caloriesBurned,
        exercises: group.exercises,
      });
      return res.json();
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["/api/workouts"] });
      toast({ title: "Workout logged! Great job! 💪" });
      setLogOpen(false);
    },
    onError: (e: any) => toast({ title: "Error", description: e.message, variant: "destructive" }),
  });

  const totalCaloriesBurned = workouts.reduce((s, w) => s + (w.caloriesBurned || 0), 0);

  return (
    <div className="min-h-screen bg-background pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Exercise Library</h1>
            <p className="text-muted-foreground mt-1">Workout plans for every muscle group — gym & home friendly</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-red-50 dark:bg-red-950/30 text-red-600 px-4 py-2 rounded-full">
              <Flame className="w-4 h-4" />
              <span className="text-sm font-semibold">{Math.round(totalCaloriesBurned)} cal burned today</span>
            </div>
          </div>
        </div>

        {/* Today's Workouts */}
        {workouts.length > 0 && (
          <div className="mb-8">
            <h2 className="text-lg font-bold text-foreground mb-3">Today's Workouts</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {workouts.map(w => (
                <Card key={w.id} className="border-card-border bg-gradient-to-br from-blue-500/10 to-indigo-500/10" data-testid={`workout-card-${w.id}`}>
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center">
                      <Dumbbell className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-foreground">{w.workoutName}</div>
                      <div className="text-xs text-muted-foreground">{w.muscleGroup} • {w.durationMin} min • {Math.round(w.caloriesBurned || 0)} cal</div>
                    </div>
                    <Check className="w-5 h-5 text-green-500" />
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Exercise Groups Grid */}
        <h2 className="text-xl font-bold text-foreground mb-4">Choose Your Workout</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {exercises.map(group => (
            <Card
              key={group.id}
              className={`border-card-border cursor-pointer transition-all hover:shadow-lg ${selectedGroup?.id === group.id ? "ring-2 ring-orange-500" : ""}`}
              onClick={() => setSelectedGroup(group.id === selectedGroup?.id ? null : group)}
              data-testid={`exercise-group-${group.id}`}
            >
              <CardContent className="p-5">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${group.color} flex items-center justify-center text-2xl mb-3`}>
                  {group.icon}
                </div>
                <h3 className="font-bold text-foreground mb-1">{group.muscleGroup}</h3>
                <div className="flex gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{group.duration} min</span>
                  <span className="flex items-center gap-1"><Flame className="w-3 h-3" />{group.caloriesBurned} cal</span>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{group.exercises.length} exercises</span>
                  {selectedGroup?.id === group.id
                    ? <ChevronUp className="w-4 h-4 text-orange-500" />
                    : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Selected Group Detail */}
        {selectedGroup && (
          <Card className="border-card-border mb-8 animate-fade-in">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${selectedGroup.color} flex items-center justify-center text-2xl`}>
                    {selectedGroup.icon}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-foreground">{selectedGroup.muscleGroup} Workout</h2>
                    <div className="flex gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{selectedGroup.duration} min</span>
                      <span className="flex items-center gap-1"><Flame className="w-4 h-4 text-red-500" />{selectedGroup.caloriesBurned} cal burned</span>
                    </div>
                  </div>
                </div>
                <Button
                  className="bg-gradient-to-r from-orange-500 to-red-500 text-white border-0 gap-2"
                  onClick={() => logWorkoutMutation.mutate(selectedGroup)}
                  disabled={logWorkoutMutation.isPending}
                  data-testid="btn-log-workout"
                >
                  <Plus className="w-4 h-4" />
                  {logWorkoutMutation.isPending ? "Logging..." : "Log This Workout"}
                </Button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-2 text-muted-foreground font-medium">#</th>
                      <th className="text-left py-2 text-muted-foreground font-medium">Exercise</th>
                      <th className="text-center py-2 text-muted-foreground font-medium">Sets</th>
                      <th className="text-center py-2 text-muted-foreground font-medium">Reps</th>
                      <th className="text-right py-2 text-muted-foreground font-medium">~Cal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedGroup.exercises.map((ex, idx) => (
                      <tr key={ex.name} className="border-b border-border last:border-0 hover:bg-muted/30">
                        <td className="py-3 text-muted-foreground">{idx + 1}</td>
                        <td className="py-3">
                          <span className="font-medium text-foreground">{ex.name}</span>
                        </td>
                        <td className="py-3 text-center">
                          <Badge variant="secondary">{ex.sets}</Badge>
                        </td>
                        <td className="py-3 text-center text-foreground">{ex.reps}</td>
                        <td className="py-3 text-right text-orange-500 font-semibold">~{ex.calories}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950/30 rounded-xl">
                <p className="text-sm font-semibold text-blue-700 dark:text-blue-400 mb-1">💡 Form Tips</p>
                <ul className="text-sm text-blue-600 dark:text-blue-300 space-y-1">
                  <li>• Warm up for 5-10 minutes before starting</li>
                  <li>• Focus on controlled movements, not just weight</li>
                  <li>• Rest 60-90 seconds between sets</li>
                  <li>• Stay hydrated — drink water between sets</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Workout Splits */}
        <div>
          <h2 className="text-xl font-bold text-foreground mb-4">Recommended Workout Splits</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Push-Pull-Legs (PPL)",
                days: "6 days/week",
                desc: "Best for muscle building. Separate muscle groups to maximize recovery.",
                schedule: ["Push (Chest/Shoulders/Triceps)", "Pull (Back/Biceps)", "Legs", "Rest", "Repeat"],
                color: "from-blue-500 to-indigo-500",
              },
              {
                title: "Upper-Lower Split",
                days: "4 days/week",
                desc: "Balanced split for intermediate lifters. Good for strength and muscle.",
                schedule: ["Upper body (Mon)", "Lower body (Tue)", "Rest (Wed)", "Upper body (Thu)", "Lower body (Fri)"],
                color: "from-green-500 to-teal-500",
              },
              {
                title: "Full Body 3x",
                days: "3 days/week",
                desc: "Great for beginners. Each session trains all muscle groups.",
                schedule: ["Full Body (Mon)", "Rest", "Full Body (Wed)", "Rest", "Full Body (Fri)"],
                color: "from-orange-500 to-red-500",
              },
            ].map(split => (
              <Card key={split.title} className="border-card-border">
                <div className={`h-1.5 bg-gradient-to-r ${split.color} rounded-t-xl`} />
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-bold text-foreground">{split.title}</h3>
                    <Badge variant="secondary" className="text-xs">{split.days}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">{split.desc}</p>
                  <ul className="space-y-1">
                    {split.schedule.map((s, i) => (
                      <li key={i} className="text-sm flex items-center gap-2 text-foreground">
                        <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${split.color}`} />
                        {s}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
