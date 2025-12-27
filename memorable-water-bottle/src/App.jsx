import { Suspense } from 'react';
import './App.css';
import Bottles from './components/Bottles/Bottles';

const bottlePromise=fetch('../public/bottles.json').then(res=>res.json());
// const bottlePromise2=fetch('https://raw.githubusercontent.com/Rhcoder79/bottles-data/refs/heads/main/bottles.json')
// .then(res=>res.json());
function App() {
  // const bottles-[
  //   {id:1,name:'pink nike bottle',price:220,color:'pink' },
  //   {id:2,name:'yellow nike bottle',price:250,color:'yellow' },
  //   {id:3,name:'red nike bottle',price:260,color:'red' },
  //   {id:4,name:'green nike bottle',price:280,color:'green' },
  // ]
//    const bottles = [
//   { id: 1, name: "Aqua Pure", price: 250, color: "Blue", material: "Plastic" },
//   { id: 2, name: "Steel Tough", price: 850, color: "Silver", material: "Steel" },
//   { id: 3, name: "Glass Clear", price: 500, color: "Transparent", material: "Glass" },
//   { id: 4, name: "Eco Green", price: 300, color: "Green", material: "Bamboo" },
//   { id: 5, name: "Sport Pro", price: 1200, color: "Black", material: "Titanium" }
// ];
  return (
    <>
      <h1>Buy Awesome water bottle</h1>
    <Suspense fallback={<h3>Bottles are loading.......</h3>}>
      <Bottles  bottlePromise={bottlePromise}></Bottles>
    </Suspense>
    </>
  )
}

export default App
  