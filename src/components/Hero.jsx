import React from 'react';
import uzuk from '../assets/uzuk.png'; 

const Hero = () => {
  return (
    <section className="relative h-screen flex">
    
      <div className="w-3/5 bg-white flex flex-col justify-center px-20">
        <nav className="absolute top-10 left-20">
          <h1 className="text-2xl tracking-widest font-serif">MOON RIVER</h1>
        </nav>
        <div className="mt-20">
          <h2 className="text-6xl font-light tracking-tighter uppercase mb-6">High Jewelry</h2>
          <div className="flex items-center gap-4">
            <div className="w-20 h-1px bg-gray-400"></div>
            <button className="text-sm italic text-gray-500 uppercase tracking-widest">Смотреть коллекцию</button>
          </div>
        </div>
      </div>

 
      <div className="w-2/5 bg-[#1a1a1a] relative flex flex-col justify-between p-10 text-white">
        <div className="flex justify-end gap-6 pt-2">
          <span>♡</span>
          <span>👤</span>
          <span>👜 1</span>
          <span className="ml-4">☰</span>
        </div>
        
   
        <img 
          src={uzuk} 
          alt="Cartier Ring" 
          className="absolute left--150px top-1/2 -translate-y-1/2 w-300px drop-shadow-2xl"
        />

        <div className="text-right text-[10px] uppercase tracking-widest leading-loose opacity-70">
          <p>Кольцо Trinity, Cartier</p>
          <p>Белое золото, бриллианты</p>
          <p className="text-sm mt-2 text-yellow-600">498 000 ₽</p>
        </div>
      </div>
      

      <div className="absolute bottom-10 left-20 text-[10px] space-x-2 text-gray-400">
        <span>RU</span>
        <span>EN</span>
      </div>
    </section>
  );
};

export default Hero;