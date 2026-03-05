import { Link } from "wouter";
import { ArrowRight, Heart, Users, Target, Flame, Star, CheckCircle, ChefHat, Dumbbell, TrendingUp, Award, Leaf, Phone, Mail, MapPin, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  { icon: Target, title: "Personalized Calorie Targets", desc: "Get exact BMR, TDEE and daily calorie goals for cutting, bulking or maintaining weight.", color: "from-orange-500 to-red-500" },
  { icon: ChefHat, title: "Mom Cooking Support", desc: "Every meal comes with a healthy cooking guide designed for how Indian families cook.", color: "from-green-500 to-teal-500" },
  { icon: Dumbbell, title: "Exercise Library", desc: "Categorized workouts for every muscle group with sets, reps, and calorie estimates.", color: "from-blue-500 to-indigo-500" },
  { icon: Leaf, title: "Indian Food Database", desc: "500+ Indian dishes with accurate macros — roti, dal, sabzi, biryani and more.", color: "from-green-400 to-emerald-500" },
  { icon: TrendingUp, title: "Progress Tracking", desc: "Track weight, calories, and workouts with beautiful charts and weekly summaries.", color: "from-purple-500 to-pink-500" },
  { icon: Award, title: "Gamification & Streaks", desc: "Earn points, maintain streaks, and unlock badges as you hit your fitness goals.", color: "from-yellow-500 to-orange-500" },
];

const userRoles = [
  {
    icon: "🏋️",
    title: "Fitness Enthusiast",
    desc: "Create your profile, set goals, get personalized diet & exercise plans, and track your journey.",
    features: ["Custom calorie targets", "Indian meal plans", "Workout routines", "Progress charts"],
    color: "from-orange-500 to-red-500",
  },
  {
    icon: "🧑‍🏫",
    title: "Personal Trainer",
    desc: "Review client progress, provide custom adjustments, and upload workout guidance.",
    features: ["Client management", "Custom plan creation", "Progress monitoring", "Video tips"],
    color: "from-blue-500 to-indigo-500",
  },
  {
    icon: "👩‍🍳",
    title: "Mom / Family Cook",
    desc: "Get healthy Indian recipes, cooking guidance, and family meal planning that keeps everyone healthy.",
    features: ["Family meal recipes", "Healthy cooking tips", "Portion guidance", "Earn rewards"],
    color: "from-green-500 to-teal-500",
  },
];

const steps = [
  { step: "01", title: "Create Your Profile", desc: "Enter your age, height, weight, activity level and fitness goal.", icon: Users },
  { step: "02", title: "Get Your Plan", desc: "Receive a personalized Indian diet plan and workout routine instantly.", icon: Target },
  { step: "03", title: "Mom Cooks Smart", desc: "Share cooking tips with your family for healthier everyday meals.", icon: ChefHat },
  { step: "04", title: "Track & Win", desc: "Log meals and workouts, earn points, maintain streaks, hit your goals.", icon: Award },
];

