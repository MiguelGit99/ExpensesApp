// type ICategory = 
//     | "food"
//     | "transportation"
//     | "entertainment"
//     | "utilities"
//     | "education"
//     | "shopping"
//     | "bills"
//     | "health"
//     | "other"

const CATEGORIES = [
    "food", 
    "transportation", 
    "entertainment", 
    "utilities", 
    "education", 
    "shopping", 
    "bills", 
    "health", 
    "other"] as const;

type ICategory = typeof CATEGORIES[number];

type IExpense = {
    id?: string;
    title: string;
    amount?: number;
    date?: Date;
    category?: ICategory;
}


export {CATEGORIES, type ICategory, type IExpense};