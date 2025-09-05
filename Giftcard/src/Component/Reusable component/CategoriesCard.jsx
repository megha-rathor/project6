import { height } from "@fortawesome/free-solid-svg-icons/fa0";



export default function CategoriesCard({id, name, type, image ,offer }) {

    let style={
        cardStyle:{
              height:"300px",
              padding: "10px",
            borderRadius: "16px",
            
        

        },
  
    }
  return (
    <div className="col-12 col-sm-6 col-md-4 col-lg-3 " >
        <div style={style.cardStyle}>
        <div className="d-flex h-75 justify-content-center"><img src={image}  alt={name} className="w-100 "style={{  borderRadius:"16px" }} /></div>
          <div className="mt-2"><h5>{name}</h5>
             <div style={{fontSize:"17px"}} >{type}   </div>
            <div className="text-success">{offer}</div>
            
            
          </div>
         
    
      </div>
     
    </div>
  );
}

