import React, { useEffect, useState } from 'react'

export default function Myapi2() {

    let [prod,setProd] = useState([]);
    let getapi = async()=>{
        let rdata =await fetch("https://jsonplaceholder.typicode.com/todos");
        let data =await rdata.json();
        // console.log(data);   
        setProd(data);

    }
useEffect(() =>{
    getapi();
},[]);

      return (
        <div>
        {
        prod.map((p)=>{
            return <div key = {p.id} className='col-md-4 col-lg-4 col-xl-4'>
        <h1>UserId: {p.userId}</h1>
        <h3>Title: {p.title}</h3>
        <h3>ID: {p.id}</h3>
        
        
        {/* <h2>Completed: {p.completed}</h2> */}
       
    </div>  
})
      }
      </div>
    // <div>
    //     <h1>Id:{prod.id}</h1>
    //     <h1>Title:{prod.title}</h1>
    //     <h1>price:{prod.pirce}</h1>
    //     <p>Description:{prod.description}</p>
    //     <h1>category:{prod.category}</h1>
    //     {/* <h2>Ratings:{prod.rating}</h2> */}
    //     <img src = {prod.image}></img>
    // </div>
  )
}