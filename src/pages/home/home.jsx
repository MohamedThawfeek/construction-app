import React from 'react'
import Hero from '../../components/hero/hero'
import Experience from '../../components/experience/experience'
import Service from '../../components/service/service'
import About from '../../components/about/about'
import Projects from '../../components/projects/projects'
import Contact from '../../components/contact/contact'
import Footer from '../../components/footer/footer'
const Home = () => {
  return (
    <div className='w-full min-h-dvh'>
        <Hero />
        <Experience />
        <Service />
        <About />
        <Projects />
        <Contact />
    </div>
  )
}

export default Home