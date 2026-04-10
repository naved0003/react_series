import React, { useContext, useState } from 'react'
import UserContext from '../context/UserContext'

const Login = () => {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    const {setUser} = useContext(UserContext);
    const handleSubmit = (e)=>{
        e.preventDefault()
        setUser(username, password)
    }
  return (
    <>
        <div className='flex flex-col text-center gap-4'>
            <h2 className='text-3xl font-semibold '>Login</h2>
            <input 
            type="text"
            value={username} 
            placeholder='username'
            onChange={(e) => setUsername(e.target.value)} 
            className='border p-2'/>

            <input 
            type="text" 
            value={password}
            placeholder='password' 
            onChange={(e)=> setPassword(e.target.value)}
            className='border p-2'/>

            <button onClick={handleSubmit} className='border px-3 py-1 cursor-pointer'>Submit</button> 

        </div>
    </>
  )
}

export default Login;