import Slider from "react-slick";
import NewBrandCard from "../Reusable component/NewbrandCard";
import cardimg1 from "../../assets/populerdeail-card-img1.webp";
import cardimg2 from "../../assets/populerdeail-card-img2.webp";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

export default function NewBrand() {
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
 
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4, // default for large screens
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    responsive: [
      {
        breakpoint: 1200, 
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 992, 
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 768, 
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className="m-4 gift-card-background" >
      <div className="ms-4 mt-4 gift-card-heading">
        <h2>New Brands</h2>
      </div>
      <div className="">
         <Slider {...settings}>
        {cardData.map((card) => (
          <NewBrandCard
            key={card.id}
            type={card.title}
            name={card.description}
            image={card.image}
            offer={card.offer}
          />
        ))}
      </Slider>
      </div>
     
    </div>
  );
}
