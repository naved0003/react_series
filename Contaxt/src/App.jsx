import { useState } from 'react'
import UserContextProvider from './context/UserContextProvider'

import './App.css'
import Login from './componants/Login'
import Profile from './componants/Profile'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <UserContextProvider>
        <div className='flex flex-col justify-center items-center h-screen'>
        <h2 className='text-3xl text-center font-bold'>In this session we will discuss context api how to use and how it work </h2>
          <Login/>
          <Profile/>
        </div>
      </UserContextProvider>
    </>
  )
}

export default App
