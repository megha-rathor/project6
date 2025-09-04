import OfferComponent from "../DashboardComponent/OfferComponent"
import PopularDeatils from "../DashboardComponent/PopularDetails"

export default function Dashboard(){
    
    return(
        <>
          <div className="gift-card-dashboard">
                 <OfferComponent/>
           <div className="d-flex justify-content-center mt-4 gift-card-heading"><h2>Popular Deals</h2></div> 
            <PopularDeatils/>
          </div>
       
        </>
    )
}