import Navbar from "./components/Navbar"
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Footer from "./components/Footer"
import HomePage from "./pages/HomePage"

function App() {
  
  return (
    <BrowserRouter>
      <Navbar/>
    

     <Routes>
        <Route path="/" element={<HomePage />} />


          {/* More routes will be added later */}
      </Routes>


     <Footer/>
  </BrowserRouter>
  )
}

export default App
