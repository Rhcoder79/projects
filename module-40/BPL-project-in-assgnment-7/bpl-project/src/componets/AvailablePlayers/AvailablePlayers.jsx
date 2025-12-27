import React, { use } from 'react';

 import PlayerCard from '../PlayerCard/PlayerCard'
const AvailablePlayers = ({playersPromise,setAvailableBalance,availableBalance,choosePlayers,setChoosePlayers}) => {
    const playerData=use(playersPromise);
  //  console.log(playerData)
    return (
        <div className='max-w-300 mx-auto grid md:grid-cols-3  sm:grid-cols-2 grid-cols-1  gap-4'>
            {
                playerData.map(player=><PlayerCard key={player.player_image}
choosePlayers={choosePlayers} setChoosePlayers={setChoosePlayers}
 availableBalance={availableBalance} setAvailableBalance={setAvailableBalance} player={player}></PlayerCard>   )
            }
       
        </div>
    );
};

export default AvailablePlayers;
