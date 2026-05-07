import React from 'react';
import jonkaa from '../assets/jonkaa.png';
import ka from '../assets/ka.png';

const ProductGrid = () => {
  const products = [
    { id: 1, name: "Кольцо JOW'S, Cartier", desc: "Белое золото, бриллианты", price: "674 000 ₽", img: "r1.png" },
    { id: 2, name: "Кольцо CROIX, Cartier", desc: "Желтое, белое, розовое золото", price: "432 000 ₽", img: "r2.png" },
    { id: 3, name: "Серьги MOON, HUBLOT", desc: "Желтое золото, сапфир", price: "498 000 ₽", img: "e1.png" },
    { id: 4, name: "Серьги WIN, BLANCPAIN", desc: "Желтое золото, жемчуг", price: "398 000 ₽", img: "e2.png" },
  ];

  return (
    <section className="p-4 md:p-20 bg-[#f9f9f9] grid grid-cols-1 md:grid-cols-3 gap-1">
      

      <div className="space-y-1">
        <ProductCard item={products[0]} />
        <ProductCard item={products[1]} />
      </div>

    
      <div className="relative bg-white group overflow-hidden">
        <img src={jonkaa} className="w-full h-full object-cover min-h-500px" alt="Model" />
       
        <div className="absolute bottom-10 left-10 text-white">
          <h4 className="text-[10px] uppercase font-bold tracking-widest">Колье ETOILE, HUBLOT</h4>
          <p className="text-[10px] opacity-80">Белое золото, бриллианты</p>
          <p className="text-sm text-yellow-500 mt-2">539 000 ₽</p>
        </div>
      </div>

     
      <div className="space-y-1">
        <ProductCard item={products[2]} />
        <ProductCard item={products[3]} />
      </div>

    </section>
  );
};

const ProductCard = ({ item }) => (
  <div className="bg-white p-10 flex flex-col items-center justify-center text-center h-[calc(50%-2px)]">
    <div className="h-48 flex items-center justify-center mb-6">
       <img src={ka} className="max-h-full object-contain" alt={item.name} /> 
    </div>
    <h4 className="text-[10px] uppercase font-bold tracking-widest leading-tight">{item.name}</h4>
    <p className="text-[10px] text-gray-400 mt-1">{item.desc}</p>
    <p className="text-sm text-[#c5a365] mt-2 italic">{item.price}</p>
  </div>
);

export default ProductGrid;