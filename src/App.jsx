import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/navbar/navbar'
import Home from './pages/home/home'
import ServicePage from './pages/service/service'
import AboutPage from './pages/about/about'
import ProjectPage from './pages/projects/project'
import ContactPage from './pages/contact/contact'
import Footer from './components/footer/footer'
const App = () => {
  return (
    <div className="w-full h-dvh bg-white">
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
    <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<ServicePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/projects" element={<ProjectPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      <Footer />

    </Router>
  </div>
  )
}

export default App