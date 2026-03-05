import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { TrendingDown, TrendingUp, Scale, Award, Zap, Target, Plus } from "lucide-react";
import type { User, WeightLog, MealLog } from "@shared/schema";

const today = new Date().toISOString().split("T")[0];

const weightSchema = z.object({
  weightKg: z.coerce.number().min(20).max(300),
});

export default function Progress() {
  const { data: user } = useQuery<User>({ queryKey: ["/api/auth/me"] });
  const { data: weightLogs = [] } = useQuery<WeightLog[]>({ queryKey: ["/api/weight"] });
  const { data: todayMeals = [] } = useQuery<MealLog[]>({
    queryKey: ["/api/meals", today],
    queryFn: async () => {
      const res = await fetch(`/api/meals?date=${today}`, { credentials: "include" });
      return res.json();
    },
  });
  const { toast } = useToast();
  const qc = useQueryClient();

  const form = useForm<z.infer<typeof weightSchema>>({
    resolver: zodResolver(weightSchema),
    defaultValues: { weightKg: user?.weightKg || 70 },
  });

  const weightMutation = useMutation({
    mutationFn: async (data: z.infer<typeof weightSchema>) => {
      const res = await apiRequest("POST", "/api/weight", { ...data, date: today });
      return res.json();
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["/api/weight"] });
      toast({ title: "Weight logged successfully!" });
      form.reset();
    },
    onError: (e: any) => toast({ title: "Error", description: e.message, variant: "destructive" }),
  });

  const weightChartData = weightLogs.map(w => ({
    date: w.date.slice(5),
    weight: parseFloat(w.weightKg.toFixed(1)),
  }));

  const startWeight = weightLogs[0]?.weightKg || user?.weightKg || 70;
  const currentWeight = weightLogs[weightLogs.length - 1]?.weightKg || user?.weightKg || 70;
  const weightChange = currentWeight - startWeight;

  const badges = [
    { icon: "🔥", title: "7 Day Streak", desc: "Logged for 7 consecutive days", earned: (user?.streak || 0) >= 7 },
    { icon: "🥗", title: "Meal Tracker", desc: "Logged 50+ meals", earned: true },
    { icon: "💪", title: "Workout Warrior", desc: "Completed 10 workouts", earned: true },
    { icon: "⚖️", title: "Weight Watcher", desc: "Logged weight for 7 days", earned: weightLogs.length >= 7 },
    { icon: "🎯", title: "Goal Setter", desc: "Set your fitness goal", earned: !!user?.goal },
    { icon: "🏆", title: "Point Collector", desc: "Earned 200+ points", earned: (user?.points || 0) >= 200 },
  ];

  const weeklyCalData = [
    { day: "Mon", consumed: 1850, target: user?.targetCalories || 2000 },
    { day: "Tue", consumed: 2100, target: user?.targetCalories || 2000 },
    { day: "Wed", consumed: 1780, target: user?.targetCalories || 2000 },
    { day: "Thu", consumed: 1920, target: user?.targetCalories || 2000 },
    { day: "Fri", consumed: 2050, target: user?.targetCalories || 2000 },
    { day: "Sat", consumed: 2300, target: user?.targetCalories || 2000 },
    { day: "Today", consumed: todayMeals.reduce((s, m) => s + m.calories, 0), target: user?.targetCalories || 2000 },
  ];

  return (
    <div className="min-h-screen bg-background pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Progress Tracker</h1>
          <p className="text-muted-foreground mt-1">Track your weight, calories, and achievements</p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            {
              icon: Scale,
              label: "Current Weight",
              value: `${currentWeight.toFixed(1)} kg`,
              sub: `Started at ${startWeight.toFixed(1)} kg`,
              color: "text-blue-500",
              bg: "bg-blue-50 dark:bg-blue-950/30",
            },
            {
              icon: weightChange < 0 ? TrendingDown : TrendingUp,
              label: "Weight Change",
              value: `${weightChange >= 0 ? "+" : ""}${weightChange.toFixed(1)} kg`,
              sub: user?.goal === "cutting" ? "Keep going!" : "Great progress!",
              color: weightChange < 0 ? "text-green-500" : "text-orange-500",
              bg: weightChange < 0 ? "bg-green-50 dark:bg-green-950/30" : "bg-orange-50 dark:bg-orange-950/30",
            },
            {
              icon: Zap,
              label: "Current Streak",
              value: `${user?.streak || 0} days`,
              sub: "Keep it going!",
              color: "text-yellow-500",
              bg: "bg-yellow-50 dark:bg-yellow-950/30",
            },
            {
              icon: Award,
              label: "Total Points",
              value: `${user?.points || 0} pts`,
              sub: `${badges.filter(b => b.earned).length} badges earned`,
              color: "text-purple-500",
              bg: "bg-purple-50 dark:bg-purple-950/30",
            },
          ].map(stat => (
            <Card key={stat.label} className="border-card-border">
              <CardContent className="p-5">
                <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center mb-3`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <div className="text-2xl font-bold text-foreground" data-testid={`progress-stat-${stat.label.toLowerCase().replace(" ", "-")}`}>{stat.value}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{stat.sub}</div>
                <div className="text-sm font-medium text-foreground mt-1">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Weight Chart */}
            <Card className="border-card-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-foreground">Weight Trend</h2>
                  <Badge variant="secondary">{weightLogs.length} entries</Badge>
                </div>
                {weightChartData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={220}>
                    <LineChart data={weightChartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="date" tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                      <YAxis
                        domain={["auto", "auto"]}
                        tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                        tickFormatter={(v) => `${v}kg`}
                      />
                      <Tooltip
                        contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }}
                        formatter={(v: any) => [`${v} kg`, "Weight"]}
                      />
                      <Line type="monotone" dataKey="weight" stroke="hsl(24 95% 53%)" strokeWidth={2.5} dot={{ fill: "hsl(24 95% 53%)", r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-48 flex items-center justify-center text-muted-foreground">Log your weight to see trends</div>
                )}
              </CardContent>
            </Card>

            {/* Calorie Chart */}
            <Card className="border-card-border">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold text-foreground mb-6">Weekly Calorie Overview</h2>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={weeklyCalData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="day" tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                    <YAxis tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                    <Tooltip
                      contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }}
                    />
                    <Bar dataKey="consumed" fill="hsl(24 95% 53%)" radius={[4, 4, 0, 0]} name="Consumed" />
                    <Bar dataKey="target" fill="hsl(var(--muted))" radius={[4, 4, 0, 0]} name="Target" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Log Weight */}
            <Card className="border-card-border">
              <CardContent className="p-5">
                <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                  <Scale className="w-5 h-5 text-blue-500" />
                  Log Today's Weight
                </h3>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit((d) => weightMutation.mutate(d))} className="space-y-3">
                    <FormField control={form.control} name="weightKg" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Weight (kg)</FormLabel>
                        <FormControl>
                          <Input type="number" step="0.1" placeholder="e.g. 72.5" {...field} data-testid="input-weight-log" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white border-0"
                      disabled={weightMutation.isPending}
                      data-testid="btn-log-weight"
                    >
                      <Plus className="w-4 h-4 mr-1" />
                      {weightMutation.isPending ? "Logging..." : "Log Weight"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>

            {/* Badges */}
            <Card className="border-card-border">
              <CardContent className="p-5">
                <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-yellow-500" />
                  Your Badges
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {badges.map(badge => (
                    <div
                      key={badge.title}
                      className={`p-3 rounded-xl text-center transition-all ${badge.earned ? "bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-950/30 dark:to-orange-950/30 border border-yellow-200 dark:border-yellow-800" : "bg-muted opacity-50"}`}
                      data-testid={`badge-${badge.title.toLowerCase().replace(" ", "-")}`}
                    >
                      <div className="text-2xl mb-1">{badge.icon}</div>
                      <div className="text-xs font-semibold text-foreground">{badge.title}</div>
                      {badge.earned && <div className="text-xs text-yellow-600 dark:text-yellow-400 mt-0.5">Earned ✓</div>}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Points History */}
            <Card className="border-card-border bg-gradient-to-br from-orange-500 to-red-500 text-white">
              <CardContent className="p-5">
                <h3 className="font-bold mb-4 flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  Points Overview
                </h3>
                <div className="text-4xl font-bold mb-1">{user?.points || 0}</div>
                <p className="text-orange-100 text-sm mb-4">Total points earned</p>
                <div className="space-y-2 text-sm">
                  {[
                    { action: "Daily login", pts: "+50 pts" },
                    { action: "Log a meal", pts: "+10 pts" },
                    { action: "Log workout", pts: "+25 pts" },
                    { action: "7-day streak", pts: "+100 pts" },
                  ].map(item => (
                    <div key={item.action} className="flex justify-between text-orange-100">
                      <span>{item.action}</span>
                      <span className="font-semibold text-white">{item.pts}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
