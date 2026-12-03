import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import SavedProfile from './pages/SavedProfile'

function App() {
 return (
    <BrowserRouter>
      <Header />
        <Routes>
          <Route path="/" element={<Home />} />
           <Route path="/saved" element={<SavedProfile />} />
            </Routes>
     </BrowserRouter>
  )
}
export default App
