import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Flame, Target, TrendingUp, Dumbbell, ChefHat, Trophy, Zap, ArrowRight, Scale } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import type { User, MealLog, WorkoutLog } from "@shared/schema";

const today = new Date().toISOString().split("T")[0];

export default function Dashboard() {
  const { data: user, isLoading: userLoading } = useQuery<User>({ queryKey: ["/api/auth/me"] });
  const { data: meals = [], isLoading: mealsLoading } = useQuery<MealLog[]>({
    queryKey: ["/api/meals", today],
    queryFn: async () => {
      const res = await fetch(`/api/meals?date=${today}`, { credentials: "include" });
      return res.json();
    },
  });
  const { data: workouts = [] } = useQuery<WorkoutLog[]>({
    queryKey: ["/api/workouts", today],
    queryFn: async () => {
      const res = await fetch(`/api/workouts?date=${today}`, { credentials: "include" });
      return res.json();
    },
  });

  if (userLoading) return <DashboardSkeleton />;
  if (!user) return null;

  const totalCaloriesConsumed = meals.reduce((s, m) => s + m.calories, 0);
  const totalCaloriesBurned = workouts.reduce((s, w) => s + (w.caloriesBurned || 0), 0);
  const targetCalories = user.targetCalories || 2000;
  const netCalories = totalCaloriesConsumed - totalCaloriesBurned;
  const calorieProgress = Math.min((totalCaloriesConsumed / targetCalories) * 100, 100);

  const totalProtein = meals.reduce((s, m) => s + (m.protein || 0), 0);
  const totalCarbs = meals.reduce((s, m) => s + (m.carbs || 0), 0);
  const totalFat = meals.reduce((s, m) => s + (m.fat || 0), 0);

  const goalLabel = user.goal === "cutting" ? "Weight Loss" : user.goal === "bulking" ? "Muscle Gain" : "Maintenance";
  const goalColor = user.goal === "cutting" ? "text-blue-500" : user.goal === "bulking" ? "text-green-500" : "text-orange-500";

  const mealGroups = ["breakfast", "lunch", "snack", "dinner"].map(type => ({
    type,
    label: type.charAt(0).toUpperCase() + type.slice(1),
    items: meals.filter(m => m.mealType === type),
    calories: meals.filter(m => m.mealType === type).reduce((s, m) => s + m.calories, 0),
  }));

  return (
    <div className="min-h-screen bg-background pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              Hello, <span className="gradient-text">{user.name?.split(" ")[0] || user.username}</span>! 👋
            </h1>
            <p className="text-muted-foreground mt-1">
              {new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })} • Goal: <span className={`font-semibold ${goalColor}`}>{goalLabel}</span>
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-orange-100 dark:bg-orange-950/30 text-orange-600 px-4 py-2 rounded-full">
              <Zap className="w-4 h-4" />
              <span className="text-sm font-semibold">{user.streak || 0} day streak</span>
            </div>
            <div className="flex items-center gap-2 bg-yellow-100 dark:bg-yellow-950/30 text-yellow-600 px-4 py-2 rounded-full">
              <Trophy className="w-4 h-4" />
              <span className="text-sm font-semibold">{user.points || 0} pts</span>
            </div>
          </div>
        </div>

        {/* Calorie Ring + Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="col-span-2 lg:col-span-1 border-card-border">
            <CardContent className="p-6 text-center">
              <div className="relative inline-flex items-center justify-center w-28 h-28 mb-3">
                <svg className="w-28 h-28 -rotate-90" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="50" fill="none" stroke="hsl(var(--muted))" strokeWidth="10" />
                  <circle
                    cx="60" cy="60" r="50" fill="none"
                    stroke="url(#calGradient)" strokeWidth="10" strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 50}`}
                    strokeDashoffset={`${2 * Math.PI * 50 * (1 - calorieProgress / 100)}`}
                    style={{ transition: "stroke-dashoffset 0.5s ease" }}
                  />
                  <defs>
                    <linearGradient id="calGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="hsl(24 95% 53%)" />
                      <stop offset="100%" stopColor="hsl(14 90% 58%)" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute text-center">
                  <div className="text-xl font-bold text-foreground">{Math.round(totalCaloriesConsumed)}</div>
                  <div className="text-xs text-muted-foreground">consumed</div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">Target: <span className="font-semibold text-foreground">{Math.round(targetCalories)} cal</span></p>
              <p className="text-xs text-muted-foreground mt-1">
                {targetCalories - totalCaloriesConsumed > 0
                  ? `${Math.round(targetCalories - totalCaloriesConsumed)} cal remaining`
                  : `${Math.round(totalCaloriesConsumed - targetCalories)} cal over`}
              </p>
            </CardContent>
          </Card>

          {[
            { label: "Burned", value: Math.round(totalCaloriesBurned), unit: "cal", icon: Flame, color: "text-red-500", bg: "bg-red-50 dark:bg-red-950/30" },
            { label: "Net Calories", value: Math.round(netCalories), unit: "cal", icon: Scale, color: "text-blue-500", bg: "bg-blue-50 dark:bg-blue-950/30" },
            { label: "BMR", value: Math.round(user.bmr || 0), unit: "cal/day", icon: TrendingUp, color: "text-green-500", bg: "bg-green-50 dark:bg-green-950/30" },
          ].map(stat => (
            <Card key={stat.label} className="border-card-border">
              <CardContent className="p-6">
                <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center mb-3`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <div className="text-2xl font-bold text-foreground" data-testid={`stat-${stat.label.toLowerCase().replace(" ", "-")}`}>{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.unit}</div>
                <div className="text-sm font-medium text-foreground mt-1">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Macros */}
        <Card className="border-card-border mb-8">
          <CardContent className="p-6">
            <h3 className="font-semibold text-foreground mb-4">Today's Macros</h3>
            <div className="grid grid-cols-3 gap-6">
              {[
                { label: "Protein", value: Math.round(totalProtein), target: Math.round((targetCalories * 0.3) / 4), color: "bg-blue-500", unit: "g" },
                { label: "Carbs", value: Math.round(totalCarbs), target: Math.round((targetCalories * 0.45) / 4), color: "bg-orange-500", unit: "g" },
                { label: "Fat", value: Math.round(totalFat), target: Math.round((targetCalories * 0.25) / 9), color: "bg-yellow-500", unit: "g" },
              ].map(macro => (
                <div key={macro.label}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">{macro.label}</span>
                    <span className="font-semibold text-foreground">{macro.value}g / {macro.target}g</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className={`${macro.color} h-2 rounded-full transition-all`}
                      style={{ width: `${Math.min((macro.value / macro.target) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Today's Meals */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-foreground">Today's Meals</h2>
              <Link href="/diet">
                <Button variant="ghost" size="sm" className="gap-1 text-orange-500">
                  Log Meal <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>

            {mealGroups.map(group => (
              <Card key={group.type} className="border-card-border">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-medium text-foreground">{group.label}</span>
                    <span className="text-sm text-muted-foreground">{group.calories} cal</span>
                  </div>
                  {group.items.length === 0 ? (
                    <p className="text-sm text-muted-foreground italic">Nothing logged yet</p>
                  ) : (
                    <div className="space-y-2">
                      {group.items.map(m => (
                        <div key={m.id} className="flex justify-between text-sm py-1 border-b border-border last:border-0" data-testid={`meal-item-${m.id}`}>
                          <span className="text-foreground">{m.foodName}</span>
                          <span className="text-muted-foreground">{m.calories} cal</span>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Quick Actions + Workout Summary */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-foreground">Quick Actions</h2>

            <div className="grid grid-cols-2 gap-3">
              {[
                { href: "/diet", icon: ChefHat, label: "Log Meal", color: "from-orange-500 to-red-500" },
                { href: "/workout", icon: Dumbbell, label: "Log Workout", color: "from-blue-500 to-indigo-500" },
                { href: "/progress", icon: TrendingUp, label: "Log Weight", color: "from-green-500 to-teal-500" },
                { href: "/recipes", icon: ChefHat, label: "Recipes", color: "from-purple-500 to-pink-500" },
              ].map(action => (
                <Link key={action.label} href={action.href}>
                  <Card className="border-card-border hover:shadow-md transition-all cursor-pointer group">
                    <CardContent className="p-4 text-center">
                      <div className={`w-10 h-10 bg-gradient-to-br ${action.color} rounded-xl flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform`}>
                        <action.icon className="w-5 h-5 text-white" />
                      </div>
                      <p className="text-xs font-medium text-foreground">{action.label}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>

            <Card className="border-card-border">
              <CardContent className="p-4">
                <h3 className="font-semibold text-foreground mb-3">Today's Workouts</h3>
                {workouts.length === 0 ? (
                  <div className="text-center py-4">
                    <p className="text-sm text-muted-foreground">No workout logged today</p>
                    <Link href="/workout">
                      <Button size="sm" className="mt-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white border-0" data-testid="btn-log-workout">
                        Log Workout
                      </Button>
                    </Link>
                  </div>
                ) : workouts.map(w => (
                  <div key={w.id} className="py-2 border-b border-border last:border-0" data-testid={`workout-item-${w.id}`}>
                    <div className="font-medium text-sm text-foreground">{w.workoutName}</div>
                    <div className="text-xs text-muted-foreground">{w.muscleGroup} • {w.durationMin} min • {Math.round(w.caloriesBurned || 0)} cal</div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Profile Summary */}
            <Card className="border-card-border bg-gradient-to-br from-orange-500 to-red-500 text-white">
              <CardContent className="p-4">
                <h3 className="font-semibold mb-3">Your Stats</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="opacity-80">Weight</span><span className="font-semibold">{user.weightKg} kg</span></div>
                  <div className="flex justify-between"><span className="opacity-80">Height</span><span className="font-semibold">{user.heightCm} cm</span></div>
                  <div className="flex justify-between"><span className="opacity-80">TDEE</span><span className="font-semibold">{Math.round(user.tdee || 0)} cal</span></div>
                  <div className="flex justify-between"><span className="opacity-80">Target</span><span className="font-semibold">{Math.round(targetCalories)} cal/day</span></div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="min-h-screen bg-background pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Skeleton className="h-10 w-64 mb-2" />
        <Skeleton className="h-4 w-48 mb-8" />
        <div className="grid grid-cols-4 gap-4 mb-8">
          {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-40 rounded-xl" />)}
        </div>
        <Skeleton className="h-24 mb-8" />
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-24 rounded-xl" />)}
          </div>
          <div className="space-y-4">
            <Skeleton className="h-48 rounded-xl" />
            <Skeleton className="h-32 rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
