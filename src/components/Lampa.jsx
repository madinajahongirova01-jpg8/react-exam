import React from 'react';
import image5 from "../img/lampa.png"
export default function CTASection() {
  return (
    <section className="py-12 px-4 md:px-16 max-w-7xl mx-auto font-sans">
      <div className="relative rounded-2xl overflow-hidden bg-[#155a61] text-white p-8 md:p-16 flex flex-col md:flex-row items-center justify-between min-h-[380px]">
        
        <div className="w-full md:w-1/2 flex justify-center md:justify-start -mb-8 md:mb-0">
          <img 
            src={image5} 
            alt="" 
            className="w-64 md:w-80 h-auto object-cover shadow-2xl "
          />
        </div>
        <div className="w-full md:w-1/2 space-y-4 text-left z-10">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight">
            Get more discount <br />
            Off your order
          </h2>
          
          <p className="text-gray-200 text-sm md:text-base font-light pt-1">
            Join our mailing list
          </p>

          <form 
            onSubmit={(e) => e.preventDefault()} 
            className="flex flex-col sm:flex-row items-center gap-3 pt-4 max-w-lg"
          >
            <input 
              type="email" 
              placeholder="Your email address" 
              className="w-full flex-1 px-6 py-3.5 rounded-xl text-gray-800 bg-white placeholder-gray-400 outline-none text-sm"
            />
            <button 
              type="submit" 
              className="w-full sm:w-auto px-8 py-3.5 bg-[#23262f] hover:bg-[#1a1c23] text-white font-medium rounded-xl text-sm transition shrink-0"
            >
              Shop Now
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}