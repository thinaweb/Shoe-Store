import React from 'react'
import { useState, useEffect } from 'react';
import { NavLink, Outlet } from 'react-router'
import { FaTruck, FaHeadset, FaMoneyBillWave, FaStore, } from "react-icons/fa";
import { FaHeart, FaStar, FaArrowRight } from "react-icons/fa";
import {FaFacebookF,FaInstagram,FaLinkedinIn,FaXTwitter,FaShoePrints,} from "react-icons/fa6";
import TopBar from './TopBar';


function RootLayout() {
    


    const data = [
        {
            icon: <FaTruck size={28} />,
            title: "Fast Free Shipping",
        },
        {
            icon: <FaHeadset size={28} />,
            title: "24/7 Supports",
        },
        {
            icon: <FaMoneyBillWave size={28} />,
            title: "Easy Money Back",
        },
        {
            icon: <FaStore size={28} />,
            title: "Store Search",
        },
    ];



    const products = [
        {
            id: 1,
            name: "Nike 03 Air Force",
            color: "01 COLOR",
            price: "$134.00",
            rating: "4.5",
            reviews: "(123)",
            image:
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQem-52pC7DOAS_FIzms1yNA-Wb8W6S8nzHxFONJ8TXgA&s=10",
        },
        {
            id: 2,
            name: "Nike 03 Air Force",
            color: "01 COLOR",
            price: "$134.00",
            rating: "4.5",
            reviews: "(123)",
            image:
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQ2yYDR6Bw22Qi0S3WDjc8N4XJQsZ9zjJ4A-FHTYWx97pDHJYnEqs1Ds0&s=10",
        },
        {
            id: 3,
            name: "Nike 03 Air Force",
            color: "01 COLOR",
            price: "$134.00",
            rating: "4.5",
            reviews: "(123)",
            image:
                "https://hips.hearstapps.com/vader-prod.s3.amazonaws.com/product-images/14a1944e-c3e1-49e1-9023-b6dc9b71808b/83615895-13da-45ef-8f47-5bc67d27ea02.jpeg?crop=1xw:1.0xh;center,top&resize=980:*",
        },
    ];

    return (
        <>
                <TopBar/>
            
            {/*======== Banner ====== */}
            <section className="w-full bg-[rgb(209,7,31)]">
                <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center min-h-[512px]">

                    {/* Left Content */}
                    <div className="w-full md:w-1/2 px-6 md:px-12 py-10 text-white">
                        <p className="uppercase tracking-widest text-sm">
                            New Sports Collection
                        </p>

                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-5 leading-tight">
                            Nike Free Run Men's
                            <br />
                            Running Shoes
                        </h1>

                        <p className="mt-5 text-sm sm:text-base md:text-lg max-w-md">
                            The shoe also features a padded collar and tongue for added comfort
                            and support.
                        </p>

                        <button className="cursor-pointer mt-8 bg-white text-black px-6 py-3 font-semibold hover:bg-black hover:text-white duration-300">
                            SHOP NOW
                        </button>
                    </div>

                    {/* Right Image */}
                    <div className="w-full md:w-1/2 flex justify-center items-center p-6">
                        <img
                            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1400"
                            alt="Nike Shoe"
                            className="w-full max-w-[550px] h-auto object-contain"
                        />
                    </div>

                </div>
            </section>
            <section className="py-14">
                <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 text-center">
                    {data.map((item, index) => (
                        <div key={index}>
                            <div className="flex justify-center text-gray-600">
                                {item.icon}
                            </div>

                            <h3 className="font-bold mt-4">
                                {item.title}
                            </h3>

                            <p className="text-gray-500 text-sm mt-2">
                                Lorem ipsum is simply dummy text of the printing.
                            </p>
                        </div>
                    ))}

                </div>
            </section>

            <section className="pb-20">
                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">

                    {/* Left Banner */}
                    <div
                        className="h-[280px] bg-cover bg-center flex items-center"
                        style={{
                            backgroundImage:
                                "url('https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700')",
                        }}
                    >
                        <div className="ml-10 text-white">
                            <p className="uppercase text-sm">
                                Flat 25% Discount
                            </p>

                            <h2 className="text-4xl font-bold mt-3">
                                Shoetopia Smart
                                <br />
                                Casual Shoes
                            </h2>

                            <button className="mt-6 bg-black text-white px-6 py-3 hover:bg-red-600 duration-300 cursor-pointer">
                                SHOP NOW
                            </button>
                        </div>
                    </div>

                    {/* Right Banner */}

                    <div
                        className="h-[280px] bg-cover bg-center flex items-center"
                        style={{
                            backgroundImage:
                                "url('https://img.magnific.com/premium-photo/fashion-stylish-sneakers-with-flying-laces-running-sports-shoes-orange-background-close-up_179369-778.jpg?semt=ais_hybrid&w=740&q=80')",
                        }}
                    >
                        <div className="ml-10 text-white">
                            <p className="uppercase text-sm">
                                Flat 20% Discount
                            </p>

                            <h2 className="text-4xl font-bold mt-3">
                                Leather Men's
                                <br />
                                Sports Shoes
                            </h2>

                            <button className="mt-6 bg-black text-white px-6 py-3 hover:bg-red-600 duration-300 cursor-pointer">
                                SHOP NOW
                            </button>
                        </div>
                    </div>

                </div>
            </section>

            {/*====== popular product ====== */}

            <section className="max-w-7xl mx-auto px-6 py-12">
                {/* Header */}
                <div className="flex justify-between items-center mb-10">
                    <h2 className="text-4xl font-bold">
                        Our Popular Products
                    </h2>

                    <button className="flex items-center gap-2 border px-5 py-2 rounded-full hover:bg-black hover:text-white duration-300 cursor-pointer">
                        Explore More
                        <FaArrowRight />
                    </button>
                </div>

                {/* Product Grid */}
                <div className="grid md:grid-cols-3 gap-6 ">
                    {products.map((item) => (
                        <div
                            key={item.id}
                            className=" rounded-3xl p-5 hover:shadow-lg duration-300 border-1 border-[#243c5a] ">
                            {/* Top */}
                            <div className="flex justify-between ">
                                <div>
                                    <h3 className="font-bold text-2xl ">
                                        {item.name}
                                    </h3>
                                    <p className="text-gray-500 text-sm">
                                        {item.color}
                                    </p>
                                </div>

                                <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow">
                                    <FaHeart className="text-gray-500" />
                                </button>
                            </div>

                            {/* Image */}
                            <div className="flex justify-center my-8 ">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="rounded-2xl p-10 object-contain"
                                />
                            </div>

                            {/* Bottom */}
                            <div className="flex justify-between items-center">
                                <div>
                                    <h4 className="font-bold text-2xl">
                                        {item.price}
                                    </h4>

                                    <div className="flex items-center gap-1 text-sm text-gray-500">
                                        <FaStar className="text-yellow-400" />
                                        <span>{item.rating}</span>
                                        <span>{item.reviews}</span>
                                    </div>
                                </div>

                                <button className="bg-white border px-5 py-2 rounded-full hover:bg-black hover:text-white duration-300 cursor-pointer">
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="max-w-7xl mx-auto py-16 px-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-10">
                    <h2 className="text-5xl font-bold text-black">
                        Best Shoes Collection
                    </h2>

                    <button className="flex items-center gap-3 cursor-pointer border border-gray-300 rounded-full px-7 py-3 hover:bg-black hover:text-white duration-300">
                        Explore More
                        <FaArrowRight />
                    </button>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-3 gap-6 h-[650px]">
                    {/* Left */}
                    <div className="bg-gray-100 rounded-3xl overflow-hidden">
                        <img
                            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcUCcGIo3Dx_a7gUeN8booANQkN-se5h0-L3DRyxfJ4iCQfff7PdRf3og&s=10"
                            alt=""
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Center */}
                    <div className="grid grid-rows-2 gap-6">
                        {/* Top Banner */}
                        <div className="relative rounded-3xl overflow-hidden">
                            <img
                                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900"
                                alt=""
                                className="w-full h-full object-cover"
                            />

                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                <h2 className="text-white text-5xl font-bold text-center leading-tight">
                                    SIGN UP &
                                    <br />
                                    GET 25% OFF
                                </h2>
                            </div>
                        </div>

                        {/* Bottom */}
                        <div className="bg-gray-100 rounded-3xl overflow-hidden flex items-center justify-center">
                            <img
                                src="https://i.pinimg.com/736x/57/e1/e6/57e1e681dbe970538c627164b301a540.jpg"
                                alt=""
                                className="w-full h-full "
                            />
                        </div>
                    </div>

                    {/* Right */}
                    <div className="bg-gray-100 rounded-3xl overflow-hidden">
                        <img
                            src="https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=900"
                            alt=""
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </section>

            <footer className="bg-[#1c211d] text-white mt-20">
                {/* Top */}
                <div className="max-w-7xl mx-auto px-8 py-16">
                    <div className="grid lg:grid-cols-2 gap-12 items-start border-b border-gray-700 pb-14">
                        {/* Left */}
                        <div>
                            <h2 className="text-5xl font-bold leading-tight">
                                Stay Updated,
                                <br />
                                Stay Connected
                            </h2>
                        </div>

                        {/* Right */}
                        <div>
                            <h3 className="text-3xl font-semibold mb-6">
                                Get Our News And Updates
                            </h3>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="flex-1 h-16 rounded-full bg-transparent border border-gray-600 px-6 outline-none"
                                />

                                <button className="bg-orange-500 hover:bg-orange-600 duration-300 px-10 rounded-full font-semibold">
                                    Subscribe
                                </button>
                            </div>

                            <p className="text-gray-400 mt-5">
                                By subscribing you agree to our{" "}
                                <span className="underline cursor-pointer">
                                    Privacy Policy
                                </span>
                            </p>
                        </div>
                    </div>

                    {/* Middle */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 py-16">
                        {/* Logo */}
                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center text-black">
                                    <FaShoePrints />
                                </div>

                                <h3 className="text-3xl font-bold">NovaKicks</h3>
                            </div>

                            <p className="text-gray-400 leading-8">
                                Seamless transactions, personalized insights, and innovative
                                solutions for a smarter tomorrow.
                            </p>

                            <div className="flex gap-4 mt-8">
                                {[FaFacebookF, FaXTwitter, FaInstagram, FaLinkedinIn].map(
                                    (Icon, i) => (
                                        <div
                                            key={i}
                                            className="w-12 h-12 rounded-full border border-gray-600 flex items-center justify-center hover:bg-orange-500 hover:border-orange-500 duration-300 cursor-pointer"
                                        >
                                            <Icon />
                                        </div>
                                    )
                                )}
                            </div>
                        </div>

                        {/* About */}
                        <div>
                            <h4 className="text-2xl font-semibold mb-6">About</h4>

                            <ul className="space-y-4 text-gray-400">
                                <li>Company</li>
                                <li>Leadership</li>
                                <li>Press</li>
                                <li>Careers</li>
                            </ul>
                        </div>

                        {/* Help */}
                        <div>
                            <h4 className="text-2xl font-semibold mb-6">Help</h4>

                            <ul className="space-y-4 text-gray-400">
                                <li>Help Center</li>
                                <li>Support Team</li>
                                <li>Community</li>
                                <li>FAQs</li>
                            </ul>
                        </div>

                        {/* Product */}
                        <div>
                            <h4 className="text-2xl font-semibold mb-6">Product</h4>

                            <ul className="space-y-4 text-gray-400">
                                <li>Overview</li>
                                <li>Business Account</li>
                                <li>Credit Card</li>
                                <li>Financial Modeling</li>
                            </ul>
                        </div>

                        {/* Company */}
                        <div>
                            <h4 className="text-2xl font-semibold mb-6">Company</h4>

                            <ul className="space-y-4 text-gray-400">
                                <li>About Fanwise</li>
                                <li>Contact</li>
                                <li>News & Blogs</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Bottom */}
                <div className="border-t border-gray-700">
                    <div className="max-w-7xl mx-auto px-8 py-6 flex flex-col md:flex-row justify-between text-gray-400">
                        <p>© NovaKicks Copyright 2025. All Rights Reserved.</p>

                        <p className="hover:text-white cursor-pointer">
                            Privacy Policy
                        </p>
                    </div>
                </div>
            </footer>








            <Outlet />
        </>
    )
}

export default RootLayout