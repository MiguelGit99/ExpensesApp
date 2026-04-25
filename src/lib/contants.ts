import type { ICategory } from "@/types/expenses";

export const CATEGORY_ICON: Record<ICategory, string> = {
    food: "🍔",
    transportation: "🛻", 
    entertainment: "🎬", 
    utilities: "⛏️", 
    education: "🎓", 
    shopping: "👜", 
    bills: "💸", 
    health: "👩‍⚕️", 
    other: "📌"
 } as const;