import React from 'react';
import { Plus, ArrowLeft, ArrowRight } from 'lucide-react';
import img1 from "../img/llight 1.png"
import img2 from "../img/llight 1 (1).png"
import img3 from "../img/llight 1 (2).png"
import img4 from "../img/llight 1 (3).png"
import img5 from "../img/llight 1 (4).png"
import img6 from "../img/llight 1 (5).png"
import img7 from "../img/llight 1 (6).png"
import img8 from "../img/llight 1 (7).png"
const products = [
  {
    id: 1,
    title: 'Ceiling Light',
    price: '$75.00',
    oldPrice: '$82.00',
    image: img1,
  },
  {
    id: 2,
    title: 'Wood Chair',
    price: '$50.00',
    oldPrice: '$70.00',
    image: img2,
  },
  {
    id: 3,
    title: 'Papper Cupboard',
    price: '$105.00',
    oldPrice: '$120.00',
    image: img3,
  },
  {
    id: 4,
    title: 'Ole Gundorse Spring...',
    price: '$82.00',
    oldPrice: '$100.00',
    image: img4,
  },
  {
    id: 5,
    title: 'Treos Seroes 911',
    price: '$200.00',
    oldPrice: '$210.00',
    image: img5,
  },
  {
    id: 6,
    title: 'Multi Bilderman Slibber...',
    price: '$45.00',
    oldPrice: '$50.00',
    image: img6,
  },
  {
    id: 7,
    title: 'XORA Corner Desk',
    price: '$320.00',
    oldPrice: '$325.00',
    image: img7,
  },
  {
    id: 8,
    title: 'Black Forest Series Wo...',
    price: '$225.00',
    oldPrice: '$240.00',
    image: img8,
  },
];

export default function Products() {
  return (
    <section className="py-16 px-6 md:px-16 max-w-7xl mx-auto font-sans">
      
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          All Product
        </h2>
        <p className="text-gray-500 text-sm mt-3 leading-relaxed">
          The products we provide only for you as our service are selected from the best products with number 1 quality in the world
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((item) => (
          <div key={item.id} className="group">          
            <div className="relative bg-gray-50 border border-gray-100 rounded-2xl p-6 h-64 flex items-center justify-center overflow-hidden transition hover:shadow-md">
              <img 
                src={item.image} 
                alt="" 
                className="max-h-full max-w-full object-contain group-hover:scale-105 transition duration-300"
              />
            <button className="absolute bottom-4 right-4 w-9 h-9 bg-gray-200/80 hover:bg-gray-900 hover:text-white rounded-full flex items-center justify-center text-gray-700 transition">
                <Plus className="w-5 h-5" />
              </button>
            </div>
            <div className="mt-4">
              <h3 className="font-bold text-gray-900 text-base line-clamp-1">
                {item.title}
              </h3>
              <div className="flex items-center space-x-2 mt-1">
                <span className="text-sm font-bold text-gray-800">{item.price}</span>
                <span className="text-xs text-gray-400 line-through">{item.oldPrice}</span>
              </div>
            </div>

          </div>
        ))}
      </div>

+      <div className="flex items-center justify-center space-x-4 mt-12">
        <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-800 hover:border-gray-400 transition">
          <ArrowLeft className="w-4 h-4" />
        </button>

        
        <div className="flex items-center space-x-2">
          <span className="w-2.5 h-2.5 rounded-full bg-gray-900"></span>
          <span className="w-2 h-2 rounded-full border border-gray-400"></span>
          <span className="w-2 h-2 rounded-full border border-gray-400"></span>
          <span className="w-2 h-2 rounded-full border border-gray-400"></span>
          <span className="w-2 h-2 rounded-full border border-gray-400"></span>
        </div>

        <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-800 hover:border-gray-400 transition">
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </section>
  );
}