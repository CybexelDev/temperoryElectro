import { useNavigate } from "react-router-dom";
import Navbar from "../Layout/User/Navbar";
import sample from "../assets/Images/products/shoeThree.png"
import { ProductImagecarousel } from "../utils/ProductImageCarousel";

export default function ProductDetailingPage(){
    const navigate = useNavigate()
    return(
        <>
        {/* <Navbar /> */}
        <div className="h-full w-full">
        
        
        <div className="w-full h-[50vh] top-0 -z-10 rounded-b-2xl">
            <div onClick={()=>{
                window.history.back()
            }} className="w-12 h-12 rounded-full top-3 content-center justify-items-center left-3 z-20 absolute bg-[black]">
                <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24"><g fill="none" fillRule="evenodd"><path d="M24 0v24H0V0zM12.593 23.258l-.011.002l-.071.035l-.02.004l-.014-.004l-.071-.035q-.016-.005-.024.005l-.004.01l-.017.428l.005.02l.01.013l.104.074l.015.004l.012-.004l.104-.074l.012-.016l.004-.017l-.017-.427q-.004-.016-.017-.018m.265-.113l-.013.002l-.185.093l-.01.01l-.003.011l.018.43l.005.012l.008.007l.201.093q.019.005.029-.008l.004-.014l-.034-.614q-.005-.019-.02-.022m-.715.002a.02.02 0 0 0-.027.006l-.006.014l-.034.614q.001.018.017.024l.015-.002l.201-.093l.01-.008l.004-.011l.017-.43l-.003-.012l-.01-.01z"></path><path fill="#fff" d="M2.614 5.426A1.5 1.5 0 0 1 4 4.5h10a7.5 7.5 0 1 1 0 15H5a1.5 1.5 0 0 1 0-3h9a4.5 4.5 0 1 0 0-9H7.621l.94.94a1.5 1.5 0 0 1-2.122 2.12l-3.5-3.5a1.5 1.5 0 0 1-.325-1.634" strokeWidth={0.5} stroke="#fff"></path></g></svg>
            </div>
            <ProductImagecarousel />
            {/* <img className="w-full h-full rounded-b-[50px] object-cover object-center" src={sample}></img> */}
        </div>
        <div className="w-[90%] mx-auto flex flex-col gap-2 mt-6">
            <h3 className=" font-bold text-xl py-2 px-2 bg-[#f1f1f1] text-[#272727] w-fit rounded-xl h-fit">₹ 30404</h3>
            <h3 className="font-bold text-3xl">Oppo K13</h3>
            <h3 className="text-md">Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</h3>
        <div className="w-full h-14 text-md flex mt-6 gap-2">
            <button className="w-fit px-4 h-full bg-[#1b1b1b] text-[#dddddd] font-bold rounded-full">Enquiry</button>
            <button className="w-full h-full bg-[#dbdbdb] rounded-full font-bold">Add to cart</button>
        </div>
        </div>
        </div>
        </>
    )
}