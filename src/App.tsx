import { useState } from 'react'
import './App.css'

import NavBar from './components/common/NavBar'

function App() {
  const [count, setCount] = useState(10)

 return (
  <div className="pb-16 md:pl-56 md:pb-0 bg-soil-50 min-h-screen">
    <NavBar />
    <div className="md:hidden fixed top-0 left-0 w-41 text-leaf-700 flex shrink-0 items-center justify-center">
          <h1 className="text-2xl font-bold text-leaf-700!">
            HFADO
          </h1>
        </div>
    <div className="mt-20 md:mt-5 container mx-auto px-4 py-8">
      <p className="text-4xl font-bold text-soil-900 mb-4">Welcome to HFADO</p>
      <p className="text-soil-700">Your hub for aquaculture and agriculture solutions.</p>
    </div>
    </div>
  );
}

export default App
