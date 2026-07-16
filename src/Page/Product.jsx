import React from 'react'
import TopBar from '../Layout/TopBar'
import { FaArrowRight, FaHeart, FaStar } from "react-icons/fa";

import products from '../Data/ProductData';

function Product() {
  return (
    <>
      <TopBar />

      <section className="max-w-7xl mx-auto px-5 py-20">
        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-5xl font-bold">Our Latest Products</h2>

          <button className="border border-gray-300 rounded-full px-8 py-3 flex items-center gap-3 hover:bg-black hover:text-white duration-300">
            Explore More
            <FaArrowRight />
          </button>
        </div>

        {/* Product Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((item) => (
            <div
              key={item.id}
              className="border rounded-3xl w-full h-[520px] flex flex-col hover:shadow-xl duration-300"
            >
              {/* Title */}
              <div className="flex justify-between items-start mt-5 mx-8">
                <div>
                  <h3 className="text-2xl font-bold">{item.name}</h3>
                  <p className="text-gray-400 font-semibold">{item.color}</p>
                </div>

                <button className="w-12 h-12 rounded-full bg-white shadow flex items-center justify-center shrink-0">
                  <FaHeart />
                </button>
              </div>

              {/* Image */}
              <div className="h-64 w-full flex justify-center items-center my-6 overflow-hidden relative">
                <div className="absolute w-52 h-52 rounded-full"></div>
                <img
                  src={item.image}
                  alt={item.name}
                  className="relative z-10 h-full w-full object-contain hover:scale-110 duration-300"
                />
              </div>

              {/* Bottom - pushed to bottom always */}
              <div className="flex justify-between items-center mx-5 mt-auto mb-5">
                <div>
                  <h4 className="text-2xl font-bold">{item.price}</h4>

                  <div className="flex items-center gap-2 mt-2">
                    <FaStar className="text-yellow-400" />
                    <span className="font-semibold">{item.rating}</span>
                    <span className="text-gray-400">{item.review}</span>
                  </div>
                </div>

                <button className="border rounded-full px-4 py-1.5 hover:bg-black hover:text-white duration-300 cursor-pointer">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export default Product