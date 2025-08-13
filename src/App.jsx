import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import CountryList from './pages/CountryList'
import CountryDetails from './pages/CountryDetails'
import Loading from './components/Loading'


function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<CountryList />} />
          <Route path="/country/:name" element={<CountryDetails />} />

        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
