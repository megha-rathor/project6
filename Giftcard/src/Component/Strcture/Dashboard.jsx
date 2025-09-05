
import PopularDeals from "../DashboardComponent/PopularDeals"
import HeroSection from "../DashboardComponent/HeroSection"
import CategoriesBrand from "../DashboardComponent/CategoriesBrand"
import AllBrands from "../DashboardComponent/AllBrands"
import NewBrand from "../DashboardComponent/NewBrand"

export default function Dashboard(){
    
    return(
        <>
          <div className="gift-card-dashboard">
                 <HeroSection/>
                <div className="d-flex flex-column ">
                   <div className="d-flex justify-content-center mt-4 gift-card-heading"><h2>Popular Deals</h2></div> 
                   <PopularDeals/>
                </div>
                <div className="d-flex flex-column m-4 gift-card-background">
                   <div className="d-flex  mt-4 ms-4 gift-card-heading"><h3>Category Brands</h3></div> 
                   <CategoriesBrand/>
                </div>
                    <NewBrand/>
                   <AllBrands/>
              
                <div></div>
          </div>
           
         

       
        </>
    )
}