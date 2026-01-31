import React from 'react'
import './App.css'
import Nav from './components/Nav/Nav'
import Header from './components/Header/Header'
import Article from './components/Article/Article'
import Aside from './components/Aside/Aside'
import Section from './components/Section/Section'
import Save from './components/Save/Save'
import Slayder from './components/Slayder/Slayder'
import Now from './components/Now/Now'
import Footer from './components/Footer/Footer'

const App = () => {
  return (
    <>
    
         <Nav/>
         <Header/>
         <Article/>
         <Aside/>
         <Section/>
         <Save/>
         <Slayder/>
         <Now/>
         <Footer/>
    
    </>
  )
}

export default App