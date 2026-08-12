import React from 'react';
import { ArrowRight } from 'lucide-react';
import img1 from '../img/1.png'
import img2 from '../img/2.png'
import img3 from '../img/3.png'
import img4 from '../img/4.png'
const categories = [
  {
    title: 'Chair',
    image: img1,
  },
  {
    title: 'Bed',
    image: img2,
  },
  {
    title: 'Cupboard',
    image: img3,
  },
  {
    title: 'Lighting',
    image: img4,
  },
];

export default function NewInStore() {
  return (
    <section className="py-16 px-6 md:px-16 max-w-7xl mx-auto font-sans">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-3 flex flex-col justify-between py-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
              New In <br className="hidden md:block" /> Store Now
            </h2>
            <p className="mt-6 text-gray-600 text-sm leading-relaxed max-w-xs">
              Get the latest items immediately with promo prices
            </p>
          </div>

          <div className="mt-8">
            <a 
              href="" 
              className="inline-flex items-center gap-2 font-semibold text-gray-900 hover:text-gray-600 transition underline underline-offset-4 decoration-2"
            >
              Check All
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((item, index) => (
            <div 
              key={index} 
              className="relative h-[380px] rounded-2xl overflow-hidden group cursor-pointer"
            >
              <img 
                src={item.image} 
                alt="" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              
              <div className="absolute bottom-6 inset-x-0 text-center">
                <h3 className="text-xl font-bold text-white drop-shadow-md">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}