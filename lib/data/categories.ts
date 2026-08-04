import { Category } from "@/lib/types";

export const CATEGORIES: Category[] = [
  "Whey Protein",
  "Mass Gainers",
  "Creatine",
  "Pre Workout",
  "BCAA",
  "EAAs",
  "Vitamins",
  "Fish Oil",
  "Electrolytes",
  "Weight Loss",
  "Testosterone Support",
  "Women's Health",
  "Joint Support",
  "Meal Replacements",
  "Protein Bars",
  "Shakers & Accessories",
];

export interface Goal {
  name: string;
  category: Category;
  description: string;
  load: number; // 0-100, drives the "load meter" visual
}

export const GOALS: Goal[] = [
  { name: "Build Muscle", category: "Whey Protein", description: "Protein & mass support", load: 90 },
  { name: "Lose Fat", category: "Weight Loss", description: "Metabolism & control", load: 65 },
  { name: "Train Harder", category: "Pre Workout", description: "Energy & focus", load: 100 },
  { name: "Recover Faster", category: "BCAA", description: "Soreness & repair", load: 75 },
  { name: "Everyday Health", category: "Vitamins", description: "Daily essentials", load: 55 },
];

export const BRANDS = ["IronForm", "PureLab", "Voltage", "VitaCore", "ShredLab", "NguvuKE"];
