import CartPriceSection from "./CartPriceSection";
import CartProductsSection from "./CartProductsSection";
import Navbar from "./Navbar";
import SuggestedProducts from "./SuggestedProducts";

export default function CartPage() {
  return (
    <>
      <Navbar />
      <div className="w-[90%] pt-24 mx-auto h-fit pb-6">
          <CartProductsSection />
          <CartPriceSection />
          <button className="w-full h-10 rounded-xl mt-5 text-[#eeeeee] bg-[#000000] text-sm font-bold">Confirm & Pay</button>
      </div>
          <SuggestedProducts />
    </>
  )
}