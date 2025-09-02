import { useState } from "react"

export default function SubCategoryFilter({catgory}) {

     const [arrayOfSubCategory, setArrayOfSubCategory] = useState([
        "Computer",
        "Laptop",
        "Mouse",
        "Keyboard",
        "Monitor",
        "Smartphone",
        "Tablet",
        "Headphones",
        "Television",
        "Camera"
    ])

    return (
        <>
            <div className="w-[90%] h-10 mx-auto mt-4 text-sm flex  gap-2 overflow-scroll">
                {arrayOfSubCategory.map((obj) => {
                    return (
                        <>
                            <div className="w-fit px-3 text-center content-center h-full rounded-xl border border-[#e7e7e7]">{obj}</div>

                        </>
                    )
                })}

            </div>
        </>
    )
}