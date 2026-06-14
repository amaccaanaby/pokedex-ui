

interface HeaderProps {
  currentPage: number;
}
    const Header = ({ currentPage }: HeaderProps) => {
        return(
            <>
            
            <div>
                <div className="relative flex justify-between items-center p-3 border h-20 border-black bg-white">
                    <div className="bg-black text-yellow-400 flex justify-center items-center h-7 w-30 font-black tracking-widest text-xs">
                    POKEMON DEX
                    </div>

                    <div className="border border-black bg-amber-100 font-bold text-sm">
                    PAGE {currentPage + 1}
                    </div>
                    <div className="absolute inset-0 translate-x-2 translate-y-2 border bg-yellow-300 z-[-10]"></div>
                </div>
            </div>

            
             </>
        )
    }
export default Header;