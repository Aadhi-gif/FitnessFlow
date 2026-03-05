import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Clock, Flame, ChefHat, Search, Leaf, Star } from "lucide-react";
import { indianRecipes } from "@/lib/fitnessData";

export default function Recipes() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [region, setRegion] = useState("all");
  const [selected, setSelected] = useState<typeof indianRecipes[0] | null>(null);

  const filtered = indianRecipes.filter(r => {
    const matchSearch = r.name.toLowerCase().includes(search.toLowerCase()) || r.category.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || r.type === filter;
    const matchRegion = region === "all" || r.region === region;
    return matchSearch && matchFilter && matchRegion;
  });

  const difficultyColor = (d: string) => {
    if (d === "Easy") return "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400";
    if (d === "Medium") return "bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-400";
    return "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400";
  };

  return (
    <div className="min-h-screen bg-background pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-teal-500 rounded-xl flex items-center justify-center">
              <ChefHat className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-foreground">Indian Recipe Hub</h1>
          </div>
          <p className="text-muted-foreground ml-13">Healthy versions of your favourite Indian dishes — with mom-friendly cooking guides</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search recipes..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-10"
              data-testid="input-recipe-search"
            />
          </div>
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-40" data-testid="select-diet-filter">
              <SelectValue placeholder="Diet type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="veg">Vegetarian</SelectItem>
              <SelectItem value="vegan">Vegan</SelectItem>
            </SelectContent>
          </Select>
          <Select value={region} onValueChange={setRegion}>
            <SelectTrigger className="w-40" data-testid="select-region-filter">
              <SelectValue placeholder="Region" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Regions</SelectItem>
              <SelectItem value="North">North India</SelectItem>
              <SelectItem value="South">South India</SelectItem>
              <SelectItem value="Central">Central India</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Recipe Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(recipe => (
            <Card
              key={recipe.id}
              className="border-card-border hover:shadow-lg transition-all cursor-pointer group overflow-hidden"
              onClick={() => setSelected(recipe)}
              data-testid={`recipe-card-${recipe.id}`}
            >
              <div className="h-3 bg-gradient-to-r from-green-500 to-teal-500" />
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <h3 className="font-bold text-foreground group-hover:text-orange-500 transition-colors">{recipe.name}</h3>
                  <Badge className={`text-xs flex-shrink-0 border-0 ${difficultyColor(recipe.difficulty)}`}>{recipe.difficulty}</Badge>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="secondary" className="text-xs">{recipe.category}</Badge>
                  <Badge variant="secondary" className="text-xs">{recipe.region} India</Badge>
                  {recipe.type === "veg" && (
                    <Badge className="text-xs bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400 border-0">
                      <Leaf className="w-3 h-3 mr-1" />Veg
                    </Badge>
                  )}
                </div>

                <div className="grid grid-cols-4 gap-2 mb-4 text-center">
                  {[
                    { label: "Cal", val: recipe.calories, color: "text-orange-500" },
                    { label: "Protein", val: `${recipe.protein}g`, color: "text-blue-500" },
                    { label: "Carbs", val: `${recipe.carbs}g`, color: "text-yellow-500" },
                    { label: "Fat", val: `${recipe.fat}g`, color: "text-pink-500" },
                  ].map(m => (
                    <div key={m.label} className="bg-muted rounded-lg p-2">
                      <div className={`font-bold text-sm ${m.color}`}>{m.val}</div>
                      <div className="text-xs text-muted-foreground">{m.label}</div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{recipe.prepTime} min</span>
                  <div className="flex flex-wrap gap-1">
                    {recipe.tags.slice(0, 2).map(tag => (
                      <span key={tag} className="bg-orange-100 dark:bg-orange-950/30 text-orange-600 dark:text-orange-400 px-2 py-0.5 rounded-full">{tag}</span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <ChefHat className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground text-lg">No recipes found matching your search</p>
          </div>
        )}

        {/* Recipe Detail Dialog */}
        <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            {selected && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-xl">{selected.name}</DialogTitle>
                </DialogHeader>
                <div className="space-y-6">
                  <div className="flex flex-wrap gap-2">
                    <Badge className={`border-0 ${difficultyColor(selected.difficulty)}`}>{selected.difficulty}</Badge>
                    <Badge variant="secondary">{selected.category}</Badge>
                    <Badge variant="secondary">{selected.region} India</Badge>
                    <Badge variant="secondary" className="flex items-center gap-1"><Clock className="w-3 h-3" />{selected.prepTime} min</Badge>
                  </div>

                  <div className="grid grid-cols-4 gap-3 text-center">
                    {[
                      { label: "Calories", val: selected.calories, unit: "kcal", color: "text-orange-500" },
                      { label: "Protein", val: selected.protein, unit: "g", color: "text-blue-500" },
                      { label: "Carbs", val: selected.carbs, unit: "g", color: "text-yellow-500" },
                      { label: "Fat", val: selected.fat, unit: "g", color: "text-pink-500" },
                    ].map(m => (
                      <div key={m.label} className="bg-muted rounded-xl p-3">
                        <div className={`text-xl font-bold ${m.color}`}>{m.val}{m.unit}</div>
                        <div className="text-xs text-muted-foreground">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  <div>
                    <h4 className="font-bold text-foreground mb-2">Ingredients</h4>
                    <ul className="space-y-1">
                      {selected.ingredients.map((ing, i) => (
                        <li key={i} className="text-sm text-foreground flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-orange-500 rounded-full flex-shrink-0" />
                          {ing}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-bold text-foreground mb-2">Instructions</h4>
                    <ol className="space-y-2">
                      {selected.instructions.map((step, i) => (
                        <li key={i} className="text-sm text-foreground flex gap-3">
                          <span className="flex-shrink-0 w-6 h-6 bg-orange-100 dark:bg-orange-950/30 text-orange-600 rounded-full flex items-center justify-center text-xs font-bold">{i + 1}</span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="bg-green-50 dark:bg-green-950/30 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <ChefHat className="w-5 h-5 text-green-600" />
                      <h4 className="font-bold text-green-700 dark:text-green-400">Mom's Tip</h4>
                    </div>
                    <p className="text-sm text-green-600 dark:text-green-300">{selected.momTip}</p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {selected.tags.map(tag => (
                      <Badge key={tag} className="bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-400 border-0">{tag}</Badge>
                    ))}
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
