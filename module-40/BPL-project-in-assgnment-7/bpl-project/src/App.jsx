
import { Suspense, useState } from 'react'
import './App.css'
  import { ToastContainer } from 'react-toastify';
import AvailablePlayers from './componets/AvailablePlayers/AvailablePlayers'
import Navbar from './componets/Navbar/Navbar'
import SelectedPlayers from './componets/SelectedPlayers/SelectedPlayers'

const fetchPlayers=async()=>{
  const res=await fetch("/players.json")
  return res.json()
}
const playersPromise=fetchPlayers();
function App() {
const [toggle,setToggle]=useState(true);
const [availableBalance,setAvailableBalance]=useState(620000)
const [choosePlayers,setChoosePlayers]=useState([])
//console.log(choosePlayers);
const removePlayer=(p)=>{
 const filterData=choosePlayers.filter(ply=>ply.player_image!==p.player_image)
 console.log(filterData);
 setChoosePlayers(filterData);
 setAvailableBalance(availableBalance+p.price)
}  
return (
    <>
<Navbar availableBalance={availableBalance}></Navbar>
<div className=' max-w-300 mx-auto flex justify-between items-center'>
 <h1 className='font-bold text-2xl'>{toggle===true?"Available Players":`Selected Player (${choosePlayers.length}/6)` }</h1>
 <div className='font-bold '>
  <button onClick={()=>setToggle(true)} className={`py-3 px-4 border border-gray-400 rounded-l-2xl border-r-0 ${toggle===true?"bg-[#E7FE29]":""}`}>Available</button>
  <button onClick={()=>setToggle(false)} className={`py-3 px-4 border border-gray-400  rounded-r-2xl border-l-0 ${toggle===false?"bg-[#E7FE29]":""}`} >Selected <span>( {choosePlayers.length})</span></button>
 </div>
</div>
{
  toggle===true?<Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>
  <AvailablePlayers choosePlayers={choosePlayers} setChoosePlayers={setChoosePlayers} availableBalance={availableBalance} setAvailableBalance={setAvailableBalance} playersPromise={playersPromise} ></AvailablePlayers>
</Suspense>:<SelectedPlayers removePlayer={removePlayer} choosePlayers={choosePlayers} ></SelectedPlayers>
}

{/* SelectedPlayers={SelectedPlayers} */}

<ToastContainer/>
    </>
  )
}

export default App
  