import type { IExpense } from "@/types/expenses";
import { TrendingUp } from "lucide-react";
import Highcharts from 'highcharts';
//import HighchartsReact from 'highcharts-react-official';
import { HighchartsReact } from 'highcharts-react-official';

interface ExpenseChartProps {
    expenses: IExpense[]
}

const ExpenseChart = (props: ExpenseChartProps) => {
    
    // let categoryAmounts: string[] = []
    // props.expenses.map((expense) => {
    //     categoryAmounts[expense?.category ?? ""] = 4
    // });
    
    // Tipado para los datos del gráfico
    interface ChartData {
        name: string;
        y: number;
    }

    //const chartData: ChartData[] = [];

    // const categoryAmounts = props.expenses.reduce<Partial<Record<ICategory, number>>>((acc, curr) => {
    //     const cat = curr.category || "";
    //     const amo = curr.amount || 0;

    //     if (!cat) return acc;

    //     acc[cat] = (acc[cat] ?? 0) + amo
    //     return acc;
    // }, {});

    const categoryAmounts = props.expenses.reduce<ChartData[]>((acc, curr) => {
        const cat = curr.category || "Uncategorized";
        const amo = curr.amount || 0;

        if (!cat) return acc;
        
        const itemChartData = acc.find(item => item.name === cat);
        if(itemChartData) {
            itemChartData.y += amo;
        } 
        else {
            acc.push({
                name: cat,
                y: amo
            })
        }
        return acc;
        
    }, []);


    const chartOptions: Highcharts.Options = {
        chart: { 
            type: 'pie',
            height: 200,
            // Ajustamos márgenes para que no haya espacios vacíos
            // spacingTop: 0,
            // spacingBottom: 0,
            // spacingLeft: 0,
            // spacingRight: 0 
        },
        title: { text: '' },
        credits: { enabled: false },
        tooltip: {
            //pointFormat: '{series.name}: {point.percentage:.1f}%'
            pointFormat: '<b>{point.y}</b>'
        },
        accessibility: {
            point: { valueSuffix: '%' }
        },
        legend: {
            enabled: true,
            layout: 'vertical',    // Lista una categoría debajo de otra
            align: 'right',        // Leyenda a la derecha
            verticalAlign: 'middle',
            itemStyle: {
                fontSize: '12px',
                fontWeight: 'normal',
                color: '#64748b'   // Color gris elegante (slate-500)
            }
        },
        plotOptions: {
            pie: {
                // ignoreHiddenPoint: true,
                // center: ['50%', '50%'], // Centra el gráfico manualmente
                size: '100%', // O un valor en píxeles como '200px'
                innerSize: '0%', // Si quieres que siga siendo un pastel y no una dona
                showInLegend: true, // IMPORTANTE: esto activa la leyenda por categoría
            
                allowPointSelect: true,
                cursor: 'pointer',
                dataLabels: {
                    enabled: false,
                    // distance: -30,
                    // style: {
                    //     color: 'white',
                    //     textOutline: 'none',
                    // },
                    //format: '{point.name}: ${point.y}'
                    format: '{point.name}',
                    // formatter: function () {
                    //     return this.name.slice(0, 3) + ': $' + this.y;
                    // },
                    connectorColor: 'rgba(128,128,128,0.5)'
                },
                // Aquí activamos los gradientes
                colors: Highcharts.getOptions().colors?.map(color => {
                    return {
                        radialGradient: {
                            cx: 0.5,
                            cy: 0.3,
                            r: 0.7
                        },
                        stops: [
                            [0, color as string], 
                            // Forzamos a que el resultado de get('rgb') se trate como string
                            [1, Highcharts.color(color).brighten(-0.3).get('rgb') as string]
                        ]
                    } as Highcharts.GradientColorObject; // Aseguramos el objeto completo
                }),
            }
        },
        series: [{
            name: 'Total',
            //colorByPoint: true,
            data: categoryAmounts,
            type: 'pie'
        } as Highcharts.SeriesPieOptions]
    };
    
    return (
        <div className="bg-white rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-5">
                <TrendingUp className="h-4 w-4 text-storm-gray"/>
                <h2 className="text-sm font-semibold uppercase tracking-wider text-storm-gray">
                    Spending Breackdown
                </h2>
            </div>
            {
                categoryAmounts.length > 0 ? (
                    <HighchartsReact highcharts={Highcharts} options={chartOptions} />
                ) : (
                    <div className="flex h-50 text-storm-gray items-center justify-center text-sm">
                        No data yet
                    </div>
                )
            }
        </div>
    )
}

export default ExpenseChart;