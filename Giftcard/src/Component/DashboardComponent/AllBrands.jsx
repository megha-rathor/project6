
import { width } from "@fortawesome/free-solid-svg-icons/fa0";
import cardimg1 from "../../assets/brandimg1.png"
import cardimg2 from "../../assets/populerdeail-card-img2.webp"
import AllBrandCard from "../Reusable component/AllBrandCard";
export default  function AllBrands(){

    const cardData = [
  {
    id: 1,
    title: "food",
    description: "Domino's",
    image: cardimg1,
    offer:"upto 8% off"
  },
  {
    id: 2,
    title: "Fashion",
    description: "Taira",
   image: cardimg2,
     offer:"Up to 12% off"
  },

  {
    id: 3,
    title: "food",
    description: "Domino's",
    image: cardimg1,
    offer:"upto 8% off"
  },
  {
    id: 2,
    title: "Fashion",
    description: "Taira",
   image: cardimg2,
     offer:"Up to 12% off"
  },
{
    id: 1,
    title: "food",
    description: "Domino's",
    image: cardimg1,
    offer:"upto 8% off"
  },
  {
    id: 2,
    title: "Fashion",
    description: "Taira",
   image: cardimg2,
     offer:"Up to 12% off"
  },
{
    id: 1,
    title: "food",
    description: "Domino's",
    image: cardimg1,
    offer:"upto 8% off"
  },
  {
    id: 2,
    title: "Fashion",
    description: "Taira",
   image: cardimg2,
     offer:"Up to 12% off"
  },
{
    id: 1,
    title: "food",
    description: "Domino's",
    image: cardimg1,
    offer:"upto 8% off"
  },
  {
    id: 2,
    title: "Fashion",
    description: "Taira",
   image: cardimg2,
     offer:"Up to 12% off"
  },
  {
    id: 1,
    title: "food",
    description: "Domino's",
    image: cardimg1,
    offer:"upto 8% off"
  },
  {
    id: 2,
    title: "Fashion",
    description: "Taira",
   image: cardimg2,
     offer:"Up to 12% off"
  },
  
  
  
  
    ]



    return(
        <>  
        <div className="d-flex  flex-column m-4 gift-card-background " >
            <div className="d-flex ms-5 ps-4 mt-4 gift-card-heading"><h2>All Brands</h2></div> 
            <div className="d-flex justify-content-center">
              <div className="row g-4 p-4 " style={{width:"90%"}}>
               {cardData.map((card)=>(
                <AllBrandCard
                key={card.id}
                  type={card.title}
               name={card.description}
                image={card.image}
                offer={card.offer}
                />
               ))
               }
              
            
              </div>
            </div>
             <div className="d-flex justify-content-center pb-2 m-3 " > <button className=" text-bg-dark " >Show More</button></div>
            
        </div>
        
        </>
    )
}