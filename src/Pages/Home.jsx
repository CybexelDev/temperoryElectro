import OfferCarusel from "../utils/OfferCarousel";
import BottomNavBar from "../Layout/User/BottomNavbar";
import SearchBar from "../Components/SearchBar/SearchBar";
import Categories from "../Layout/User/Categories";
import LandingPage from "../Layout/User/LandingPage";
import ListAllProducts from "../Layout/User/ListAllProducts";
import SuggestedProducts from "../Layout/User/SuggestedProducts";
import LandingNav from "../Layout/User/LandingNav";
import LandingSearchWithOptions from "../Layout/User/LandingSearchWithOptions";


export default function Home(){
    return(
        <>
        <LandingNav />
        <LandingPage />
        <LandingSearchWithOptions />
        <OfferCarusel />
        <BottomNavBar />
        <Categories />
        <SuggestedProducts />
        <ListAllProducts />

        </>
    )
}