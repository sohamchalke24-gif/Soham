import React from 'react'
import "../assets/Home.css";
export default function Home() {

  let s1 = {
    color:'red',
    backgroundColor:"Yellow",
  }

  let s2={
    textAlign:"center",
  }

  let speed=60;
  let risk;
  let bg={
    backgroundColor:"",
  }

  if(speed>100){
    risk="High";
    bg.backgroundColor='red';
  }

  return (
    <div className='Container'>
      <h1 style={{...s1,...s2,...{fontSize:'60px'}}}>This is Home Page</h1>
      <p className="c1">Welcome to Home page</p>
      <h2>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat doloribus repellendus aut eveniet aperiam dolore, temporibus veniam inventore fugiat quos officiis quis veritatis ratione error ipsa doloremque odit asperiores rerum!</h2>
    <h1>My bike speed is {speed} and you are in <span style={bg}>{risk}</span>Risk</h1>
    </div>
  )
}