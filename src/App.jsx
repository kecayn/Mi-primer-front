import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Sidebar from './components/Sidebar'



function App() {
 return (
  <div className='min-h-screen flex flex-col'>
   <Header titulo="Mi primera app" />


   <main className='flex grow container mx-auto'>
    <div className='bg-white p-8 shadow-lg'>
     <p className='text-gray-600'>mostrar espacio</p>
    </div>


    <Sidebar />
   </main>


   <Footer />
  </div>
 )

}

export default App