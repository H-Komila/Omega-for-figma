import React from 'react'
import './App.css'
import Nav from './components/Nav/Nav'
import Header from './components/Header/Header'
import Article from './components/Article/Article'
import Aside from './components/Aside/Aside'
import Section from './components/Section/Section'
import Save from './components/Save/Save'
import Slayder from './components/Slayder/Slayder'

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
    
    </>
  )
}

export default App