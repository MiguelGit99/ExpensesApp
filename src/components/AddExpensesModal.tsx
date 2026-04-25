import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { 
    Dialog, 
    DialogClose, 
    DialogContent, 
    DialogHeader, 
    DialogTitle,
    DialogFooter,
    DialogDescription,
} from "@/shared/ui/dialog"
import { useForm, type SubmitHandler } from "react-hook-form";
import { expensesValidations } from "@/schemas/expenses";
import type { IExpense } from "@/types/expenses"
import {Popover, PopoverContent, PopoverTrigger} from '@/shared/ui/popover'
import { CalendarIcon } from "lucide-react";
import { Calendar } from "@/shared/ui/calendar";
import { useState } from "react";
import { format } from "date-fns"
import { Controller } from "react-hook-form";
import { CATEGORIES } from "@/types/expenses";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/select";


interface ModelProps {
    isAddExpenseModalOpen: boolean,
    setAddExpenseModalOpen: (open: boolean) => void,
    setAddEditExpense: (data: IExpense) => void,
    editExpense: IExpense | null,
    setEditExpense: (expense: IExpense | null) => void
}

const AddExpensesModal = (props: ModelProps) => {
    const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
    const { isAddExpenseModalOpen, setAddExpenseModalOpen, setAddEditExpense, editExpense } = props;
    const { register, handleSubmit, control, formState: { errors }, reset } = useForm<IExpense>(
        { // values es reactivo, mientras que defaultValues no es reactivo solo carga la primera vez
        values: editExpense ?? {
            id: "",
            title: "",
            amount: 0.00,
            date: undefined,
            category: undefined
        }
        }
    );
    
    //console.log("editExpense", editExpense);
    
    //const categories = [...CATEGORIES]

    const handleOpenAddExpenseModal = (open: boolean) => {
        setAddExpenseModalOpen(open); 
    }

    const handleSelectedDate = (selectedDate: Date | undefined, field: any)  => {
        field.onChange(selectedDate);
        setIsDatePickerOpen(false);
    }

    const handleFormSubmit: SubmitHandler<IExpense> = (formData: IExpense) => {
        //console.log(formData);

        setAddEditExpense(formData);
        // limpia datos de la forma
        reset();
 
        return formData;
    }

    return (
        <>
        <Dialog open={isAddExpenseModalOpen} onOpenChange={handleOpenAddExpenseModal}>
            <DialogContent className="max-w-md"
                onPointerDownOutside={(e) => e.preventDefault()}
                >
                <DialogHeader>
                    <DialogTitle className="border-b py-1 border-mauve-400 text-mauve-500 italic">
                        {!editExpense ? "New Expense": "Edit Expense"}
                    </DialogTitle>
                    <DialogClose onClick={() => setAddExpenseModalOpen(false)}></DialogClose>
                    <DialogDescription className="text-sm text-mauve-400 italic">* Fill required fields</DialogDescription>
                </DialogHeader>
                
                <form onSubmit={handleSubmit(handleFormSubmit)}>
                    <div className="flex flex-col gap-2">
                        <div className="flex flex-col gap-4">
                            <div className="flex flex-col gap-2">
                                <label htmlFor="title" className="text-sm font-medium leading-none">Title</label>
                                <Input type="text" id="title" placeholder="coffe, groceries, etc." autoFocus 
                                    {...register("title", expensesValidations.title)} />
                                <p className="text-xs text-red-600 font-medium">{errors.title?.message}</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="flex flex-col gap-2 w-full">
                                <label htmlFor="amount" className="text-sm font-medium leading-none">Amount ($)</label>
                                <Input type="number" id="amount" placeholder="0.00" 
                                    {...register("amount", expensesValidations.amount)} />
                                <p className="text-xs text-red-600 font-medium">{errors.amount?.message}</p>      
                            </div>
                            <div className="flex flex-col gap-2 w-full">
                                <label htmlFor="date" className="text-sm font-medium leading-none">Date</label>
                                <Controller
                                    control={control}
                                    name="date"
                                    rules={expensesValidations.date}
                                    render={({field}) => (
                                    <Popover open={isDatePickerOpen} onOpenChange={setIsDatePickerOpen}>
                                        <PopoverTrigger asChild className="cursor-pointer">
                                            <Button
                                            variant="outline"
                                            data-empty={!field.value}
                                            className="justify-start text-left font-normal data-[empty=true]:text-muted-foreground"
                                            >
                                            <CalendarIcon />
                                            {field.value ? format(field.value, "yyyy-MM-dd") : <span>Pick a date</span>}
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0">
                                            <Calendar mode="single" selected={field.value ?? undefined} onSelect={(selectedDate) => handleSelectedDate(selectedDate, field)} />
                                        </PopoverContent>
                                    </Popover>
                                    /* {date ? date.toLocaleDateString() : "Select date"} */
                                )}
                                />
                                <p className="text-xs text-red-600 font-medium">{errors.date?.message}</p>
                                                                
                            
                            </div>
                        </div>
                        <div className="flex flex-col gap-4">
                            <div className="flex flex-col gap-2">
                                <label htmlFor="category" className="text-sm font-medium leading-none">Category</label>
                                <Controller
                                    control={control}
                                    name="category"
                                    rules={expensesValidations.category}
                                    render={({field}) => (
                                        <Select value={field.value} onValueChange={(value) => (field.onChange(value))}>
                                            <SelectTrigger className={`w-full ${field.value ? "capitalize": ""} cursor-pointer`}>
                                                <SelectValue placeholder="Select a category" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectGroup>
                                                    {CATEGORIES.map((cat) => (
                                                        <SelectItem key={cat} value={cat} className="capitalize">{cat}</SelectItem>
                                                    ))}
                                                </SelectGroup>
                                            </SelectContent>
                                        </Select>
                                )}/>
                                <p className="text-xs text-red-600 font-medium">{errors.category?.message}</p>
                                
                            </div>
                        </div>
                        
                    </div>

                    <DialogFooter className="sm:justify-start mt-2">
                        <button type="submit" className='bg-sky-500 text-sm flex items-center text-white border 
                                    border-sky-500 rounded-md gap-2 px-7 py-0 hover:bg-sky-600
                                    hover:text-white transition-colors duration-200 shadow-lg 
                                    font-medium cursor-pointer'
                                // onClick={handleSaveExpenses}
                                >
                            {!editExpense ? "Add": "Edit"}
                        </button>
                        <DialogClose asChild>
                            <Button type="button"
                                    className="hover:bg-mauve-600" 
                                    onClick={() => setAddExpenseModalOpen(!isAddExpenseModalOpen)}>Close</Button>
                        </DialogClose>
                    </DialogFooter>
                </form>

                
            </DialogContent>
        </Dialog>

        </>
    )
}

export default AddExpensesModal;