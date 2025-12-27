import React, { useState } from 'react';
import userImg from "../../assets/user-1.png"
import flagImg from "../../assets/Group.png"
import { toast } from 'react-toastify';
const PlayerCard = ({player,setAvailableBalance,availableBalance,choosePlayers,setChoosePlayers }) => {
    const [isSelected,setIsSelected]=useState(false);
    const handleChoose=()=>{
       if(availableBalance<player.price){
       toast('not enough coins')
        return
       } 
       if(choosePlayers.length===6){
        toast("6 players already selected!")
        return
       }
        setIsSelected(true)
        setAvailableBalance(availableBalance-player.price)
        setChoosePlayers([...choosePlayers,player])
        toast(`player ${player.player_name} purchase`)
    }
    return (
     <div  className="card bg-base-100  shadow-sm p-4">
  <figure >
    <img
      src={player.player_image}
      className='w-full h-48 '
      alt="players image not found" />
  </figure>
  <div className="mt-4">
             <div className='flex '>   <img className='w-5 h-5' src={userImg} alt="" /> <h2 className="card-title ml-2">{player.player_name} </h2></div>
       
            <div className='flex justify-between mt-4 border-b border-gray-400 pb-2 '>
               <div className='flex items-center'>
                 <img className='w-5 h-5' src={flagImg} alt="" />
               <span className='ml-2'>{player.player_country} </span>
               </div>
           
            <button className='btn'>{player.playing_role}</button>
             </div>
             <div className='flex justify-between font-bold'>
                <span>Rating</span>
                <span>{player.rating}</span>
             </div>
               <div className='flex justify-between mt-4'>
                <span className='font-bold'>{player.batting_style}</span>
                <span >{player.bowling_style}</span>
             </div>
    <div className="card-actions mt-4 flex justify-between items-center">
        <p className='font-bold '>Price: ${player.price} </p>
      <button disabled={isSelected} onClick={handleChoose} className='btn'> {isSelected?"Selected":"Choose player"} </button>
    </div>
  </div>
</div> 
    );
};

export default PlayerCard;
              