import { useState } from 'react';
import './Country.css';
const Country = ({country,handleVisitedCountries,handleVisitedFlag}) => {
 //  console.log(country);
 
 const [visited,setVisited]=useState(false);
 const handleVisited=()=>{
    //console.log('visited')
  //setVisited(true);
  //first system basic system
//   if(visited){
//     setVisited(false);
//   }else{
//     setVisited(true)
//   }
//second system ternary
//setVisited(visited?false:true);
//third system logical not system
setVisited(!visited); 
  handleVisitedCountries(country);
}
    return (
        
    //  <div className={`country ${visited?'country-visited':''}`}>
  <div className={`country ${visited && 'country-visited'}`}> 
        
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <h3>Name: {country.name.common} </h3>
            <p>Population work: {country.population.population} </p>
           <p>area: {country.area.area} miles </p>
           <p>capital: {country.capital.capital} </p>
           <p>currencies: {country.currencies.currencies.NOK?.name} </p>
           <p> {country.area.area>30000?'big country':'small country'} </p>
           
           <button onClick={handleVisited}>{visited?'visited':'not visited'} </button>
             <button onClick={()=>{handleVisitedFlag(country.flags.flags.png)}}>Add visited flag </button>
        </div>
    );
};

export default Country;


