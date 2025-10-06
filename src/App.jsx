import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import BookList from './BookList'

function App() {
  
  return (
    <>
    <div className="bg-yellow-600">
      <h1 className='text-2xl text-center font-bold'>Book Finder</h1>
 <BookList/>
    
    </div>
    </>
  )
}

export default App
