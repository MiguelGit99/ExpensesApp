import type { IExpense } from "@/types/expenses"

interface TopCategoriesProps {
    expenses: IExpense[]
}

interface TopCategory {
    category: string,
    total: number
}

const TopCategories = (props: TopCategoriesProps) => {
    const totalByCategory = props.expenses.reduce<TopCategory[]>((acc, curr) => {
        const cat = curr.category || "Uncategorized";
        const amo = curr.amount || 0;

        const item = acc.find(expense => expense.category === cat)
        if (item) {
            item.total += amo;
        } else {
            acc.push({category: cat, total: amo});
        }
        
        return acc;
    }, []);

    const total: number = totalByCategory.reduce((acc, curr) => (acc + curr.total), 0);

    //const percentage: number = 80;

    return (
        <div className="bg-white rounded-2xl p-4">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-storm-gray">
                Top Categories
            </h2>
            <div className="flex flex-col gap-2">
                { totalByCategory.map((cat) => {
                    const percentage: number = cat.total > 0 ? (cat.total / total) * 100: 0;

                    return (
                        <div key={cat.category} className="flex flex-col gap-2">
                            <div className="flex justify-between text-sm">

                                <span className="text-mirage capitalize">{cat.category}</span>
                                <span className="font-mono text-storm-gray">{percentage.toFixed(0)}%</span>
                            </div>
                            {/* progressbar */}
                            <div className="h-1.5 w-full overflow-hidden rounded-full">
                                <div className="h-full rounded-full bg-sky-500"
                                    style={{width: `${percentage.toFixed(0)}%`}} >

                                </div>
                            </div>
                        </div>
                    )
                    })
                
                }
            </div>
        </div>
    )

}

export default TopCategories;