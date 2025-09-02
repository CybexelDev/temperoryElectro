import { useState } from "react";
import PriceRange from "../Buttons/PrizeRange";
import CountInput from "../Inputs/CountInput";
import { handleDeleteproduct } from "../../api/adminApi";
import { deleteCartProduct } from "../../api/productApi";
import { useNavigate } from "react-router-dom";
import sample from "../../assets/Images/offers/offer-four.jpg"


export default function CartProductCard({ item,countPriceArray, setCountPriceArray , handleSetArray,handleDeleteCartProducts }) {
  const [count, setCount] = useState(1);
  
  
  const navigate = useNavigate()

  const handleCount =(action)=>{
    let value = count
    if(action=='+'){
      value ++
    }else{
      if(value>1){
        value --
      }
    }
    setCount(value)
  }


 


  return (
    <>
     <div className="w-full h-fit gap-4 flex items-center">
                    <div className="w-20 shrink-0 h-20 rounded-xl bg-[#0b58b1]">
                      <img className="w-full h-full object-cover object-center rounded-xl" src={sample}></img>
                    </div>
                    <div className="w-full flex flex-col truncate h-full">
                        <h2 className="font-semibold truncate">Computer</h2>
                        <h2 className="text-xs truncate">Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</h2>
                        <h2 className="text-lg truncate mt-1">₹ 12349</h2>
                        <div className="w-full h-fit flex items-center justify-between">
                            <h3 className="text-xs flex text-[#00497a]">Get details <svg xmlns="http://www.w3.org/2000/svg" className="self-center" width={14} height={14} viewBox="0 0 24 24"><path fill="#00497a" d="M8 6.82v10.36c0 .79.87 1.27 1.54.84l8.14-5.18a1 1 0 0 0 0-1.69L9.54 5.98A.998.998 0 0 0 8 6.82"></path></svg></h3>
                            <div className="flex gap-1 w-fit h-fit items-center">
                                <svg onClick={()=>{
                                  handleCount('+')
                                }} xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 1024 1024"><path fill="#929292" d="M512 0C229.232 0 0 229.232 0 512c0 282.784 229.232 512 512 512c282.784 0 512-229.216 512-512C1024 229.232 794.784 0 512 0m0 961.008c-247.024 0-448-201.984-448-449.01c0-247.024 200.976-448 448-448s448 200.977 448 448s-200.976 449.01-448 449.01M736 480H544V288c0-17.664-14.336-32-32-32s-32 14.336-32 32v192H288c-17.664 0-32 14.336-32 32s14.336 32 32 32h192v192c0 17.664 14.336 32 32 32s32-14.336 32-32V544h192c17.664 0 32-14.336 32-32s-14.336-32-32-32"></path></svg>
                                <h3 className="w-6 h-6  border-[#a09f9f text-center text-xs font-bold content-center">{count}</h3>
                                <svg onClick={()=>{
                                  handleCount('-')
                                }} xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 1024 1024"><path fill="#929292" d="M512 0c283 0 512 229 512 512s-229 512-512 512S0 795 0 512S229 0 512 0m0 961c247 0 448-202 448-449S759 64 512 64S64 265 64 512s201 449 448 449m-35-417H288c-18 0-32-14-32-32s14-32 32-32h448c18 0 32 14 32 32s-14 32-32 32z"></path></svg>
                            </div>
                        </div>
                    </div>
                </div>
                     <hr className="mt-4 mb-4"></hr>
    </>
  );
}
