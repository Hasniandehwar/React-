import React from 'react'
import './login.css'
import { useState } from 'react'
const Login = () => {
    const status=false
    const [loginStatus , setloginstatus]=useState(status)
  return (
    <div>
        <div className='div'>
            <button className='Login' onClick={()=>{
                setloginstatus(true)
            }}>Login</button>
            <button className='LogOut' onClick={()=>{
                setloginstatus(false)
            }}>LogOut</button>
        </div>
        {
            console.log(loginStatus)
        }
    </div>
    
  )
}

export default Login
