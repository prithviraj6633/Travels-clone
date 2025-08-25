import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Tours from './components/Tours'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
      <h1 className="text-center mt-3"
      style={{
          fontSize: '2.8rem',
          fontWeight: '700',
          background: 'linear-gradient(90deg, #0d6efd, #6610f2)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '0.5rem',
          padding:"8px",
        }}
      >
        Travel Destinations</h1>
        <p className="text-center"
          style={{
            color: '#555',
            fontSize: '1.2rem',
            marginBottom: '2rem',
            borderRadius: "15px",
           boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
          }}>Explore the best places to visit and make unforgettable memories.</p>
      <Tours/>
    </div>
    </>
  )
}

export default App
