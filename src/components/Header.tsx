import { Wallet, Plus } from "lucide-react";

interface HeaderProps {
  isAddExpenseModalOpen: boolean,
  //setIsAddExpenseModalOpen: React.Dispatch<React.SetStateAction<boolean>>
  setAddExpenseModalOpen: (open: boolean) => void
}

const Header = (props: HeaderProps) => {
   const { setAddExpenseModalOpen } = props;

  const handleOpenAddExpenseModal = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setAddExpenseModalOpen(true);
  }

  return (
    <>
        <div className='border-b border-athens-gray'>
            <header className='flex justify-between py-4 px-6 max-w-7xl m-auto'>
                <div className='flex items-center gap-3'>
                    <div className='w-9 h-9 bg-sky-500 flex justify-center items-center rounded-xl py-4'>
                        <Wallet className="w-4 h-4 text-white" />
                    </div>
                    <h1 className='text-lg font-bold text-mauve-600'>Expenses</h1>
                </div>
                <button className='bg-sky-500 text-sm flex items-center text-white border 
                                    border-sky-500 rounded-md gap-2 px-7 py-2 hover:bg-sky-600
                                    hover:text-white transition-colors duration-200 shadow-lg 
                                    font-medium cursor-pointer'
                        onClick={handleOpenAddExpenseModal}
                        >
                    <Plus className="w-4 h-4" /> New Expense
                </button>            
            </header>
        </div>
    </>
  )
}

export default Header;