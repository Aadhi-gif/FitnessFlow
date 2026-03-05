import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { apiRequest } from "@/lib/queryClient";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { ChefHat, Plus, Trash2, Calendar, Leaf, Info } from "lucide-react";
import { indianFoods, weeklyMealPlans, momCookingTips } from "@/lib/fitnessData";
import type { User, MealLog } from "@shared/schema";

const today = new Date().toISOString().split("T")[0];

const logMealSchema = z.object({
  mealType: z.enum(["breakfast", "lunch", "snack", "dinner"]),
  foodName: z.string().min(1, "Food name required"),
  calories: z.coerce.number().min(1),
  protein: z.coerce.number().min(0).default(0),
  carbs: z.coerce.number().min(0).default(0),
  fat: z.coerce.number().min(0).default(0),
  quantity: z.coerce.number().min(0.1).default(1),
  unit: z.string().default("serving"),
});

export default function DietPlan() {
  const { data: user } = useQuery<User>({ queryKey: ["/api/auth/me"] });
  const { data: meals = [] } = useQuery<MealLog[]>({
    queryKey: ["/api/meals", today],
    queryFn: async () => {
      const res = await fetch(`/api/meals?date=${today}`, { credentials: "include" });
      return res.json();
    },
  });
  const [logOpen, setLogOpen] = useState(false);
  const [selectedFood, setSelectedFood] = useState<any>(null);
  const { toast } = useToast();
  const qc = useQueryClient();

  const goal = (user?.goal || "maintain") as keyof typeof weeklyMealPlans;
  const weekPlan = weeklyMealPlans[goal] || weeklyMealPlans.maintain;

  const form = useForm<z.infer<typeof logMealSchema>>({
    resolver: zodResolver(logMealSchema),
    defaultValues: { mealType: "breakfast", foodName: "", calories: 0, protein: 0, carbs: 0, fat: 0, quantity: 1, unit: "serving" },
  });

  const logMealMutation = useMutation({
    mutationFn: async (data: z.infer<typeof logMealSchema>) => {
      const res = await apiRequest("POST", "/api/meals", { ...data, date: today });
      return res.json();
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["/api/meals"] });
      toast({ title: "Meal logged successfully!" });
      setLogOpen(false);
      form.reset();
    },
    onError: (e: any) => toast({ title: "Error", description: e.message, variant: "destructive" }),
  });

  const deleteMealMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/meals/${id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["/api/meals"] }),
  });

  const handleFoodSelect = (food: any) => {
    setSelectedFood(food);
    form.setValue("foodName", food.name);
    form.setValue("calories", food.calories);
    form.setValue("protein", food.protein);
    form.setValue("carbs", food.carbs);
    form.setValue("fat", food.fat);
  };

  const totalCalories = meals.reduce((s, m) => s + m.calories, 0);
  const targetCalories = user?.targetCalories || 2000;

  return (
    <div className="min-h-screen bg-background pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Diet Plan</h1>
            <p className="text-muted-foreground mt-1">
              Personalized Indian meal plan for <span className="font-semibold text-orange-500 capitalize">{goal} • {Math.round(targetCalories)} cal/day</span>
            </p>
          </div>
          <Dialog open={logOpen} onOpenChange={setLogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-orange-500 to-red-500 text-white border-0 gap-2" data-testid="btn-log-meal">
                <Plus className="w-4 h-4" /> Log a Meal
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Log a Meal</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-foreground mb-3">Quick Select Indian Foods:</p>
                  <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto">
                    {Object.entries(indianFoods).flatMap(([type, foods]) =>
                      foods.map(f => (
                        <button
                          key={f.name}
                          onClick={() => { handleFoodSelect(f); form.setValue("mealType", type as any); }}
                          className={`text-left p-2 rounded-lg border text-xs hover:border-orange-500 transition-colors ${selectedFood?.name === f.name ? "border-orange-500 bg-orange-50 dark:bg-orange-950/30" : "border-border"}`}
                          data-testid={`food-option-${f.name.toLowerCase().replace(/\s+/g, "-")}`}
                        >
                          <div className="font-medium text-foreground truncate">{f.name}</div>
                          <div className="text-muted-foreground">{f.calories} cal • {f.protein}g P</div>
                        </button>
                      ))
                    )}
                  </div>
                </div>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit((d) => logMealMutation.mutate(d))} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <FormField control={form.control} name="mealType" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Meal Type</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl><SelectTrigger data-testid="select-meal-type"><SelectValue /></SelectTrigger></FormControl>
                            <SelectContent>
                              <SelectItem value="breakfast">Breakfast</SelectItem>
                              <SelectItem value="lunch">Lunch</SelectItem>
                              <SelectItem value="snack">Snack</SelectItem>
                              <SelectItem value="dinner">Dinner</SelectItem>
                            </SelectContent>
                          </Select>
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="foodName" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Food Name</FormLabel>
                          <FormControl><Input placeholder="e.g. Dal roti" {...field} data-testid="input-food-name" /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                    </div>
                    <div className="grid grid-cols-4 gap-3">
                      <FormField control={form.control} name="calories" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Calories</FormLabel>
                          <FormControl><Input type="number" {...field} data-testid="input-calories" /></FormControl>
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="protein" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Protein (g)</FormLabel>
                          <FormControl><Input type="number" {...field} data-testid="input-protein" /></FormControl>
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="carbs" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Carbs (g)</FormLabel>
                          <FormControl><Input type="number" {...field} data-testid="input-carbs" /></FormControl>
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="fat" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Fat (g)</FormLabel>
                          <FormControl><Input type="number" {...field} data-testid="input-fat" /></FormControl>
                        </FormItem>
                      )} />
                    </div>
                    <Button type="submit" className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white border-0" disabled={logMealMutation.isPending} data-testid="btn-submit-meal">
                      {logMealMutation.isPending ? "Logging..." : "Log Meal"}
                    </Button>
                  </form>
                </Form>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <Tabs defaultValue="today" className="space-y-6">
          <TabsList className="bg-muted">
            <TabsTrigger value="today" data-testid="tab-today">Today's Log</TabsTrigger>
            <TabsTrigger value="weekly" data-testid="tab-weekly">Weekly Plan</TabsTrigger>
            <TabsTrigger value="mom" data-testid="tab-mom">Mom's Tips</TabsTrigger>
          </TabsList>

          {/* Today's Log */}
          <TabsContent value="today" className="space-y-4">
            <Card className="border-card-border">
              <CardContent className="p-4">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-foreground">Total Today</span>
                  <div className="flex items-center gap-4">
                    <span className="text-2xl font-bold text-orange-500">{Math.round(totalCalories)}</span>
                    <span className="text-muted-foreground">/ {Math.round(targetCalories)} cal</span>
                  </div>
                </div>
                <div className="mt-2 w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full transition-all"
                    style={{ width: `${Math.min((totalCalories / targetCalories) * 100, 100)}%` }}
                  />
                </div>
              </CardContent>
            </Card>

            {["breakfast", "lunch", "snack", "dinner"].map(type => {
              const typeMeals = meals.filter(m => m.mealType === type);
              const typeCalories = typeMeals.reduce((s, m) => s + m.calories, 0);
              return (
                <Card key={type} className="border-card-border">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold text-foreground capitalize">{type}</h3>
                      <Badge variant="secondary">{Math.round(typeCalories)} cal</Badge>
                    </div>
                    {typeMeals.length === 0 ? (
                      <p className="text-sm text-muted-foreground italic py-2">Nothing logged — click "Log a Meal" to add</p>
                    ) : (
                      <div className="space-y-2">
                        {typeMeals.map(m => (
                          <div key={m.id} className="flex items-center justify-between p-2 bg-muted/50 rounded-lg" data-testid={`meal-log-${m.id}`}>
                            <div className="flex-1">
                              <span className="text-sm font-medium text-foreground">{m.foodName}</span>
                              <div className="text-xs text-muted-foreground">
                                P: {m.protein}g • C: {m.carbs}g • F: {m.fat}g
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="text-sm font-semibold text-orange-500">{m.calories} cal</span>
                              <button
                                onClick={() => deleteMealMutation.mutate(m.id)}
                                className="text-muted-foreground hover:text-destructive transition-colors"
                                data-testid={`btn-delete-meal-${m.id}`}
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </TabsContent>

          {/* Weekly Plan */}
          <TabsContent value="weekly">
            <div className="mb-6">
              <div className="flex items-center gap-3 p-4 bg-orange-50 dark:bg-orange-950/30 rounded-xl mb-4">
                <Info className="w-5 h-5 text-orange-500 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-foreground">{weekPlan.description}</p>
                  <p className="text-xs text-muted-foreground">Target: ~{weekPlan.targetCalories} calories/day</p>
                </div>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {weekPlan.days.map(day => (
                <Card key={day.day} className="border-card-border">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Calendar className="w-4 h-4 text-orange-500" />
                      <h3 className="font-bold text-foreground">{day.day}</h3>
                    </div>
                    <div className="space-y-2">
                      {[
                        { label: "Breakfast", food: day.breakfast, color: "bg-orange-100 dark:bg-orange-950/30 text-orange-700 dark:text-orange-400" },
                        { label: "Lunch", food: day.lunch, color: "bg-blue-100 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400" },
                        { label: "Snack", food: day.snack, color: "bg-green-100 dark:bg-green-950/30 text-green-700 dark:text-green-400" },
                        { label: "Dinner", food: day.dinner, color: "bg-purple-100 dark:bg-purple-950/30 text-purple-700 dark:text-purple-400" },
                      ].map(item => (
                        <div key={item.label} className={`p-2 rounded-lg ${item.color}`}>
                          <div className="text-xs font-semibold opacity-70 uppercase tracking-wide">{item.label}</div>
                          <div className="text-sm font-medium mt-0.5">{item.food}</div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Mom's Tips */}
          <TabsContent value="mom">
            <div className="mb-6">
              <div className="flex items-center gap-3 p-4 bg-green-50 dark:bg-green-950/30 rounded-xl">
                <ChefHat className="w-6 h-6 text-green-600" />
                <div>
                  <h3 className="font-bold text-foreground">Healthy Cooking Guide for Moms</h3>
                  <p className="text-sm text-muted-foreground">Simple tips to make everyday Indian cooking healthier without changing the taste your family loves.</p>
                </div>
              </div>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {momCookingTips.map((tip, i) => (
                <Card key={i} className="border-card-border hover:shadow-md transition-all">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-3 mb-3">
                      <span className="text-3xl">{tip.icon}</span>
                      <div>
                        <Badge variant="secondary" className="text-xs mb-1">{tip.category}</Badge>
                        <h3 className="font-bold text-foreground">{tip.title}</h3>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-3">{tip.tip}</p>
                    <div className="flex items-center gap-2 bg-green-50 dark:bg-green-950/30 rounded-lg p-2">
                      <Leaf className="w-4 h-4 text-green-500" />
                      <span className="text-xs font-semibold text-green-600 dark:text-green-400">{tip.impact}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Mom Challenges */}
            <div className="mt-8">
              <h3 className="text-xl font-bold text-foreground mb-4">🏆 Mom's Cooking Challenges</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { title: "Oil-Free Week", desc: "Cook 5 meals this week using less than 2 tsp oil", points: 200, icon: "🫙" },
                  { title: "Protein Boost", desc: "Add sprouts or paneer to 3 different dishes this week", points: 150, icon: "🌱" },
                  { title: "Whole Grain Switch", desc: "Replace regular atta with multigrain for 7 days", points: 300, icon: "🌾" },
                  { title: "Steam Master", desc: "Steam-before-fry technique for 5 vegetable dishes", points: 250, icon: "♨️" },
                ].map(ch => (
                  <Card key={ch.title} className="border-card-border">
                    <CardContent className="p-4 flex items-center gap-4">
                      <span className="text-3xl">{ch.icon}</span>
                      <div className="flex-1">
                        <h4 className="font-semibold text-foreground">{ch.title}</h4>
                        <p className="text-sm text-muted-foreground">{ch.desc}</p>
                      </div>
                      <Badge className="bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-400 border-0">+{ch.points} pts</Badge>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
