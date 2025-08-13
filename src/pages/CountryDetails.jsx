import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Loading from '../components/Loading'

const CountryDetails = () => {
  const {name} = useParams()
  const [countryData, setCountryData] = useState({})
  const [isLoading, setLoading] = useState(true)
  
  useEffect(() => {
    fetch(`https://restcountries.com/v3.1/name/${name}`)
      .then((res) => res.json())
      .then((data) => {
        // console.log(data)
        setCountryData(data[0]);
      }).finally(() => {
        setLoading(false);
      })
  }, [])

  if (isLoading){
    return<Loading/>
  }

  return (
    
    <div className='bg-blue-200 p-4 rounded-full shadow-2xl'>
      <center>
      <h2 className='text-2xl font-bold p-4'>{countryData?.name?.common}</h2>
      
      <img className='w-1/2' src={countryData?.flags?.svg} alt={countryData?.name?.common}  /> 
      <p className='text-xl mb-2 mt-4'>
        <b>Capital</b> {countryData?.capital?.[0]}
      </p>
      <p className='text-xl mb-2'>
        <b>Region</b> {countryData?.region}
      </p>
      <p className='text-xl mb-2'>
        <b>Population</b> {countryData?.population}
      </p>
      </center>
    </div>
    

  )

}

export default CountryDetails