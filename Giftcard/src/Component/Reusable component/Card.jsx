import { width } from "@fortawesome/free-solid-svg-icons/fa0";

export default function Card({id, name, type, image ,offer }) {

    let style={
        cardStyle:{
                 minWidth:"150px",
               border: "1px solid #ddd",
              padding: "10px",
            borderRadius: "16px"
            },
       nameStyle:{
            whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
            fontSize:"16px"
       }
    }
  return (
    <div className="d-flex flex-column card" style={style.cardStyle}>
        <div className="d-flex justify-content-center"><img src={image}  alt={name} style={{ width: "80%" ,height:"90px" }} /></div>
         <div><hr ></hr>  </div>
          <div>
             <div style={{fontSize:"12px"}} >{type}</div>
             <h5 style={style.nameStyle} >{name}</h5>
            
          </div>
          <div> {offer}</div>
    
      
     
    </div>
  );
}

