import Card from "../Reusable component/Card";
import cardimg1 from "../../assets/populerdeail-card-img1.webp"
import cardimg2 from "../../assets/populerdeail-card-img2.webp"
export default  function PopularDeatils(){
    const cardData = [
  {
    id: 1,
    title: "Card 1",
    description: "This is the first card.",
    image: cardimg1,
    offer:"8%"
  },
  {
    id: 2,
    title: "Card 2",
    description: "This is the second card.",
   image: cardimg2,
     offer:"18%"
  },
  {
    id: 3,
    title: "Card 3",
    description: "This is the third card.",
   image: cardimg1,
     offer:"28%"
  },
  {
    id: 4,
    title: "Card 3",
    description: "This is the third card.",
    image: cardimg2,
  },
  {
    id:5 ,
    title: "Card 3",
    description: "This is the third card.",
    image: cardimg1,
  },
    {
    id:5 ,
    title: "Card 3",
    description: "This is the third card.",
    image: cardimg2,
  },
    {
    id:5 ,
    title: "Card 3",
    description: "This is the third card.",
    image: cardimg1,
  },
  
  
  
  
];


    return(
        <>
           <div className="d-flex flex-nowrap p-4 gap-3 overflow-x-scroll" style={{width:"100%" ,height:"280px"}}>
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