import React from 'react'
import Header from './components/Header'
import RoomsSection from './components/RoomsSection'
import RoomStore from './components/RoomStore'
import image1 from '../src/img/111.png'
import image2 from '../src/img/image 1.png'
import Products from './components/Product'
import imgg from "../src/img/odam.png"
import Lampa from './components/Lampa'
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Footer from './components/Footer';

const App = () => {
  return (
    <>
      <Header />
      <RoomsSection
        imageLeft={true}
        imageSrc={image1}
        title="We Create Your Home More Aestetic"
        description="Furnitre power is a software as services for multipurpose business management system,"
        features={[
          {
            title: "Valuation Services",
            description: "Sometimes features require a short description. This can be detailed description"
          },
          {
            title: "Development of Furniture Modelss",
            description: "Sometimes features require a short description. This can be detailed description"
          }
        ]}
      />
      <RoomStore />
      <RoomsSection
        imageLeft={false}
        imageSrc={image2}
        title="The Best Furniture Manufacturer Of Your Choice"
        description="Furnitre power is a software as services for multipurpose business management system, especially for them who are running two or more business exploree the future Furnitre power is a software as services"
      />
      <Products />
       <section className="py-16 px-6 md:px-16 max-w-7xl mx-auto font-sans">
      <div className="flex flex-col md:flex-row gap-12 items-center">
                <div className="w-full md:w-1/2 space-y-8">
                    <h2 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
            What People Are Saying About Us
          </h2>
          <div className="flex items-center space-x-4">
            <img 
              src={imgg} 
              alt="" 
              className="w-16 h-16 rounded-full object-cover"
            />
            <div>
              <h3 className="font-bold text-gray-900 text-lg">Josh Smith</h3>
              <p className="text-gray-400 text-xs md:text-sm">Manager of The New York Times</p>
            </div>
          </div>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-lg">
            “They are have a perfect touch for make something so professional ,interest and useful for a lot of people .”
          </p>
          <div className="flex items-center space-x-4 pt-2">
            <button className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-800 hover:bg-gray-100 transition shadow-sm">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button className="w-12 h-12 rounded-full bg-[#225758] text-white flex items-center justify-center hover:bg-[#1a4445] transition shadow-md">
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

        </div>
        <div className="w-full md:w-1/2">
          <img 
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80" 
            alt="" 
            className="w-full h-[380px] md:h-[480px] object-cover rounded-3xl shadow-lg"
          />
        </div>

      </div>
    </section>
   <Lampa />
   <Footer />
    </>
    
  )
}

export default App