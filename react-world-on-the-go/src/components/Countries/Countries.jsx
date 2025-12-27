import React, { use, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css';
const Countries = ({countriesPromise}) => {
  const [visitedCountries,setVisitedCountries]=useState([]);
  const [visitedFlags,setVisitedFlags]=useState([]);
  const handleVisitedCountries=(country)=>{
//console.log('handle ddd',country)
    const updateVisitedCountries=[...visitedCountries,country]
    setVisitedCountries(updateVisitedCountries);
  }
  const handleVisitedFlag=(flag)=>{
  //  console.log('vise flag',flag)
 const  updateVisitedFlags=[...visitedFlags,flag];
 setVisitedFlags(updateVisitedFlags);
  }
    const countriesData=use(countriesPromise);
    const countries=countriesData.countries;
   
    return (
        <div >
            <h1>i want you and WE CAN do to visit countries: {countries.length} </h1>
            <h3>Total country visited: {visitedCountries.length} </h3>
            <h3>Total Flags Visited: {visitedFlags.length} </h3>
            <ol>
            {
             visitedCountries.map(country=><li key={country.cca3.cca3}>{country.name.common}</li>)   
            }    
            </ol>
            <div className='visited-flags-container'>
                {
                    visitedFlags.map((flag,index)=> <img key={index} src={flag}></img>)
                }
            </div>
       <div className='countries'>
         {
 countries.map(country=><Country 
    handleVisitedCountries={handleVisitedCountries}
    handleVisitedFlag={handleVisitedFlag}
    key={country.cca3.cca3} country={country}></Country>)     
        }
       </div>
        </div>
    );
};

export default Countries;
