import Navbar from "./Component/Strcture/Navbar"
import Footer from "./Component/Strcture/Footer"
import { Outlet } from "react-router-dom"

export default function Layout(){


    return(
        <>
          {/* <Navbar/> */}
            <main >
               <Outlet/>
            </main>
          {/* <Footer/> */}
        </>
    )
}