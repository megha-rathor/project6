import { height, width } from "@fortawesome/free-solid-svg-icons/fa0";

export default function AllBrandCard({id, name, type, image ,offer }) {

    let style={
        cardStyle:{
                    maxWidth:"200px",
                    height:"260px",
                   border: "1px solid #ddd",
              padding: "10px",
            borderRadius: "16px",
           
              background: "#f8f9fa"
         
            },
      
    }
  return (
    <div className="col-12 col-xs-6 col-sm-4 col-md-4 col-lg-3 col-xxl-2 z-1" >
        <div style={style.cardStyle}>
        <div className="d-flex p-2 h-50 w-100 justify-content-center"><img src={image}  alt={name}  className="w-100 h-100" /></div>
         
          <div className="h-25 ">
            <hr></hr>
             <div className="fs-6 fw-ligh" >{type}</div>
             <h5 >{name}</h5>
            
          </div>
          <div className="h-25 d-flex align-items-center"> {offer}</div>
    
      </div>
     
    </div>
  );
}

