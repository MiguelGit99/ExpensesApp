import type { IExpense } from "@/types/expenses";
import { Receipt, DollarSign, TrendingUp, ArrowRight } from "lucide-react";

interface StatsCardProps {
    expenses: IExpense[],
}


const StatsCard = (props: StatsCardProps) => {
    const totalSpentValue = (props.expenses ?? []).reduce((accumulated, current) => accumulated + (current.amount || 0), 0);

    const thisMonthValue = () => {
        let now = new Date();
        // let currentMonth = now.getMonth();
        // let currentYear = now.getFullYear();
        let val = (props.expenses ?? []).filter((expense) => (
            expense.date && expense.date.getMonth() === now.getMonth() && expense.date.getFullYear() === now.getFullYear()
        ))
        .reduce((accumulated, current) => accumulated + (current.amount || 0), 0);
        
        return val;
    };

    const avgTransactionsValue = ((props.expenses ?? []).length > 0) ? (totalSpentValue / props.expenses.length) : 0;

    const stats = [
        {
            title: "Total Spent",
            value: totalSpentValue,
            icon: DollarSign,
            subtitle: "All time",
            highlight: true
        },
        {
            title: "This Month",
            value: thisMonthValue(),
            icon: TrendingUp,
            subtitle: "Current period",
            highlight: false
        },
        {
            title: "Transactions",
            value: props.expenses.length,
            icon: Receipt,
            subtitle: "Total entries",
            highlight: false
        },
        {
            title: "Avg / Transaction",
            value: avgTransactionsValue,
            icon: ArrowRight,
            subtitle: "Per entry",
            highlight: false
        },
    ]

    return (
        <div className="flex flex-row gap-2 w-full">
            {stats.map((stat, index) => (
                <div key={index}
                    className={`flex justify-between items-start rounded-2xl p-5 shadow-sm border w-1/4 
                    ${stat.highlight ? "bg-sky-600 text-white" : "bg-white text-gray-800"}`}
                    >
                    <div>
                        <p className="text-xs uppercase tracking-wide opacity-70">{stat.title}</p>
                        <h2 className="text-2xl font-bold mt-2">{
                                    (stat.title != 'Transactions') ? (
                                        stat.value?.toLocaleString("es-MX", {minimumFractionDigits: 2, style: "currency", currency: "MXN"})
                            ): (stat.value.toString())
                            }</h2>
                        <p className="text-xs mt-1 opacity-70">{stat.subtitle}</p>
                    </div>
                    
                    {stat.icon && (
                        <div
                            className={`p-1 rounded-lg w-8 h-8 ${
                                stat.highlight ? "bg-white/20" : "bg-gray-100"
                            }`}
                        >
                        <stat.icon/>
                        </div>
                    )}
                </div>

            ))}
            
            {/* <div
                className={`flex justify-between items-start rounded-2xl p-5 shadow-sm border w-1/4
                ${"bg-white text-gray-800"}`}
                >
                <div>
                    <p className="text-xs uppercase tracking-wide opacity-70">This Month</p>
                    <h2 className="text-2xl font-bold mt-2">$ {value}</h2>
                    <p className="text-xs mt-1 opacity-70">Current period</p>
                </div>
                
                {icon && (
                    <div
                    className={`p-1 rounded-lg ${
                        highlight ? "bg-white/20" : "bg-gray-100"
                    }`}
                    >
                    <ChartSpline/>
                    </div>
                )}
            </div>

            <div
                className={`flex justify-between items-start rounded-2xl p-5 shadow-sm border w-1/4
                ${"bg-white text-gray-800"}`}
                >
                <div>
                    <p className="text-xs uppercase tracking-wide opacity-70">Transactions</p>
                    <h2 className="text-2xl font-bold mt-2">$ {value}</h2>
                    <p className="text-xs mt-1 opacity-70">Total entries</p>
                </div>
                
                {icon && (
                    <div
                    className={`p-1 rounded-lg ${
                        highlight ? "bg-white/20" : "bg-gray-100"
                    }`}
                    >
                    <Receipt/>
                    </div>
                )}
            </div>

            <div
                className={`flex justify-between items-start rounded-2xl p-5 shadow-sm border w-1/4
                ${"bg-white text-gray-800"}`}
                >
                <div>
                    <p className="text-xs uppercase tracking-wide opacity-70">Avg / Transaction</p>
                    <h2 className="text-2xl font-bold mt-2">$ {value}</h2>
                    <p className="text-xs mt-1 opacity-70">Per entry</p>
                </div>
                
                {icon && (
                    <div
                    className={`p-1 rounded-lg ${
                        highlight ? "bg-white/20" : "bg-gray-100"
                    }`}
                    >
                    <ArrowRight/>
                    </div>
                )}
            </div> */}
        </div>
    )
}

export default StatsCard;