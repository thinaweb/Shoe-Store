import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import RootLayout from './Layout/RootLayout'
import Home from './Page/Home'
import About from './Page/About'
import Product from './Page/Product'
import Contact from './Page/Contact'

function App() {
  return (
    <>
    <BrowserRouter>
      <Routes>
          <Route path='/' element={<RootLayout/>}></Route>
          <Route path='/' element={<Home/>}></Route>
          <Route path='/about' element={<About/>}></Route>
          <Route path='/product' element={<Product/>}></Route>
          <Route path='/contact' element={<Contact/>}></Route>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App