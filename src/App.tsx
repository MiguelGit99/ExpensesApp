import { useState } from "react";
import Header from "./components/Header";
import AddExpensesModal from "./components/AddExpensesModal";
import type { IExpense } from "@/types/expenses"
import { nanoid } from "nanoid"
import ExpenseList from "./components/ExpenseList";
import CategoryFilter from "./components/CategoryFilter";
import type { ICategory } from "@/types/expenses";
import StatsCard from "./components/StatsCard";
import ExpenseChart from "./components/ExpenseChart";
import TopCategories from "./components/TopCategories";

function App() {
  const [isAddExpenseModalOpen, setIsAddExpenseModalOpen] = useState(false);
  const [expenses, setExpenses] = useState<IExpense[]>([]);
  const [editExpense, setEditExpense] = useState<IExpense | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<ICategory | null>(null);

  const handleAddExpenseModalOpen = (open: boolean, expense: IExpense | null = null) => {
    setEditExpense(expense);
    setIsAddExpenseModalOpen(open);
  }

  const handleAddEditExpense = (expense: IExpense) => {
    // Add or edit expense
    if(!editExpense) {
      // Add expense
      expense = {...expense, id: nanoid()};
      setExpenses((prev) => ([...prev, expense]));
    } else {
      // Edit expense
      setExpenses((prev) => (
        prev.map(
          (item) => 
            item.id === editExpense.id ? expense: item
        )
      ));
    }

    handleAddExpenseModalOpen(false);
  }

  const handleDeleteExpense = (expenseId?: string): void => {
    setExpenses((prev) => (prev.filter((e) => e.id !== expenseId)));
  }

  const handleEditExpense = (expense: IExpense) => {
    handleAddExpenseModalOpen(true, expense);
  }


  return (
    <div className="min-h-screen">
      <Header isAddExpenseModalOpen={isAddExpenseModalOpen} setAddExpenseModalOpen={handleAddExpenseModalOpen} />
      <main className="max-w-7xl m-auto px-6 py-1">
        
        <StatsCard expenses={expenses}  />
        
        <div className="grid grid-cols-3 mt-3 m-auto gap-4 ">
          <div className="flex flex-col gap-4">
            <ExpenseChart expenses={expenses} />
            <TopCategories expenses={expenses} />
          </div>
          <div className="p-6 col-span-2 bg-white rounded-2xl border border-mischka/50">
            {expenses?.length ? (
              <>
                <h1 className="text-lg font-semibold  uppercase tracking-wider text-storm-gray mb-5">
                  Recent Transactions
                </h1>
                <CategoryFilter filter={categoryFilter} setFilter={setCategoryFilter}/>
                <ExpenseList 
                    expenses={expenses} 
                    deleteExpense={handleDeleteExpense}
                    setEditExpense={handleEditExpense}
                    categoryFilter={categoryFilter}
                    />
              </>
            ): (
              <div className="text-center text-storm-gray">
                <p className="text-lg">No expenses yet</p>
                <p className="text-sm">Add your first expense to get started</p>
              </div>
            )}
          </div>
        </div>
      </main>
      <AddExpensesModal 
          //key={editExpense?.id || "new"} // Renderiza el componente cada vez que cambia item del expense
          isAddExpenseModalOpen={isAddExpenseModalOpen} 
          setAddExpenseModalOpen={handleAddExpenseModalOpen} 
          setAddEditExpense={handleAddEditExpense}
          editExpense={editExpense}
          setEditExpense={setEditExpense} />
      {/* <ul>
      {expenses.map((expense, index) => (
        <li key={index}>{JSON.stringify(expense)}</li>
      ))}
      </ul> */}
    </div>
  )
}

export default App
