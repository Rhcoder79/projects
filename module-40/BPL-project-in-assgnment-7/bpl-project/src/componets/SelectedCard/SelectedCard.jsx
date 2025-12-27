import React from 'react';

const SelectedCard = ({play,removePlayer}) => {
    console.log(play);
  const  handleRemove=()=>{
     removePlayer(play)
    }
    return (
       <div className='border-2 mt-5 border-gray-300 p-3 flex justify-between items-center rounded-xl'>
           <div className='flex items-center'>
            <img src={play.player_image} className='h-12 w-12 rounded-xl' alt="" />
          <div className='ml-2'>
            <h1>{play.player_name}</h1>
            <p className='text-xs'>{play.playing_role}</p>
          </div>
           </div>
           <div onClick={handleRemove}> 
          <img src="https://i.ibb.co.com/1JrBZC8P/Vector.png" alt="" />
           </div>
        </div>
    );
};

export default SelectedCard;