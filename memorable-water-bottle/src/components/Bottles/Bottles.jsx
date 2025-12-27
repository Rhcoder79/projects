import React, { use, useEffect, useState } from 'react';
import Bottle from '../Bottle/Bottle';
import './Bottles.css'
import { addItemToCartLs, getCartFromLs, removeFromLs } from '../../utilities/localstorage';
import Cart from '../Cart/Cart';

const Bottles = ({bottlePromise}) => {
    const [cart,setCart]=useState([]);

    const bottles=use(bottlePromise);
    useEffect(()=>{
         const storedCardId=getCartFromLs();
         //console.log(storedCardId,bottles);
     const storedCart=[];
    for(const id of storedCardId){
    //    console.log(id);
        const cartBottle=bottles.find(bottle=>bottle.id===id);
        if(cartBottle){ 
             storedCart.push(cartBottle);
        }
    }
    
    setCart(storedCart);
    },[bottles]);
    const handleToAddCart=(bottle)=>{
       //console.log('cart will be added',bottle);
       const updateCart=[...cart,bottle];
       setCart(updateCart);
      addItemToCartLs(bottle.id);
    }
    const handleRemoveFromCart=id=>{
        console.log('remove fron the cart',id)
        const remainingCart=cart.filter(bottle=>bottle.id !==id);
        setCart(remainingCart);
        removeFromLs(id);
    }
    //console.log(bottles);
    return (
        <div>
            <h3>Bottles: {bottles.length} </h3>
            <p>Added to cart: {cart.length} </p>
            <Cart handleRemoveFromCart={handleRemoveFromCart} cart={cart}></Cart>
          <div className='bottle-container bottle'>
              {
      bottles.map(bottle=><Bottle handleToAddCart={()=>handleToAddCart(bottle)} key={bottle.id} bottle={bottle}></Bottle>)
            }
          </div>
        </div>
    );
};

export default Bottles;
