import { useNavigate } from "react-router-dom"

export default function Categories() {

    const navigate = useNavigate()

    return (
        <>
            <div className="w-[90%] chewy h-20 flex gap-2 mt-4 mx-auto">
               
                <div onClick={()=>{
                    navigate('/category',{ state: { name: "Newly"} })
                }} className="w-full bg-[#1a1a1a] rounded-xl content-center text-center P-3">
                    <h3 className="text-[#ffffffcc] popins font-extrabold text-sm">Newly</h3>
                </div>
                <div onClick={()=>{
                    navigate('/category',{ state: { name: "Refurbished"} })
                }} className="w-full bg-[#1a1a1a] rounded-xl content-center text-center P-3">
                    <h3 className="text-[#ffffffcc] popins font-extrabold text-sm">Refurbished</h3>
                </div>
                <div onClick={()=>{
                    navigate('/category',{ state: { name: "Seconds"} })
                }} className="w-full bg-[#1a1a1a] rounded-xl content-center text-center P-3">
                    <h3 className="text-[#ffffffcc] popin font-extrabold text-sm">Seconds</h3>
                </div>
            </div>
        </>
    )
}