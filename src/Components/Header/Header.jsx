import React from 'react'
import { NavLink } from 'react-router'

const Header = () => {
  return (
    <div className='space-x-2 text-3xl text-pink-500 font-bold'>
        <NavLink to = "/">Home</NavLink>
        <NavLink to = "/login">Login</NavLink>
    </div>
  )
}

export default Header