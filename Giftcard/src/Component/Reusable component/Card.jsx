import { width } from "@fortawesome/free-solid-svg-icons/fa0";

export default function Card({id, name, type, image ,offer }) {

    let style={
        cardStyle:{
                 minWidth:"200px",
                  minheight:"250px",
               border: "1px solid #ddd",
              padding: "10px",
            borderRadius: "16px"
            }
    }
  return (
    <div className="d-flex flex-column card" style={style.cardStyle}>
        <div className="d-flex justify-content-center"><img src={image}  alt={name} className="w-100 h-100"/></div>
         <div><hr ></hr>  </div>
          <div>
             <div className="fs-6 fw-ligh" >{type}</div>
             <h5  >{name}</h5>
            
          </div>
          <div> {offer}</div>
    
      
     
    </div>
  );
}

