import Navbar from "./components/Navbar"
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Footer from "./components/Footer"
import HomePage from "./pages/HomePage"

import RegisterPage from "./pages/RegisterPage";

import LoginPage from "./pages/LoginPage";

function App() {
  
  return (
    <BrowserRouter>
      <Navbar/>
    

     <Routes>
        <Route path="/" element={<HomePage />} />

         <Route path="/register" element={<RegisterPage />} />

      <Route path="/login" element={<LoginPage />} />


          {/* More routes will be added later */}
      </Routes>


     <Footer/>
  </BrowserRouter>
  )
}

export default App
