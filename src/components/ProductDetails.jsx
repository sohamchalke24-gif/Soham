import  React, {useEffect, useState} from 'react'
import { Link, useParams } from 'react-router-dom';

export default function ProductDetails() {
  let [product, setProduct] = useState([]);
  let {id}=useParams();

  let getapi=async()=>{
    let rdata=await fetch(`https://fakestoreapi.com/products/${id}`);
    let data=await rdata.json();

    setProduct(data);
    console.log(data.rating.rate);
  }

  useEffect(()=>{
    getapi();
  },[])

  return(
    <div>
        <h1>Id: {product.id}</h1>
        <h2>Title: {product.title}</h2>
        <h2>Price: {product.price}</h2>
        <p>Description: {product.description}</p>
        <h2>Category: {product.category}</h2>
        <img src={product.image} alt="image" width="200px"></img>
      </div>
  )
}