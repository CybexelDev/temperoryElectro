import { useLocation } from "react-router-dom";
import SearchBar from "../Components/SearchBar/SearchBar";
import Navbar from "../Layout/User/Navbar";
import FilterSection from "../Layout/User/FilterSection";
import SubCategoryFilter from "../Layout/User/SubCategoryFilter";
import { useState } from "react";
import ListAllProducts from "../Layout/User/ListAllProducts";

export default function CategoryPage() {


  const location = useLocation();
  const { name } = location.state || {};
  const [category, setCategory] = useState(name)
  return (
    <>
      <Navbar />
      <div className=" pt-24">
        <FilterSection category={category} setCategory={setCategory} />
        <SubCategoryFilter category={category} />
        <ListAllProducts />

      <div className="">

      </div>








      </div>
    </>
  )
}