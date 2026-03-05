import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertMealLogSchema, insertWorkoutLogSchema, insertWeightLogSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  app.post("/api/auth/register", async (req, res) => {
    try {
      const data = insertUserSchema.parse(req.body);
      const existing = await storage.getUserByUsername(data.username);
      if (existing) return res.status(400).json({ error: "Username already exists" });
      const user = await storage.createUser(data);
      const { password: _, ...safeUser } = user;
      (req.session as any).userId = user.id;
      res.json(safeUser);
    } catch (e: any) {
      res.status(400).json({ error: e.message });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      const user = await storage.getUserByUsername(username);
      if (!user || user.password !== password) {
        return res.status(401).json({ error: "Invalid credentials" });
      }
      (req.session as any).userId = user.id;
      const { password: _, ...safeUser } = user;
      res.json(safeUser);
    } catch (e: any) {
      res.status(400).json({ error: e.message });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy(() => res.json({ ok: true }));
  });

  app.get("/api/auth/me", async (req, res) => {
    const userId = (req.session as any)?.userId;
    if (!userId) return res.status(401).json({ error: "Not authenticated" });
    const user = await storage.getUser(userId);
    if (!user) return res.status(404).json({ error: "User not found" });
    const { password: _, ...safeUser } = user;
    res.json(safeUser);
  });

  app.patch("/api/users/:id", async (req, res) => {
    const userId = (req.session as any)?.userId;
    if (!userId || userId !== req.params.id) return res.status(401).json({ error: "Unauthorized" });
    try {
      const user = await storage.updateUser(req.params.id, req.body);
      if (!user) return res.status(404).json({ error: "Not found" });
      const { password: _, ...safeUser } = user;
      res.json(safeUser);
    } catch (e: any) {
      res.status(400).json({ error: e.message });
    }
  });

  app.get("/api/meals", async (req, res) => {
    const userId = (req.session as any)?.userId;
    if (!userId) return res.status(401).json({ error: "Not authenticated" });
    const date = req.query.date as string | undefined;
    const logs = await storage.getMealLogs(userId, date);
    res.json(logs);
  });

  app.post("/api/meals", async (req, res) => {
    const userId = (req.session as any)?.userId;
    if (!userId) return res.status(401).json({ error: "Not authenticated" });
    try {
      const data = insertMealLogSchema.parse({ ...req.body, userId });
      const log = await storage.createMealLog(data);
      res.json(log);
    } catch (e: any) {
      res.status(400).json({ error: e.message });
    }
  });

  app.delete("/api/meals/:id", async (req, res) => {
    const userId = (req.session as any)?.userId;
    if (!userId) return res.status(401).json({ error: "Not authenticated" });
    await storage.deleteMealLog(req.params.id);
    res.json({ ok: true });
  });

  app.get("/api/workouts", async (req, res) => {
    const userId = (req.session as any)?.userId;
    if (!userId) return res.status(401).json({ error: "Not authenticated" });
    const date = req.query.date as string | undefined;
    const logs = await storage.getWorkoutLogs(userId, date);
    res.json(logs);
  });

  app.post("/api/workouts", async (req, res) => {
    const userId = (req.session as any)?.userId;
    if (!userId) return res.status(401).json({ error: "Not authenticated" });
    try {
      const data = insertWorkoutLogSchema.parse({ ...req.body, userId });
      const log = await storage.createWorkoutLog(data);
      res.json(log);
    } catch (e: any) {
      res.status(400).json({ error: e.message });
    }
  });

  app.get("/api/weight", async (req, res) => {
    const userId = (req.session as any)?.userId;
    if (!userId) return res.status(401).json({ error: "Not authenticated" });
    const logs = await storage.getWeightLogs(userId);
    res.json(logs);
  });

  app.post("/api/weight", async (req, res) => {
    const userId = (req.session as any)?.userId;
    if (!userId) return res.status(401).json({ error: "Not authenticated" });
    try {
      const data = insertWeightLogSchema.parse({ ...req.body, userId });
      const log = await storage.createWeightLog(data);
      res.json(log);
    } catch (e: any) {
      res.status(400).json({ error: e.message });
    }
  });

  return httpServer;
}
