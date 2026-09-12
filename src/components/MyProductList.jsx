import React, { useState } from 'react'
export default function MyHook() {
    let [list, setList] = useState([{"id":101,"pname":"Mobile","price":80000},
        {"id":102,"pname":"Laptop","price":30000},
        {"id":103,"pname":"Telvision","price":70000},
        {"id":104,"pname":"Air Conditionar","price":30000},
    ]);
    return(
        <div>
            
        {
            list.filter((p)=>{
             return p.price>10000;
        }).map((p)=>{
            return<div key={p.id}>
                <h1>Id:{p.id}</h1>
                <h1>Name:{p.name}</h1>
                <h1>Price:{p.price}</h1>
               </div>
        })
            
        }
        </div>
    )
}