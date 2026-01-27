import { Fragment, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Components/Header/Header'
import Flower from './Components/Flower/Flower'
function App() {
const arr=[{id: 1, name: 'bird of paradise', color: 'orange', colorMainLeaf:'green'},
   {id: 3,name:'Gypsum plasters', color:'white' ,colorMainLeaf:'green'},
   {id: 4,name:'chrysanthemums', color:'yellow' ,colorMainLeaf:'green'},
   {id: 5,name:'rose', color:'red' ,colorMainLeaf:'black'},
   {id: 6,name:'flower', color:'pink' ,colorMainLeaf:'white'}
]
  const l=arr.map((item) => {
    return (<Flower key={item.id} name={item.name} color={item.color} colorMainLeaf={item.colorMainLeaf}></Flower>)
  })
  return (
<Fragment>
  <Header></Header>
    {l}
</Fragment>
  )
}

export default App
