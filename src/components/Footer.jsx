import React from 'react';
import { FaInstagram, FaFacebookF, FaGithub } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

export default function Footer() {
  return (
    <footer className="bg-[#23252c] text-white pt-12 pb-8 px-6 md:px-16 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-center pb-8 border-b border-gray-700/60 gap-4">

          <div className="text-2xl font-bold tracking-wide">
            FurniShop
          </div>
          <div className="flex items-center space-x-3">

            <a href="#" className="w-10 h-10 rounded-full bg-[#2d3039] flex items-center justify-center text-gray-300 hover:text-white transition">
              <FaInstagram className="w-4 h-4" />
            </a>
            <a href="#"className="w-10 h-10 rounded-full bg-[#2d3039] flex items-center justify-center text-gray-300 hover:text-white transition" >
              <FaFacebookF className="w-4 h-4" />
            </a>
            <a href="#"className="w-10 h-10 rounded-full bg-[#2d3039] flex items-center justify-center text-gray-300 hover:text-white transition" >
              <FaXTwitter className="w-4 h-4" />
            </a>

            <a href="#"className="w-10 h-10 rounded-full bg-[#2d3039] flex items-center justify-center text-gray-300 hover:text-white transition" >
              <FaGithub className="w-4 h-4" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-[#2d3039] flex items-center justify-center text-gray-300 hover:text-white transition" >
              <FaInstagram className="w-4 h-4" />
            </a>

          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 py-12 text-sm">

          <div className="space-y-3">
            <h4 className="font-semibold text-white text-base">
              Our Products
            </h4>
            <p className="text-gray-400 hover:text-white transition cursor-pointer">
              The Support Suite
            </p>
            <p className="text-gray-400 hover:text-white transition cursor-pointer">
              The Sales Suite
            </p>
            <p className="text-gray-400 hover:text-white transition cursor-pointer">
              Support
            </p>
            <p className="text-gray-400 hover:text-white transition cursor-pointer">
              Guide
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-white text-base">
              Top Features
            </h4>
            <p className="text-gray-400 hover:text-white transition cursor-pointer">
              Ticketing System
            </p>
            <p className="text-gray-400 hover:text-white transition cursor-pointer">
              Knowledge Base
            </p>
            <p className="text-gray-400 hover:text-white transition cursor-pointer">
              Community Forums
            </p>
            <p className="text-gray-400 hover:text-white transition cursor-pointer">
              Help Desk Software
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-white text-base">
              Resources
            </h4>
            <p className="text-gray-400 hover:text-white transition cursor-pointer">
              Product Support
            </p>
            <p className="text-gray-400 hover:text-white transition cursor-pointer">
              Request Demo
            </p>
            <p className="text-gray-400 hover:text-white transition cursor-pointer">
              Library
            </p>
            <p className="text-gray-400 hover:text-white transition cursor-pointer">
              Peoplepower Blog
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-white text-base">
              Company
            </h4>
            <p className="text-gray-400 hover:text-white transition cursor-pointer">
              About Us
            </p>
            <p className="text-gray-400 hover:text-white transition cursor-pointer">
              Press
            </p>
            <p className="text-gray-400 hover:text-white transition cursor-pointer">
              Investors
            </p>
            <p className="text-gray-400 hover:text-white transition cursor-pointer">
              Events
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-white text-base">
              Favourite Things
            </h4>
            <p className="text-gray-400 hover:text-white transition cursor-pointer">
              For Enterprise
            </p>
            <p className="text-gray-400 hover:text-white transition cursor-pointer">
              For Startups
            </p>
            <p className="text-gray-400 hover:text-white transition cursor-pointer">
              For Benchmark
            </p>
            <p className="text-gray-400 hover:text-white transition cursor-pointer">
              For Small Business
            </p>
          </div>

        </div>
        <div className="pt-4 text-center text-xs text-gray-500">
          © NameBrand 2022 - All Rights Reserved
        </div>

      </div>
    </footer>
  );
}