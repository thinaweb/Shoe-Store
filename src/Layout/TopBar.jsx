import React from 'react'
import { FaBars } from "react-icons/fa";
import { CiHeart } from 'react-icons/ci';
import { CgProfile } from 'react-icons/cg';
import { FiShoppingBag } from "react-icons/fi";
import { Link } from 'react-router';
import { useState, useEffect } from 'react';
import { NavLink } from 'react-router';
import { IoIosAddCircleOutline } from 'react-icons/io';
import { FaHome } from 'react-icons/fa';
import { FaCartArrowDown } from 'react-icons/fa';
import { FcAbout } from 'react-icons/fc';
import { FaCarSide } from "react-icons/fa";


function TopBar() {
    const [isMenu, setMenu] = useState(false);

    const handleShowMenu = () => {
        setMenu(true)
    }

    const handleCloseMenu = () => {
        setMenu(false)
    }
    return (
        <>
            {/* <div className="text-center bg-black text-white px-2 py-3 text-1xl">
                            🚚 Free shipping on order over
                            <span className='text-red-500'>50$ 🌟</span>
                        </div> */}
            <div className="bg-black text-white overflow-hidden py-2 ">
                <div className="animate-marquee whitespace-nowrap flex">
                    🚚 Free Shipping on Orders Over{" "}
                    <span className="text-red-500">$50</span>

                    <span className="mx-10">
                        🎁 Get 10% OFF Your First Order
                    </span>

                    <span className="mx-10">
                        ⭐ Trusted by 20,000+ Sneaker Lovers
                    </span>
                </div>
            </div>
            <section className='sticky top-0 z-90 bg-white'>
                <div className='w-full max-w-7xl mx-auto flex justify-between items-center p-4 '>
                    <div className='flex items-center gap-3'>
                        <div className='md:hidden cursor-pointer hover:text-amber-400'>
                            <FaBars onClick={handleShowMenu} />
                        </div>
                        <Link className='font-bold text-xl' to="/">NovaKicks</Link>
                    </div>
                    <div className='hidden md:block'>
                        <header className='flex gap-7'>
                            <NavLink to="/" className={({ isActive }) => isActive ? "text-red-500 hover : underline" : "text-black"}>Home</NavLink>
                            <NavLink to="/product" className={({ isActive }) => isActive ? "text-red-500 hover : underline" : "text-black"}>Product</NavLink>
                            <NavLink to="/about" className={({ isActive }) => isActive ? "text-red-500 hover : underline" : "text-black"}>About US</NavLink>
                            <NavLink to="/contact" className={({ isActive }) => isActive ? "text-red-500 hover : underline" : "text-black"}>Contact</NavLink>
                        </header>
                    </div>
                    <div className="flex gap-5">
                        <CiHeart />
                        <CgProfile />
                        <FiShoppingBag />
                    </div>
                </div>

                <div className={`${isMenu ? 'left-0' : '-left-62.5'} bg-slate-800 w-62.5 h-screen absolute z-10 top-0  p-4 transition-all duration-400`}>
                    <nav className='flex flex-col gap-4'>
                        <div className='w-full flex justify-end'>
                            {/* svg */}
                            <IoIosAddCircleOutline onClick={handleCloseMenu} className='h-10 w-10 text-white cursor-pointer' />
                        </div>
                        <Link className='flex gap-2 items-center w-full hover:bg-gray-300/20 rounded-xl p-2 text-white'>
                            <FaHome to="/home" className='w-9 h-4.5' />Home
                        </Link>
                        <Link to="/product" className='flex gap-2 items-center w-full hover:bg-gray-300/20 rounded-xl p-2 text-white'>
                            <FaCartArrowDown className='w-9 h-4.5' />Product
                        </Link>
                        <Link to="/about" className='flex gap-2 items-center w-full hover:bg-gray-300/20 rounded-xl p-2  text-white'>
                            <FcAbout className='w-9 h-4.5' />About
                        </Link>
                        <Link to="/contact" className='flex gap-2 items-center w-full hover:bg-gray-300/20 rounded-xl p-2  text-white'>
                            <FaHome className='w-9 h-4.5' />Contact
                        </Link>
                    </nav>
                </div>
            </section>
        </>
    )
}

export default TopBar