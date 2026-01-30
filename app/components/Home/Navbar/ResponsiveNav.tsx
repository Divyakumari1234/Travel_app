'use client';

import React, { useState } from 'react'
import Nav from './Nav'
import MobileNav from './MobileNav'

const ResponsiveNav = () => {
  const [shownav,setShowNav]=useState(false);
  const handNavShow =()=>setShowNav(true);
  const handleCloseNav = ()=> setShowNav(false);
  return (
    <div>
      <Nav openNav={handNavShow}/>
      <MobileNav showNav={shownav} closeNav={handleCloseNav}/>
    </div>
  )
}

export default ResponsiveNav
