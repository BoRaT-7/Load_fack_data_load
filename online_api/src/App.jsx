
import { useEffect, useState } from 'react'
import './App.css'
import Watch from './components/Watch'

function App() {
   
  const[watches,setWatches] = useState([]);

  useEffect( () =>{
    fetch('watches.json')
    .then(res => res.json())
    .then (data => setWatches(data));
  },[])
    



  //  const watches = [
  //    {id:1, name:'Apple watch', price:200},
  //    {id:2, name:'laptop', price:500},
  //    {id:3, name:'key bord', price:800},
  //    {id:4, name:'car', price:6000},
  //  ]
  return (
    <div>
     <h1>Vite + React</h1>
      {
        watches.map(watch => <Watch key={watch.id} watch= {watch}></Watch>)
      }
    </div>
      
     
      
      

  )
}

export default App
