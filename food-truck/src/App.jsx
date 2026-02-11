import Footer from "./components/footer/Footer"
import Header from "./components/Header/Header"
import {Routes, Route, BrowserRouter } from "react-router-dom"
import Home from "./pages/home/Home"
import Contact from "./pages/contact/Contact"


function App() {
  

  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App
