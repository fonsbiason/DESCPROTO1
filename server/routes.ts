import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertGroceryItemSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all grocery items
  app.get("/api/grocery-items", async (req, res) => {
    try {
      const items = await storage.getAllGroceryItems();
      res.json(items);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch grocery items" });
    }
  });

  // Create a new grocery item
  app.post("/api/grocery-items", async (req, res) => {
    try {
      const validatedData = insertGroceryItemSchema.parse(req.body);
      const item = await storage.createGroceryItem(validatedData);
      res.status(201).json(item);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid data", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to create grocery item" });
      }
    }
  });

  // Update a grocery item
  app.patch("/api/grocery-items/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const partialSchema = insertGroceryItemSchema.partial();
      const validatedData = partialSchema.parse(req.body);
      
      const item = await storage.updateGroceryItem(id, validatedData);
      
      if (item) {
        res.json(item);
      } else {
        res.status(404).json({ error: "Item not found" });
      }
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid data", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to update grocery item" });
      }
    }
  });

  // Delete a grocery item
  app.delete("/api/grocery-items/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteGroceryItem(id);
      
      if (deleted) {
        res.status(204).send();
      } else {
        res.status(404).json({ error: "Item not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Failed to delete grocery item" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
