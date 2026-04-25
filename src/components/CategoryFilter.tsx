import { CATEGORY_ICON } from "@/lib/contants"
import { CATEGORIES, type ICategory} from "@/types/expenses"
import clsx from "clsx"

interface CategoryFilterProps {
    filter: ICategory | null,
    setFilter: (filter: ICategory | null) => void
}

const CategoryFilter = (props: CategoryFilterProps) => {
    const allCategories = ["All", ...CATEGORIES]
    
    const handlerSetCategoryFilter = (filter: ICategory) => {
        props.setFilter(filter);
    }

    return (
        <>
        <div className="flex flex-wrap gap-2 mb-5">
            {
            allCategories.map((cat, index) => (
                <button 
                    key={index}
                    className={clsx(`text-storm-gray font-medium text-sm px-3.5 py-1.5 bg-athens-gray 
                        rounded-full gap-1.5 flex items-center cursor-pointer`, 
                        (cat === props.filter || (cat=="All" && props.filter==null)) && "bg-sky-500 text-white")} 
                    onClick={() => handlerSetCategoryFilter((cat != "All" ? cat: null) as ICategory)}>
                    
                    <span>{CATEGORY_ICON[cat as ICategory]}</span>
                    {cat}
                
                </button>
            ))
            }
        </div>
        </>
    )
}

export default CategoryFilter;