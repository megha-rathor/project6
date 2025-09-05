let pageLimit=4

import Card from "../Reusable component/Card";
import cardimg1 from "../../assets/travel.jpeg"
import cardimg2 from "../../assets/food.jpeg"
import CategoriesCard from "../Reusable component/CategoriesCard"
import { useState } from "react";
export default  function CategoriesBrand(){

    const[visibleCard, setVisibleCard]=useState(pageLimit)

    const cardData = [
  {
    id: 1,
    title: "+70 brands",
    description: "Travel.",
    image: cardimg1,
    offer:"upto 8% off"
  },
  {
    id: 2,
    title: "+50 brands",
    description: "Food",
   image: cardimg2,
     offer:"Up to 12% off"
  },

  {
  id: 3,
  title: "+60 brands",
  description: "Fashion .",
  image: cardimg1,
  offer: "Up to 12% off"
}
,
  {
    id: 1,
    title: "+70 brands",
    description: "Travel.",
    image: cardimg1,
    offer:"upto 8% off"
  },
  {
    id: 2,
    title: "+50 brands",
    description: "Food",
   image: cardimg2,
     offer:"18%"
  },

  {
  id: 3,
  title: "+60 brands",
  description: "Fashion .",
  image: cardimg1,
  offer: "Up to 12% off"
},
 
  
  
  
  
    ]

   const showMoreCard=()=>{
     setVisibleCard((prv)=> prv + pageLimit)
   }
    return(
        <>
        
           <div className="row g-4 p-4 w-100" >
               {cardData.slice(0 ,visibleCard).map((card)=>(

                <CategoriesCard
                key={card.id}
                  type={card.title}
               name={card.description}
                image={card.image}
                offer={card.offer}
                />
               ))
               }
               
            </div>
       
            {visibleCard < cardData.length &&(
                <div className="d-flex justify-content-center pb-2 m-3 " onClick={showMoreCard}> <button className=" text-bg-dark " >Show More</button></div>
            )

            }
             
        </>
    )
}