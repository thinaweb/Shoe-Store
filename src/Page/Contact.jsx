import React from 'react'
import TopBar from '../Layout/TopBar'
import {FaPhoneAlt,FaEnvelope,FaMapMarkerAlt,} from "react-icons/fa";
import { Link } from 'react-router';

function Contact() {
  return (
    <>
      <TopBar/>

      <div className="bg-white">

      {/* Hero */}
      <section
        className="relative h-120 bg-cover bg-center"
        style={{
          backgroundImage:"url(https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1600)",
        }}
      >
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-5xl font-bold">Contact Us</h1>
            <p className="text-gray-200 mt-3">
            <Link to="/">Home</Link> / <span className="text-orange-500">Contact</span>
          </p>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="max-w-7xl mx-auto py-14 px-6">

        <div className="grid md:grid-cols-3 gap-10 text-center">

          <div>
            <FaMapMarkerAlt className="mx-auto text-2xl text-gray-700 mb-4" />
            <h3 className="font-semibold text-lg">Main Office</h3>
            <p className="text-gray-500 mt-2">
              Chamkasomrong II
              <br />
              Battambang province
              <br />
              Cambodia
            </p>
          </div>

          <div>
            <FaPhoneAlt className="mx-auto text-2xl text-gray-700 mb-4" />
            <h3 className="font-semibold text-lg">Call Us Today!</h3>
            <p className="text-gray-500 mt-2">
              +855 98223304
            </p>
          </div>

          <div>
            <FaEnvelope className="mx-auto text-2xl text-gray-700 mb-4" />
            <h3 className="font-semibold text-lg">Email</h3>
            <p className="text-gray-500 mt-2">
              shoestore67@gmail.com
            </p>
          </div>

        </div>
      </section>

      {/* Contact Form */}
      <section className="max-w-7xl mx-auto px-6 pb-20">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Image */}
          <div>
            <img
              src="https://cdn.vectorstock.com/i/1000v/30/46/sports-shoes-banner-vector-1043046.jpg"
              alt=""
              className="rounded-xl w-full h-[550px] object-cover"
            />
          </div>

          {/* Form */}
          <div>

            <h2 className="text-4xl font-bold mb-4">
              We'd Love To Hear From You!
            </h2>

            <p className="text-gray-500 mb-10">
              Have any questions or comments? Feel free to contact us!
              Please allow us 1–2 business days to get back to you.
            </p>

            <form className="space-y-6">

              <div className="grid md:grid-cols-2 gap-6">

                <input
                  type="text"
                  placeholder="Name"
                  className="border-b border-gray-300 outline-none py-3"
                />

                <input
                  type="email"
                  placeholder="Email *"
                  className="border-b border-gray-300 outline-none py-3"
                />

              </div>

              <input
                type="text"
                placeholder="Phone Number"
                className="w-full border-b border-gray-300 outline-none py-3"
              />

              <textarea
                rows="5"
                placeholder="Comment"
                className="w-full border-b border-gray-300 outline-none py-3 resize-none"
              ></textarea>

              <button
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-md transition cursor-pointer"
              >
                Submit
              </button>

            </form>

          </div>

        </div>

      </section>

      {/* Google Map */}
      <section className="">

        <iframe
          title="Google Map"
          src="https://www.google.com/maps?q=Battambang,Cambodia&output=embed"
          className="w-300 h-100 mx-auto"
          loading="lazy"
        ></iframe>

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

export default Contact