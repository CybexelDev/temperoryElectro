import { useNavigate } from "react-router-dom";

export default function ProductCards({card}){

  const navigate  = useNavigate()
  console.log(card,'carddd');
  

  return(
    <>
    <div onClick={()=>{
        navigate('/details')
    }} className="w-full h-fit rounded-lg bg-[#ffffff]">
      <div className="h-44 w-full">
        <img className="w-full h-full border object-cover rounded-lg" src={card?.images[0]}></img>
      </div>
      <h3 className="text-sm mt-1 text-left truncate text-[#0f0f0f] font-semibold">{card?.name}</h3>
      <div className="flex gap-2">
      <h3 className="text-base line-through font-bold popins text-left truncate text-[#949292]">₹ {card?.maxprice}</h3>
      <h3 className="text-base font-bold popins text-left truncate text-[#000000]">₹ {card?.maxprice}</h3>
      </div>
    </div>
    </>
  )
}