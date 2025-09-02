import React from 'react'
import './App.css'

// icon
import { FaGoogle } from "react-icons/fa";
import { FaApple } from "react-icons/fa";
import { FaUserAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";


function App() {
  return (
    <>
      <div className='container'>
         <form>
          <h1>Log in with</h1>
          <div className='card-main'>
             <div className='card'> <FaGoogle /> Google</div>
             <div className='card'><FaApple/> Apple</div>
          </div>
          <h1>--------------or--------------</h1>
          <div className='input-box'>
            <div className='icon'><FaUserAlt /></div>
            <input type='text' placeholder='Username' />
          </div>
          <div className='input-box'>
            <div className='icon'><MdEmail /></div>
            <input type='email' placeholder='Email' />
          </div>
          <div className='input-box'>
            <div className='icon'><RiLockPasswordFill /></div>
            <input type='password' placeholder='Password' />
          </div>
          <div className='fbbtn'>
            <a >Forgot Password?</a>
          </div>
          <button>Log In</button>
          <p>Don't have an account? <a href='#'>SignUp</a></p>
         </form>
      </div>
    </>
  )
}

export default App
