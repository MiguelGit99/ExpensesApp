import type {ICategory, IExpense} from "@/types/expenses"
import { CATEGORY_ICON } from "@/lib/contants"
import { SquarePen, Trash2 } from "lucide-react"

interface ExpenseListProps {
    expenses: IExpense[],
    deleteExpense: (expenseId?: string) => void,
    setEditExpense: (expense: IExpense) => void,
    categoryFilter: ICategory | null
}

const ExpenseList = (props: ExpenseListProps) => {
    return (
        <>
            <div className="flex flex-col gap-2">
                    {props.expenses.filter((expense) => props.categoryFilter ? expense?.category === props.categoryFilter: true).map((expense) => (
                        <div key={expense.id} className="flex w-full justify-between items-center rounded-xl border hover:shadow-md p-1 group">
                            <div className="flex gap-2 items-center">
                                <p className="h-7 w-7 rounded-xl bg-athens-gray text-lg flex justify-center items-center">
                                    {expense?.category ? CATEGORY_ICON[expense.category]: null}
                                </p>
                                <div>
                                    <h3 className="font-medium truncate text-sm">{expense.title}</h3>
                                    <p className="text-xs text-storm-gray capitalize">
                                        {expense.category} - {expense?.date?.toLocaleDateString()}
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-8">
                                <p className="font-semibold text-lg tabular-nums">
                                    ${expense?.amount?.toFixed(2)}
                                </p>
                                <div className="flex gap-2 opacity-0 group-hover:opacity-100">
                                    <button className="cursor-pointer" onClick={() => props.setEditExpense(expense)}>
                                        <SquarePen className="h-4 w-4 text-storm-gray"></SquarePen>
                                    </button>
                                    <button className="cursor-pointer" onClick={() => props.deleteExpense(expense?.id)}>
                                        <Trash2 className="h-4 w-4 text-red-500"></Trash2>
                                    </button>
                                </div>
                            </div>
                            
                        </div>
                    ))}
                    
            </div>
            
        </>
    )
}


export default ExpenseList;