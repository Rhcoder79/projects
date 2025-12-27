
import { useState } from 'react'
import './App.css'

function App() {
 // const [count,setCount]=useState(0);

// const handleCount=()=>{
//    const updateCount=count+1;
//    setCount(updateCount);
// }
// const handleDec=()=>{
//   const updateCount=count-1;
//   setCount(updateCount);
// }
// const clear=()=>{
//   setCount(0);
// }

//prac 2
 const [click,setClick]=useState(false);
  const toggle=()=>{
    setClick(!click);
  }
return (
    <>
            {/* first prac */}
            <h1>my testing project   </h1>
     {/*   <h4>Total click: {count} </h4>     
     <div className='div-con'>

      <button onClick={handleCount}> increase  </button>
      <button onClick={handleDec} >decrease</button>
      <button onClick={clear}>clear all </button>
     </div> */}
   
   {/* second prac */}
    
    <div style={{textAlign:'center',marginTop:'50px'}}>
       <h1>Show/Hide Text App</h1>
       <button onClick={toggle}>{click?'Hide':'Show'} </button>
       {click && <h2> hello, react learner! how are you </h2>}
    </div>

    </>
  )
}

export default App
 