import React from 'react'
import TopBar from '../Layout/TopBar'
import { Link } from 'react-router'

function About() {
  return (
    <>
      <TopBar/>
      <div className="bg-white">

      {/* Hero Section */}
      <section
        className="h-130 bg-cover bg-center relative"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1400)",
        }}
      >
        <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center">
          <h1 className="text-5xl font-bold text-white">ABOUT US</h1>
          <p className="text-gray-200 mt-3">
            <Link to="/">Home</Link> / <span className="text-orange-500">About</span>
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="max-w-7xl mx-auto py-20 px-6">

        <p className="text-gray-500 text-sm mb-3">Our Story</p>

        <div className="grid lg:grid-cols-3 gap-10 items-center">

          <img
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700"
            className="rounded-xl w-full h-[350px] object-cover"
            alt=""
          />

          <div>
            <h2 className="text-4xl font-bold text-gray-800 mb-5">
              Our Sneaker Journey
            </h2>

            <p className="text-gray-500 leading-8 mb-8">
              Sneak Haven was born from a love for sneakers. We believe every
              pair tells a story. Our collection blends style, comfort and
              quality to inspire every step of your journey.
            </p>

            <button className="bg-orange-500 hover:bg-orange-600 text-white px-7 py-3 rounded-full">
              Lets Go →
            </button>
          </div>

          <img
            src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=700"
            className="rounded-xl w-full h-[350px] object-cover"
            alt=""
          />

        </div>
      </section>

      {/* Commitment */}
      <section className="max-w-7xl mx-auto py-20 px-6">

        <div className="grid lg:grid-cols-3 gap-10 items-center">

          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3MDqSUmJE6q-JYRsLxY67Wz46EoQ03_U1zdaGglj0eazxAB5qQySBgxVl&s=10"
            className="rounded-xl w-full h-[350px] object-cover"
            alt=""
          />

          <img
            src="https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=700"
            className="rounded-xl w-full h-[350px] object-cover"
            alt=""
          />

          <div>
            <h2 className="text-4xl font-bold mb-5 text-gray-800">
              Our Commitment To Sneaker Culture
            </h2>

            <p className="text-gray-500 leading-8 mb-8">
              At Sneak Haven, we're deeply committed to footwear culture through
              curated collections, premium quality and exceptional customer
              service.
            </p>

            <button className="bg-orange-500 hover:bg-orange-600 text-white px-7 py-3 rounded-full">
              Lets Go →
            </button>
          </div>

        </div>
      </section>

      {/* Testimonial */}
      <section className="bg-gray-50 py-20">

        <div className="max-w-6xl mx-auto px-6">

          <p className="text-gray-500">Our Customer Say</p>

          <h2 className="text-5xl font-bold text-gray-800 mt-2 mb-12">
            What Our Customers Say
          </h2>

          <div className="bg-white rounded-2xl shadow-lg p-8 grid lg:grid-cols-2 gap-10 items-center">

            <img
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=700"
              className="rounded-xl w-full h-[350px] object-cover"
              alt=""
            />

            <div>

              <div className="text-6xl text-orange-500">“</div>

              <p className="text-gray-600 leading-8 text-lg">
                As a sneaker enthusiast, I appreciate the attention to detail
                and quality of Sneak Haven's collection. Every pair feels like a
                work of art.
              </p>

              <div className="mt-10">
                <h3 className="font-bold text-xl">M. Thina</h3>
                <p className="text-gray-500">Market Analyst</p>
              </div>

              <div className="flex justify-end mt-8 text-gray-400">
                01 <span className="mx-3">—</span> 05
              </div>

            </div>

          </div>

        </div>

      </section>

    </div>

    <div className="border-t border-gray-700 bg-black mt-10">
                    <div className="max-w-7xl mx-auto px-8 py-6 flex flex-col md:flex-row justify-between text-gray-400">
                        <p>© NovaKicks Copyright 2025. All Rights Reserved.</p>

                        <p className="hover:text-white cursor-pointer">
                            Privacy Policy
                        </p>
                    </div>
                </div>
    </>
  )
}

export default About