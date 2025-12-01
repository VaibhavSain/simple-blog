import { useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";  

import Home from "./pages/Home.jsx";
import Create from "./pages/Create.jsx";
import Post from "./pages/Post.jsx";
function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/create' element={<Create />} />
        <Route path='/post/:id' element={<Post />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App;