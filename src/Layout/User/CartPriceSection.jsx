export default function CartPriceSection(){
    return(
        <>
        <div className="w-full ">
            <div className="bg-[#f1f1f1] rounded-xl w-full flex flex-col gap-3 h-fit p-5">
                <div className="w-full flex justify-between">
                    <h3 className="text-xs">Item Amount</h3>
                    <h3 className="text-xs font-bold">34505</h3>
                </div>
                <div className="w-full flex justify-between">
                    <h3 className="text-xs">Discount</h3>
                    <h3 className="text-xs font-bold">34505</h3>
                </div>
                <hr className="border-[#d8d8d8] border"></hr>
                <div className="w-full flex justify-between">
                    <h3 className="text-md font-bold">Total Amount</h3>
                    <h3 className="text-md font-bold">34505</h3>
                </div>
            </div>
        </div>
        </>
    )
}