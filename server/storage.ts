import { type User, type InsertUser, type MealLog, type InsertMealLog, type WorkoutLog, type InsertWorkoutLog, type WeightLog, type InsertWeightLog } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, data: Partial<User>): Promise<User | undefined>;

  getMealLogs(userId: string, date?: string): Promise<MealLog[]>;
  createMealLog(log: InsertMealLog): Promise<MealLog>;
  deleteMealLog(id: string): Promise<void>;

  getWorkoutLogs(userId: string, date?: string): Promise<WorkoutLog[]>;
  createWorkoutLog(log: InsertWorkoutLog): Promise<WorkoutLog>;

  getWeightLogs(userId: string): Promise<WeightLog[]>;
  createWeightLog(log: InsertWeightLog): Promise<WeightLog>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private mealLogs: Map<string, MealLog>;
  private workoutLogs: Map<string, WorkoutLog>;
  private weightLogs: Map<string, WeightLog>;

  constructor() {
    this.users = new Map();
    this.mealLogs = new Map();
    this.workoutLogs = new Map();
    this.weightLogs = new Map();
    this.seed();
  }

  private seed() {
    const demoUser: User = {
      id: "demo-user-1",
      username: "rahul",
      password: "demo123",
      name: "Rahul Sharma",
      email: "rahul@example.com",
      gender: "male",
      age: 26,
      heightCm: 175,
      weightKg: 78,
      activityLevel: "moderate",
      goal: "cutting",
      dietPreference: "veg",
      bmr: 1800,
      tdee: 2500,
      targetCalories: 1900,
      points: 350,
      streak: 7,
      createdAt: new Date(),
    };
    this.users.set(demoUser.id, demoUser);

    const today = new Date().toISOString().split("T")[0];
    const meals: MealLog[] = [
      { id: randomUUID(), userId: "demo-user-1", date: today, mealType: "breakfast", foodName: "Poha with vegetables", calories: 280, protein: 8, carbs: 45, fat: 6, quantity: 1, unit: "bowl", createdAt: new Date() },
      { id: randomUUID(), userId: "demo-user-1", date: today, mealType: "lunch", foodName: "Dal + 2 Roti + Sabzi", calories: 450, protein: 18, carbs: 65, fat: 10, quantity: 1, unit: "serving", createdAt: new Date() },
      { id: randomUUID(), userId: "demo-user-1", date: today, mealType: "snack", foodName: "Roasted Chana", calories: 120, protein: 7, carbs: 18, fat: 3, quantity: 1, unit: "cup", createdAt: new Date() },
    ];
    meals.forEach(m => this.mealLogs.set(m.id, m));

    const workouts: WorkoutLog[] = [
      { id: randomUUID(), userId: "demo-user-1", date: today, workoutName: "Push Day", muscleGroup: "Chest & Shoulders", durationMin: 45, caloriesBurned: 320, exercises: [], createdAt: new Date() },
    ];
    workouts.forEach(w => this.workoutLogs.set(w.id, w));

    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const wl: WeightLog = {
        id: randomUUID(),
        userId: "demo-user-1",
        date: d.toISOString().split("T")[0],
        weightKg: 78 + (Math.random() - 0.5) * 0.6,
        createdAt: new Date(),
      };
      this.weightLogs.set(wl.id, wl);
    }
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(u => u.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const bmr = insertUser.gender === "female"
      ? 447.6 + 9.2 * (insertUser.weightKg || 60) + 3.1 * (insertUser.heightCm || 160) - 4.3 * (insertUser.age || 25)
      : 88.4 + 13.4 * (insertUser.weightKg || 70) + 4.8 * (insertUser.heightCm || 170) - 5.7 * (insertUser.age || 25);

    const activityMultipliers: Record<string, number> = {
      sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, very_active: 1.9,
    };
    const multiplier = activityMultipliers[insertUser.activityLevel || "moderate"] || 1.55;
    const tdee = bmr * multiplier;
    const goalAdjustments: Record<string, number> = { cutting: -500, bulking: 500, maintain: 0 };
    const targetCalories = tdee + (goalAdjustments[insertUser.goal || "maintain"] || 0);

    const user: User = {
      ...insertUser,
      id,
      bmr,
      tdee,
      targetCalories,
      points: 50,
      streak: 0,
      email: insertUser.email || "",
      name: insertUser.name || "",
      gender: insertUser.gender || "male",
      age: insertUser.age || 25,
      heightCm: insertUser.heightCm || 170,
      weightKg: insertUser.weightKg || 70,
      activityLevel: insertUser.activityLevel || "moderate",
      goal: insertUser.goal || "maintain",
      dietPreference: insertUser.dietPreference || "veg",
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, data: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    const updated = { ...user, ...data };
    this.users.set(id, updated);
    return updated;
  }

  async getMealLogs(userId: string, date?: string): Promise<MealLog[]> {
    return Array.from(this.mealLogs.values()).filter(m =>
      m.userId === userId && (date ? m.date === date : true)
    );
  }

  async createMealLog(log: InsertMealLog): Promise<MealLog> {
    const id = randomUUID();
    const meal: MealLog = { ...log, id, createdAt: new Date() };
    this.mealLogs.set(id, meal);
    return meal;
  }

  async deleteMealLog(id: string): Promise<void> {
    this.mealLogs.delete(id);
  }

  async getWorkoutLogs(userId: string, date?: string): Promise<WorkoutLog[]> {
    return Array.from(this.workoutLogs.values()).filter(w =>
      w.userId === userId && (date ? w.date === date : true)
    );
  }

  async createWorkoutLog(log: InsertWorkoutLog): Promise<WorkoutLog> {
    const id = randomUUID();
    const workout: WorkoutLog = { ...log, id, createdAt: new Date() };
    this.workoutLogs.set(id, workout);
    return workout;
  }

  async getWeightLogs(userId: string): Promise<WeightLog[]> {
    return Array.from(this.weightLogs.values())
      .filter(w => w.userId === userId)
      .sort((a, b) => a.date.localeCompare(b.date));
  }

  async createWeightLog(log: InsertWeightLog): Promise<WeightLog> {
    const id = randomUUID();
    const wl: WeightLog = { ...log, id, createdAt: new Date() };
    this.weightLogs.set(id, wl);
    return wl;
  }
}

export const storage = new MemStorage();
