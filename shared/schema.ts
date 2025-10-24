import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const groceryCategories = [
  "Fruit",
  "Vegetable",
  "Meat",
  "Seafood",
  "Dairy",
  "Processed",
  "Grain"
] as const;

export type GroceryCategory = typeof groceryCategories[number];

export const groceryItems = pgTable("grocery_items", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  category: text("category").notNull(),
  quantity: integer("quantity").notNull().default(1),
});

export const insertGroceryItemSchema = createInsertSchema(groceryItems).omit({
  id: true,
}).extend({
  category: z.enum(groceryCategories),
  quantity: z.number().int().min(1).default(1),
});

export type InsertGroceryItem = z.infer<typeof insertGroceryItemSchema>;
export type GroceryItem = typeof groceryItems.$inferSelect;

export const suggestedItems = [
  { name: "Banana", category: "Fruit" as GroceryCategory },
  { name: "Eggs", category: "Dairy" as GroceryCategory },
  { name: "Cowhead Milk", category: "Dairy" as GroceryCategory },
  { name: "Spinach", category: "Vegetable" as GroceryCategory },
  { name: "Yakult", category: "Dairy" as GroceryCategory },
  { name: "Yakult", category: "Dairy" as GroceryCategory },
  { name: "Chicken Breast", category: "Meat" as GroceryCategory },
  { name: "Rice", category: "Grain" as GroceryCategory },
] as const;
