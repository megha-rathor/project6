import "./Dashboard.css"
import 'bootstrap/dist/css/bootstrap.min.css';


export default function Navbar(){
    return(
        <>
           <div className="gift-card-navbar">
              <div className="gift-card-nav">
                  <div className="gift-card-navoption">
                      <h2>GiftCard</h2>
                  </div>
                
                      <input type="search" className="gift-card-navsearch" name="search" placeholder="Search for your favorite brands"/>
                 
                  <div className="gift-card-navoption">
                     Sign in
                  </div>
              </div>
           </div>
        </>
    )
}