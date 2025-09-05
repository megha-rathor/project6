import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import './App.css'
import { Routes ,Route } from 'react-router-dom'
import Layout from './Layout'
import Dasboard from "./Component/Strcture/Dashboard"
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";


function App() {


  return (
    <>
     <Routes>
       <Route path='/' element={<Layout/>}>
          <Route index  element={<Dasboard/>}></Route>
          
       </Route>
     </Routes>
     
    </>
  )
}

export default App
