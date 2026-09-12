import React, { useState, useEffect } from 'react'

export default function MyApi() {
  let [product, setProduct] = useState([])

  let getapi = async () => {
    //let rdata = await fetch('https://fakestoreapi.com/products/5')
    let rdata = await fetch('https://fakestoreapi.com/products')

    let jsonData = await rdata.json()
    //console.log(jsonData);
    setProduct(jsonData)
  }
 
  useEffect(() => {
    getapi()
  }, [])

  return (
    <div>
        {/* <div>
           <h2>ID: {p.id}</h2>
          <h2>Title: {p.title}</h2>
          <h2>price: {p.price}</h2>
          <h2>Category: {p.category}</h2>
          <p>{p.description}</p>
          <img src={p.image} alt={p.title} width="150" />
         </div> */}


    <div className='row'>
      <h2 style={{ textAlign: 'center' }}>Product Details</h2>
      {product.map((p) => (
        <div key={p.id} className='col-md-4 col-lg-4 col-xl-4'>
          <h2>ID: {p.id}</h2>
          <h2>Title: {p.title}</h2>
          <h2>price: {p.price}</h2>
          <h2>Category: {p.category}</h2>
          <p>{p.description}</p>
          <img src={p.image} alt={p.title} width="150" />
        </div> 
      ))}
      </div>
    </div>
  )
}