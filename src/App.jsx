import * as React from 'react';

import Header from './Components/Header';
import { Route, Routes } from 'react-router-dom';
import Home from './Pages/Home';
import Booking from './Pages/Booking';


function App() {
  

  return (
    <>
    <Header />

    <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/roombooking' element={<Booking />} />
    </Routes>
      
    </>
  )
}

export default App
