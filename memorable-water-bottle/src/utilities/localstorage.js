/**
 * 1. to get from local storage you will get it as a string
 * convert this to javascript object/array
 */
const getCartFromLs=()=>{
    const storeCartString=localStorage.getItem('cart');
    if(storeCartString){
        const storedCart=JSON.parse(storeCartString);
        return storedCart;
    }
    return [];
}
const saveCartToLs=cart=>{
    const cartStringified=JSON.stringify(cart);
    localStorage.setItem('cart',cartStringified);
}
const addItemToCartLs=id=>{
    const cart=getCartFromLs();
   // cart.push(id);
   const newCart=[...cart,id];
   
   //save new cart to the local storage
saveCartToLs(newCart);

}
const removeFromLs=id=>{
    const storedCart=getCartFromLs();
    const remainingCart=storedCart.filter(storedId=>storedId!==id);
    saveCartToLs(remainingCart);
}
export {getCartFromLs,addItemToCartLs,removeFromLs}