import { CATEGORIES } from "@/types/expenses" 

export const expensesValidations = {
    title: {
        required: "Title is required",
        minLength: { value: 5, message: "5 chars min" },
        // validate: (value: string) => {
        //     if (value.toLowerCase().includes("spam")) {
        //         return "Not permitted.";
        //     }
        //     return true;
        // }
    },
    amount: {
        required: "Amount is required",
        valueAsNumber: true,
        min: {value: 0.01, message: "Amount must be greather than 0"}
        // validate: (value: string) => {
        //     if (value.toLowerCase().includes("spam")) {
        //         return "Not permitted.";
        //     }
        //     return true;
        // }
    },
    date: {
        required: "Date is required",
        valueAsDate: true,
    },
    category: {
        required: "Category is required",
        validate: (value: any) => (
            CATEGORIES.includes(value) || "Category not allowed"
        )
    }

}