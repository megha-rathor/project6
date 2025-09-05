import Card from "../Reusable component/Card";
import cardimg1 from "../../assets/populerdeail-card-img1.webp"
import cardimg2 from "../../assets/populerdeail-card-img2.webp"
export default  function PopularDeatils(){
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
           <div className="d-flex flex-nowrap p-4 gap-4 overflow-x-scroll w-100" >
               {cardData.map((card)=>(
                <Card
                key={card.id}
                  type={card.title}
               name={card.description}
                image={card.image}
                offer={card.offer}
                />
               ))
               }
              
            
           </div>
        </>
    )
}