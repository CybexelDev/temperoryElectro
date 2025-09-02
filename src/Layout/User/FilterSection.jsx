import { useState } from "react";
import SearchBar from "../../Components/SearchBar/SearchBar";

export default function FilterSection({ category,setCategory }) {

    const [isDropdown, setIsDropdown] = useState(false)
    const [arrayOfDrops, setArrayOfDrops] = useState(['Newly', 'Refurbished', 'Seconds'])
   

    return (
        <>

            <div className="w-[90%] mx-auto justify-end flex h-10 gap-2">
                <div onClick={() => {
                    setIsDropdown(!isDropdown)
                }} className="w-[40%] bg-[black] relative rounded-full items-center p-2 flex h-full">
                    <div className="">
                        <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="-5 -7 24 24"><path fill="white" d="M1 0h5a1 1 0 1 1 0 2H1a1 1 0 1 1 0-2m7 8h5a1 1 0 0 1 0 2H8a1 1 0 1 1 0-2M1 4h12a1 1 0 0 1 0 2H1a1 1 0 1 1 0-2"></path></svg>
                    </div>
                    <div className="w-full h-full text-center content-center">
                        <h3 className="text-[white] text-xs font-semibold">{category}</h3>
                    </div>
                    {isDropdown ?
                        <div className="w-full fit top-11 left-0 absolute flex flex-col gap-1">
                            {arrayOfDrops?.map((el) => {

                                if (el != category) {
                                    return (
                                        <>
                                            <div onClick={() => {
                                                setCategory(el)
                                            }} className="w-full h-10 shadow-md border border-[#d4d3d3] text-xs font-semibold text-center content-center bg-[#f7f7f7] rounded-full">
                                                {el}
                                            </div>
                                        </>
                                    )
                                }
                                return null;
                            })}

                        </div> :
                        null
                    }
                </div>
                <div className=" w-[60%]">
                    <SearchBar />
                </div>
            </div>


        </>
    )
}