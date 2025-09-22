"use client";
import { useEffect, useRef } from "react";
import { FaInstagram, FaThreads } from "react-icons/fa6";
import Image from "next/image";

export default function Home() {
  const scrollRef = useRef(null);

  // Auto-scroll portfolio every 3s
  // Auto-scroll portfolio every 3s with infinite loop
  useEffect(() => {
    const interval = setInterval(() => {
      if (scrollRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;

        // If reached the end, reset to start
        if (scrollLeft + clientWidth >= scrollWidth) {
          scrollRef.current.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
        }
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white text-gray-900">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-green-700 text-white shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <h1 className="text-2xl font-bold">LensCraft</h1>
          <div className="hidden md:flex space-x-6">
            <a href="#about" className="hover:text-green-300">
              About
            </a>
            <a href="#portfolio" className="hover:text-green-300">
              Portfolio
            </a>
            <a href="#services" className="hover:text-green-300">
              Services
            </a>
            <a href="#contact" className="hover:text-green-300">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section
        id="hero"
        className="min-h-[70vh] flex flex-col justify-center items-center text-center px-4 bg-green-50"
      >
        <h2 className="text-5xl md:text-6xl font-bold text-green-700">
          Capturing Moments, Creating Stories
        </h2>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl">
          Professional photography that blends creativity, style, and
          storytelling.
        </p>
        <a
          href="#portfolio"
          className="mt-6 px-6 py-3 bg-green-700 text-white rounded-lg hover:bg-green-800 transition"
        >
          View Portfolio
        </a>
      </section>

      {/* About */}
      <section id="about" className="py-12 px-6 max-w-5xl mx-auto text-center">
        <h3 className="text-3xl font-bold text-green-700">About Me</h3>
        <p className="mt-4 text-gray-600">
          I'm a passionate photographer with years of experience capturing
          weddings, portraits, and landscapes. My mission is to freeze moments
          in time so they can be cherished forever.
        </p>
      </section>

      {/* Portfolio - Horizontal Auto Scroll */}
      <section
        id="portfolio"
        className="py-12 px-6 max-w-7xl mx-auto text-center"
      >
        <h3 className="text-3xl font-bold text-green-700">Portfolio</h3>
        <div
          ref={scrollRef}
          className="mt-8 flex space-x-4 overflow-x-auto scrollbar-hide scroll-smooth scrollbar-hide"
        >
          {/* Replace with real Unsplash/Pexels images */}
          <Image
            src="/images/sample.jpg"
            width={400}
            height={250}
            className="h-64 w-96 rounded-lg flex-shrink-0"
          />
          <img
            src="/images/sample.jpg"
            alt="portfolio2"
            className="h-64 w-96 rounded-lg flex-shrink-0"
          />
          <img
            src="/images/sample.jpg"
            alt="portfolio3"
            className="h-64 w-96 rounded-lg flex-shrink-0"
          />
          <img
            src="/images/sample.jpg"
            alt="portfolio4"
            className="h-64 w-96 rounded-lg flex-shrink-0"
          />
          <img
            src="/images/sample.jpg"
            alt="portfolio5"
            className="h-64 w-96 rounded-lg flex-shrink-0"
          />
        </div>
      </section>

      {/* Services */}
      <section
        id="services"
        className="py-12 px-6 max-w-5xl mx-auto text-center"
      >
        <h3 className="text-3xl font-bold text-green-700">Services</h3>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 border rounded-lg shadow hover:shadow-lg">
            <h4 className="text-xl font-semibold text-green-700">Weddings</h4>
            <p className="mt-2 text-gray-600">
              Capturing love stories on your special day.
            </p>
          </div>
          <div className="p-6 border rounded-lg shadow hover:shadow-lg">
            <h4 className="text-xl font-semibold text-green-700">Portraits</h4>
            <p className="mt-2 text-gray-600">
              Professional portraits that bring out your best self.
            </p>
          </div>
          <div className="p-6 border rounded-lg shadow hover:shadow-lg">
            <h4 className="text-xl font-semibold text-green-700">Events</h4>
            <p className="mt-2 text-gray-600">
              Memories from birthdays, corporate events, and more.
            </p>
          </div>
        </div>
      </section>

      {/* Contact - Socials */}
      <section
        id="contact"
        className="py-12 px-6 max-w-5xl mx-auto text-center"
      >
        <h3 className="text-3xl font-bold text-green-700">Contact Me</h3>
        <p className="mt-4 text-gray-600">Stay connected on social media.</p>
        <div className="mt-6 flex justify-center space-x-8 text-4xl">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-700 hover:text-green-500"
          >
            <FaInstagram />
          </a>
          <a
            href="https://threads.net"
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-700 hover:text-green-500"
          >
            <FaThreads />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-700 text-white py-6 mt-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center px-6">
          <p>
            &copy; {new Date().getFullYear()} LensCraft. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
