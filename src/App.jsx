import React from 'react'
import {BrowserRouter, Routes, Route} from "react-router-dom";
import Dtipage01 from "./pages/Dtipage01.jsx"
import Dtipage02 from "./pages/Dtipage02.jsx"
import Notfoundpage from "./pages/Notfoundpage.jsx"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dtipage01 /> }/>
        <Route path="/dti-page-02" element={<Dtipage02 /> }/>
        <Route path="*" element={<Notfoundpage /> }/>
      </Routes>
    </BrowserRouter>
  )
}
