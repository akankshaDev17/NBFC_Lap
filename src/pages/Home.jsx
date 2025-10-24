import React from 'react'
import Header from './Header'
import Footer from './Footer'
import Hero from '../components/Hero'
import Lap from '../components/Lap'
import Choose from '../components/Choose'
import ChooseUs from '../components/ChooseUs'
import AboutUs from '../components/AboutUs'
import Apply from '../components/Apply'
import FAQ from '../components/FAQ'
import LoanSchemes from '../components/LoanSchemes'

const Home = () => {
  return (
    <>
    <Header/>
    <Hero/>
    <Lap/>
    <Choose/>
    <LoanSchemes/>
    <ChooseUs/>
    <AboutUs/>
    <Apply/>
    <FAQ/>
    <Footer/>
    </>
    
      
    
  )
}

export default Home
