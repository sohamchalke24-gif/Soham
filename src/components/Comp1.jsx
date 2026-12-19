import React ,{createContext , useState} from 'react'
import comp3  from './comp3';
export const UserContext=createContext();

export default function Comp1() {
     let[user,setUser]=useState("Rahul");

  return (
    <div>
        <UserContext.Provider value={user}>
            <h1>Comp1:{user}</h1>
        </UserContext.Provider>
    </div>
    
  )
}
