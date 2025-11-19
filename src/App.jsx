import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './screens/Home'
import Bmi from './screens/Bmi'
import Bmr from './screens/Bmr'
import Car from './screens/Car'    


export default function App() {
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/bmi' element={<Bmi/>}/>
        <Route path='/bmr' element={<Bmr/>}/>
        <Route path='/car' element={<Car/>}/>
      </Routes>
    </BrowserRouter>
    </>
  )
}
