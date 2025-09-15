// import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import SideMenu from './components/SideMenu'
import MainContent from './components/MainContent'


function App() {
  return (
    <div className="app">
      <Header />
      <div className="main-layout">
        <SideMenu />
        <MainContent />
      </div>
      <Footer />
    </div>
  );
}

export default App