const testimonials = [
  { name: "Priya Mehta", role: "Lost 8kg in 3 months", quote: "Finally a fitness app that understands Indian food! My mom loves the healthy recipe suggestions.", rating: 5, location: "Mumbai" },
  { name: "Rahul Sharma", role: "Gained 5kg muscle", quote: "The bulking diet plan with Indian foods is exactly what I needed. No more boring chicken and rice!", rating: 5, location: "Delhi" },
  { name: "Sunita Patel", role: "Family Cook", quote: "As a mom, I love how the app gives me tips to make our everyday meals healthier without changing recipes.", rating: 5, location: "Ahmedabad" },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section id="home" className="min-h-screen bg-gradient-to-br from-orange-50 via-background to-red-50 dark:from-orange-950/20 dark:via-background dark:to-red-950/20 pt-24 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in">
              <div>
                <Badge className="bg-orange-100 text-orange-600 dark:bg-orange-950 dark:text-orange-400 border-0 mb-6 inline-flex gap-1.5">
                  <Heart className="w-3.5 h-3.5" /> Made for Indian Families
                </Badge>
                <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
                  <span className="gradient-text">Fitness</span>
                  <br />
                  <span className="text-foreground">Meets</span>{" "}
                  <span className="gradient-text">Family</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  India's first fitness platform designed for real Indian households. Get personalized diet plans with dal, roti, and sabzi — exercise routines that fit your schedule — and cooking tips that make Mom's kitchen a health kitchen.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/register">
                  <Button size="lg" className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white border-0 rounded-full px-8 gap-2 h-12" data-testid="btn-hero-start">
                    Start Your Journey <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="rounded-full px-8 gap-2 h-12" data-testid="btn-hero-demo">
                  <Play className="w-5 h-5" /> Watch Demo
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-6 pt-4">
                {[{ val: "10K+", label: "Active Users" }, { val: "500+", label: "Indian Recipes" }, { val: "95%", label: "Success Rate" }].map(stat => (
                  <div key={stat.label} className="text-center">
                    <div className="text-3xl font-bold text-foreground" data-testid={`stat-${stat.label.toLowerCase().replace(" ", "-")}`}>{stat.val}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero Card */}
            <div className="relative animate-slide-up">
              <div className="absolute -inset-4 bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-3xl blur-2xl" />
              <Card className="relative border-card-border shadow-xl rounded-3xl overflow-hidden">
                <CardContent className="p-8 space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Today's Plan</h3>
                    <Badge className="bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400 border-0">On Track ✓</Badge>
                  </div>

                  <div className="space-y-3">
                    {[
                      { meal: "Breakfast", food: "Protein Poha + Sprouts", cal: "280 cal", color: "bg-orange-50 dark:bg-orange-950/30" },
                      { meal: "Lunch", food: "Dal + Roti + Sabzi", cal: "450 cal", color: "bg-blue-50 dark:bg-blue-950/30" },
                      { meal: "Snack", food: "Roasted Chana + Curd", cal: "150 cal", color: "bg-green-50 dark:bg-green-950/30" },
                      { meal: "Dinner", food: "2 Roti + Mixed Veg", cal: "380 cal", color: "bg-purple-50 dark:bg-purple-950/30" },
                    ].map(item => (
                      <div key={item.meal} className={`flex items-center justify-between p-3 ${item.color} rounded-xl`}>
                        <div>
                          <div className="text-xs text-muted-foreground font-medium">{item.meal}</div>
                          <div className="text-sm font-medium">{item.food}</div>
                        </div>
                        <div className="text-orange-500 font-semibold text-sm">{item.cal}</div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-border pt-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-muted-foreground">Daily Target</span>
                      <span className="font-semibold">1260 / 1800 cal</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full" style={{ width: "70%" }} />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">540 calories remaining today</p>
                  </div>

                  <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-xl p-4 text-white">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <ChefHat className="w-4 h-4" />
                      <span>Mom's Cooking Tip</span>
                    </div>
                    <p className="text-xs mt-1 opacity-90">Use 1 tsp oil for dal tadka instead of 3 tsp — saves 240 calories!</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge className="bg-orange-100 text-orange-600 dark:bg-orange-950 dark:text-orange-400 border-0 mb-4">Core Features</Badge>
            <h2 className="text-4xl font-bold text-foreground mb-4">Everything You Need to Get Fit</h2>
            <p className="text-lg text-muted-foreground">A complete fitness ecosystem designed around Indian food culture and family lifestyle.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <Card key={f.title} className="border-card-border hover:shadow-md transition-all duration-300 group">
                <CardContent className="p-6">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <f.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{f.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About / How it Works */}
      <section id="about" className="py-24 bg-gradient-to-br from-orange-50/50 to-red-50/50 dark:from-orange-950/10 dark:to-red-950/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <Badge className="bg-orange-100 text-orange-600 dark:bg-orange-950 dark:text-orange-400 border-0">About FitnessInstitute</Badge>
              <h2 className="text-4xl font-bold text-foreground leading-tight">
                Built for the Way <span className="gradient-text">India Eats</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Unlike international fitness apps that ignore Indian food culture, FitnessInstitute is built from the ground up for Indian households. We understand that fitness in India means working with mom's dal-roti cooking, not replacing it.
              </p>
              <div className="space-y-4">
                {[
                  "500+ Indian foods with accurate calorie data",
                  "Culturally adapted meal plans (veg, non-veg, regional)",
                  "Mom-friendly cooking guides for every meal",
                  "Exercise routines for gym and home workouts",
                  "Gamification to keep the whole family motivated",
                ].map(item => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>
              <Link href="/register">
                <Button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white border-0 rounded-full gap-2" data-testid="btn-about-start">
                  Start Free Today <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { emoji: "🍛", title: "Indian Recipes", count: "500+", desc: "Regional dishes" },
                { emoji: "🏋️", title: "Workouts", count: "50+", desc: "Muscle groups" },
                { emoji: "👩‍🍳", title: "Mom Tips", count: "100+", desc: "Healthy cooking" },
                { emoji: "🏆", title: "Users", count: "10K+", desc: "Achieving goals" },
              ].map(item => (
                <Card key={item.title} className="border-card-border text-center p-6">
                  <CardContent className="p-0">
                    <div className="text-4xl mb-2">{item.emoji}</div>
                    <div className="text-2xl font-bold text-orange-500">{item.count}</div>
                    <div className="font-semibold text-foreground">{item.title}</div>
                    <div className="text-xs text-muted-foreground mt-1">{item.desc}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* User Roles */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-orange-100 text-orange-600 dark:bg-orange-950 dark:text-orange-400 border-0 mb-4">Who It's For</Badge>
            <h2 className="text-4xl font-bold text-foreground mb-4">For the Whole Family</h2>
            <p className="text-muted-foreground text-lg">Whether you're the one working out or the one cooking, FitnessInstitute supports everyone.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {userRoles.map(role => (
              <Card key={role.title} className="border-card-border hover:shadow-lg transition-all duration-300 overflow-hidden group">
                <div className={`h-2 bg-gradient-to-r ${role.color}`} />
                <CardContent className="p-8">
                  <div className="text-5xl mb-4">{role.icon}</div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{role.title}</h3>
                  <p className="text-muted-foreground mb-6">{role.desc}</p>
                  <ul className="space-y-2">
                    {role.features.map(f => (
                      <li key={f} className="flex items-center gap-2 text-sm text-foreground">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-gradient-to-br from-orange-50/50 to-red-50/50 dark:from-orange-950/10 dark:to-red-950/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-orange-100 text-orange-600 dark:bg-orange-950 dark:text-orange-400 border-0 mb-4">How It Works</Badge>
            <h2 className="text-4xl font-bold text-foreground mb-4">Your Journey in 4 Steps</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((s, i) => (
              <div key={s.step} className="text-center group">
                <div className="relative inline-flex mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <s.icon className="w-8 h-8 text-white" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-6 h-6 bg-foreground text-background text-xs font-bold rounded-full flex items-center justify-center">{s.step}</span>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{s.title}</h3>
                <p className="text-muted-foreground text-sm">{s.desc}</p>
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[calc(50%+4rem)] w-16 border-t-2 border-dashed border-border" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-orange-100 text-orange-600 dark:bg-orange-950 dark:text-orange-400 border-0 mb-4">Success Stories</Badge>
            <h2 className="text-4xl font-bold text-foreground mb-4">Real Results from Real Indians</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map(t => (
              <Card key={t.name} className="border-card-border">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-orange-400 text-orange-400" />
                    ))}
                  </div>
                  <p className="text-foreground italic mb-4">"{t.quote}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center text-white font-bold">
                      {t.name[0]}
                    </div>
                    <div>
                      <div className="font-semibold text-foreground text-sm">{t.name}</div>
                      <div className="text-xs text-muted-foreground">{t.role} • {t.location}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-8">
              <div>
                <Badge className="bg-orange-500/20 text-orange-400 border-0 mb-4">Get in Touch</Badge>
                <h2 className="text-4xl font-bold mb-4">Let's Start Your Fitness Journey</h2>
                <p className="text-gray-300 text-lg">Have questions? Our team is here to help you achieve your fitness goals the Indian way.</p>
              </div>
              <div className="space-y-6">
                {[
                  { icon: Mail, color: "bg-orange-500", label: "Email Us", value: "hello@fitnessinstitute.in" },
                  { icon: Phone, color: "bg-blue-500", label: "Call Us", value: "+91 98765 43210" },
                  { icon: MapPin, color: "bg-green-500", label: "Location", value: "Bangalore, Karnataka, India" },
                ].map(item => (
                  <div key={item.label} className="flex items-center gap-4">
                    <div className={`${item.color} p-3 rounded-xl`}>
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-semibold">{item.label}</div>
                      <div className="text-gray-300 text-sm">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-gray-800 p-6 rounded-2xl">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="bg-gray-700 p-4 rounded-xl">
                    <div className="text-2xl font-bold text-orange-400">10K+</div>
                    <div className="text-sm text-gray-300">Active Users</div>
                  </div>
                  <div className="bg-gray-700 p-4 rounded-xl">
                    <div className="text-2xl font-bold text-blue-400">500+</div>
                    <div className="text-sm text-gray-300">Expert Recipes</div>
                  </div>
                </div>
              </div>
            </div>
            <Card className="bg-white text-gray-800 rounded-3xl">
              <CardContent className="p-8 space-y-4">
                <h3 className="text-2xl font-bold">Ready to Transform?</h3>
                <p className="text-gray-600">Join thousands of Indians who have already started their fitness journey.</p>
                <Link href="/register" className="block">
                  <Button className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white border-0 rounded-xl h-12 text-base" data-testid="btn-contact-start">
                    Create Free Account <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <div className="text-center text-sm text-gray-500">
                  Already have an account?{" "}
                  <Link href="/login" className="text-orange-500 font-medium hover:underline">Sign in</Link>
                </div>
                <div className="pt-4 border-t border-gray-200">
                  <div className="flex items-center justify-center gap-6 text-sm text-gray-500">
                    <span className="flex items-center gap-1"><CheckCircle className="w-4 h-4 text-green-500" /> Free forever</span>
                    <span className="flex items-center gap-1"><CheckCircle className="w-4 h-4 text-green-500" /> No credit card</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-400 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                <Dumbbell className="w-4 h-4 text-white" />
              </div>
              <span className="text-white font-semibold">FitnessInstitute</span>
            </div>
            <p className="text-sm">© 2026 FitnessInstitute. Made with ❤️ for India.</p>
            <div className="flex gap-4 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Support</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
