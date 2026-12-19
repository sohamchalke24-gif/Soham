import React from 'react'
import { Link } from 'react-router-dom'
import "./Nav.css";

export default function Nav() {
  return (
    <div className="nav">
        <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/About">About</Link></li>
            <li><Link to="/Contact">Contact</Link></li>
            <li><Link to="/allProduct">All Product</Link></li>
            <li> <Link to ="/ecomproduct">Ecom-Product</Link></li>
        </ul>
    </div>
  )
}