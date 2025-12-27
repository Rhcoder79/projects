import React from 'react';
import './Bottle.css'
const Bottle = ({bottle,handleToAddCart}) => {
 //console.log(bottle);

 const {img,name,price,stock}=bottle;
    return (
        <div className='card'>
            <img src={img} alt="not found" />
         <h3>{name}</h3>
         <p>${price}</p>
         <p>{stock} remaining</p>
         <button onClick={handleToAddCart}>Add To Card</button>
        </div>
    );
};

export default Bottle;