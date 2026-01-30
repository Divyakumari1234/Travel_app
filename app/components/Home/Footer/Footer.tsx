import Link from 'next/link'
import React from 'react'
import { FaDribbble, FaFacebook, FaTwitter } from 'react-icons/fa'

const Footer = () => {
  return (
    <div className='pt-16 pb-16'>
        <div className='w-[80%] mx-auto items-center grid-cols-1 sm:grid-cols-2 grid md:grid-cols-4 gap-10'>
            <div className='space-y-5'>
                <h1 className='text-lg font-bold'>Company</h1>
                <p className='text-gray-800 font-medium cursor-pointer text-sm hover:text-blue950'>About us</p>
                <p className='text-gray-800 font-medium cursor-pointer text-sm hover:text-blue950'>Careers</p>
                <p className='text-gray-800 font-medium cursor-pointer text-sm hover:text-blue950'>Blogs</p>
                <p className='text-gray-800 font-medium cursor-pointer text-sm hover:text-blue950'>Gift Cards</p>
                <p className='text-gray-800 font-medium cursor-pointer text-sm hover:text-blue950'>Magazine</p>
                
            </div>
            <div className='space-y-5'>
                <h1 className='text-lg font-bold'>Support</h1>
                <p className='text-gray-800 font-medium cursor-pointer text-sm hover:text-blue950'>Contact</p>
                <p className='text-gray-800 font-medium cursor-pointer text-sm hover:text-blue950'>Legal Notice</p>
                <p className='text-gray-800 font-medium cursor-pointer text-sm hover:text-blue950'>Privacy Policy</p>
                <p className='text-gray-800 font-medium cursor-pointer text-sm hover:text-blue950'>Terms & Conditions</p>
                <p className='text-gray-800 font-medium cursor-pointer text-sm hover:text-blue950'>Sitemap</p>
                
            </div>
            <div className='space-y-5'>
                <h1 className='text-lg font-bold'>Other Services</h1>
                <p className='text-gray-800 font-medium cursor-pointer text-sm hover:text-blue950'>Car hire</p>
                <p className='text-gray-800 font-medium cursor-pointer text-sm hover:text-blue950'>Activity Finder</p>
                <p className='text-gray-800 font-medium cursor-pointer text-sm hover:text-blue950'>Tour List</p>
                <p className='text-gray-800 font-medium cursor-pointer text-sm hover:text-blue950'>Flight Finder</p>
                <p className='text-gray-800 font-medium cursor-pointer text-sm hover:text-blue950'>Travel Agents</p>
                
            </div>
            <div>
                <h1 className='text-lg font-bold'>Contact us</h1>
                <div className='mt-6'>
                    <h1 className='text-sm text-gray-600'>Our Mobile Number</h1>
                    <h1 className='text-base font-bold text-blue-950 mt-1'>+012 345 6789</h1>
                </div>
                <div className='mt-6'>
                    <h1 className='text-sm text-gray-600'>Our Email</h1>
                    <h1 className='text-base font-bold text-blue-950 mt-1'>example@gmail.com</h1>
                </div>
            </div>

        </div>
        <div className='mt-8 w-[80%] mx-auto border-t pt-8 flex flex-col md:flex-row justify-between items-center text-gray-600 text-sm'>
            <p className='text-center md:text-left'>Copyright © 2024 Webdev. All rights reserved</p>
            <div className='flex items-center space-x-4 mt-4 md:mt-0'>
                <span>Social:</span>
                <Link href="#" className='text-gray-500 hover:text-gray-800'><FaFacebook/></Link>
                <Link href="#" className='text-gray-500 hover:text-gray-800'><FaTwitter/></Link>
                <Link href="#" className='text-gray-500 hover:text-gray-800'><FaDribbble/></Link>
            </div>
        </div>
      
    </div>
  )
}

export default Footer
