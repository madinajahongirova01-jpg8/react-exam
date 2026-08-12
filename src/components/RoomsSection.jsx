import React from 'react';
import { CheckCircle2, ArrowLeft, ArrowRight } from 'lucide-react';

export default function RoomsSection({ title, description, imageSrc, imageLeft, features = [] }) {
  return (
    <>
    <section className="py-12 md:py-20 px-6 md:px-16 max-w-7xl mx-auto">
      <div className={`flex flex-col gap-10 md:gap-16 items-center ${imageLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
        
        <div className="w-full md:w-1/2">
          <img 
            src={imageSrc} 
            alt="" 
            className="w-full h-[350px] md:h-[450px] object-cover rounded-2xl shadow-md"
          />
        </div>

        <div className="w-full md:w-1/2 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
            {title}
          </h2>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed">
            {description}
          </p>

         
            <div className="space-y-6 pt-4">
              {features.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-gray-900 shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-900">{item.title}</h3>
                    <p className="text-gray-500 text-xs md:text-sm mt-1">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
        </div>

      </div>
    </section>
    
    </>
  );
}
