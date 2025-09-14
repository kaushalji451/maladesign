import React from 'react'
import { Routes, Route } from 'react-router-dom';
import Home from "./pages/Home"
import LineMala1 from "./pages/LineMala1"
import LineMala2 from "./pages/LineMala2"
import LineMala3 from "./pages/LineMala3"
import Guleband from "./pages/Guleband"
import Chatai from "./pages/Chatai"


const App = () => {
  return (
    <div>
      
     <Routes>
       <Route path="/" element={<Home />} />
       <Route path="/linemala1" element={<LineMala1 />} />
       <Route path="/linemala2" element={<LineMala2 />} />
       <Route path="/linemala3" element={<LineMala3 />} />
       <Route path="/guleband" element={<Guleband />} />
       <Route path="/chatai" element={<Chatai />} />
     </Routes>
    </div>
  )
}

export default App
