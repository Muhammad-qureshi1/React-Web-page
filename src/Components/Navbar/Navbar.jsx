import React from 'react'
import './style.css';
import logo  from './logo.png';
import Button from '../Buttons';

export default function Navbar() {
  return (
    <div className='container'>
      <div className='img'>
      <img src={logo}  className='logo' alt="logo" />
      </div>
      <ul className='items-center'>
        <li><a href="/home">Home</a></li>
        <li><a href="/about">About Us</a></li>
        <li><a href="/product">Products</a></li>
        <li><a href="/contact">Contact Us</a></li>
      </ul>
      {/* Buttons */}
      <div className='buttons'>
        <Button name="Signup"/>
        <Button name="Login"/>
      </div>
    </div>
  )
}
