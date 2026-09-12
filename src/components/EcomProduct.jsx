import  React, {useEffect, useState} from 'react'
import { Link } from 'react-router-dom';

export default function EcomProduct() {
  let [product, setProduct] = useState([]);
  let getapi=async()=>{
 
    let rdata=await fetch("https://dummyjson.com/products");
    let data=await rdata.json();
    //console.log(data.products);
    setProduct(data.products);
  }

  useEffect(()=>{
    getapi();
  },[])

  return(
    <div className="row">
        {
          product.map((p)=>{
            return <div key={p.id}>
              <h1>Id: {p.id}</h1>
              <h2>Title: {p.title}</h2>
              {
                  p.tags.map((t)=>{
                    return <p>{t}</p>
                  })
              }
              <h1>dimensions:{p.dimensions.width}</h1>
              {
                p.reviews.map((r)=>{
                  return <p>{r.rating}{r.comment}</p>
                })
              }
            </div>
          })
        }
    </div>
  )
}