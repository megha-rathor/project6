
import "./NewBrand.css"
import { useEffect,useState } from "react";


export default function NewBrandCard({ id, name, type, image, offer }) {
  return (
    <div
      className="d-flex flex-column mb-4 mt-4  new-brand-card"
      style={{
        minHeight: "280px",
        maxWidth: "200px",
        padding: "10px",
        border: "1px solid #ddd",
          background: "#f8f9fa",
        borderRadius: "16px",
        margin: "0 auto",
      }}
    >
      <div className="d-flex  p-2 h-75 w-100 justify-content-center">
        <img
          src={image}
          alt={name}
          className="w-100 h-100"
          
        />
      </div>
        
          <div className="h-25 ">
            <hr></hr>
             <div className="fs-6 fw-ligh" >{type}</div>
             <h5 >{name}</h5>
              <div className="d-flex align-items-center text-success"> {offer}</div>
            
          </div>
      
       
       
       
      </div>
   
  );
}
