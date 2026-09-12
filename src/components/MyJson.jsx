import React, { useEffect, useState } from 'react'
//import data from '../assets/data.json'



export default function MyJson() {
    let [data,setData]=useState([]);

    useEffect(()=>{
        fetch('/data.json')
         .then((response)=>response.json())
         .then((data)=>setData(data));

    }, []);
  return (
    <div>
        {
            data.map((p,i)=>{
                return <div key={i}>
                    <img src ={p.profile} width="200"></img>
                    <p>{p.name}</p>
                     <p>{p.age}</p>
                      <p>{p.location}</p>
                    

                </div>
            })
        }
    </div>
  )
}