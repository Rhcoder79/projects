import React from 'react';
import SelectedCard from '../SelectedCard/SelectedCard';

const SelectedPlayers = ({choosePlayers,removePlayer}) => {
    //console.log(choosePlayers);
    return (
        <div className='max-w-300 mx-auto'>
        {
           choosePlayers.map(play=><SelectedCard removePlayer={removePlayer}  play={play}></SelectedCard>) 
        }
        </div>
    );
};

export default SelectedPlayers;
