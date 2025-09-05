import { useEffect, useState } from "react"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";



import img3 from "../../assets/card_img-3.webp"
import img2 from "../../assets/card_img2.webp"

export default function HeroSection(){
      
     let images=[img2,img3]
    const [currentImgIndex, setCurrentImgIndex] = useState(0);
   const [nextImgIndex, setNextImgIndex] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);
   const [direction, setDirection] = useState("right"); 

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 4000);
    return () => clearInterval(interval);
  }, [nextImgIndex]);

  const handleNext = () => {
    if (isAnimating) return;
      setDirection("right");
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentImgIndex(nextImgIndex);
      setNextImgIndex((nextImgIndex + 1) % images.length);
      setIsAnimating(false);
    }, 800);
  };

  const handlePrev = () => {
    if (isAnimating) return;
     setDirection("left");
    setIsAnimating(true);
    setTimeout(() => {
      let prevIndex = (currentImgIndex - 1 + images.length) % images.length;
      setCurrentImgIndex(prevIndex);
      setNextImgIndex((prevIndex + 1) % images.length);
      setIsAnimating(false);
    }, 800);
  };


    return(
        <>
         <div className=" d-flex  flex-column dashboard-header ">
               <div className="d-flex  dashboard-header-section1">
                     <div className="ms-4 mt-5 dashboard-header-part1">
          
          <img
            key={currentImgIndex}
            src={images[currentImgIndex]}
            className={`gift-card-img ${
              isAnimating
                ? direction === "right"
                  ? "slide-out-left"
                  : "slide-out-right"
                : "active"
            }`}
          />

        
          {isAnimating && (
            <img
              key={nextImgIndex}
              src={images[nextImgIndex]}
              className={`gift-card-img ${
                direction === "right" ? "slide-in-right" : "slide-in-left"
              }`}
            />
          )}
           <button className="nav-btn left-btn" onClick={handlePrev}>
            <FontAwesomeIcon icon={faChevronLeft} />
          </button>
          <button className="nav-btn right-btn" onClick={handleNext}>
            <FontAwesomeIcon icon={faChevronRight} />
          </button>
        </div>
                    <div className="ms-4 mt-5 d-flex flex-column align-items-center justify-content-center dashboard-header-part2 ">
                        <h1>Unlock instant savings</h1><h1> on 300+ brands with </h1> <h1>Gift Cards</h1>
                          <div >Save With Dealzy</div>
                        
                    </div>
                </div>
                <div className="d-flex ms-4 mt-3 mb-3 justify-content-between  w-75  ">
                       <div>Instant Delivery</div>
                       <div>Safe $ Secure</div>
                       <div>24/7 Support</div>
                </div>
               
                
        </div>
        </>
    )
}