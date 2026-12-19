import React from 'react'
import { BrowserRouter,Route,Routes } from 'react-router-dom'
import Nav from '../Pages/Nav'
import Home from '../Pages/Home'
import Contact from '../Pages/Contact'
import About from '../Pages/About'
//import AllProduct from './AllProduct'
import ProductDetails from './ProductDetails'
import EcomProduct from './EcomProduct'
import SimpleImageSlider from "react-simple-image-slider";

const images = [
  { url: "images/img1.jpg" },
  { url: "images/batman.jpg" },
  { url: "images/jethalal.jpg" },
];

export default function MyProject() {
  let w = "100%";
  return (
    <div>
        <BrowserRouter>
            <Nav/>
            <div>
              <SimpleImageSlider
                width={896}
                height={504}
                images={images}
                showBullets={true}
                showNavs={true}
              />
            </div>
            <Routes>
                <Route path="/home" element={<Home />}></Route>
                <Route path="/about" element={<About />}></Route>
                <Route path="/contact" element={<Contact />}></Route>
                {/* <Route path="/allproduct" element={<AllProduct />}></Route> */}
                <Route path="/product/:id" element={<ProductDetails />}></Route>
                <Route path="/ecomproduct" element={<EcomProduct />}></Route>
            </Routes>
        </BrowserRouter>
    </div>
  )
}