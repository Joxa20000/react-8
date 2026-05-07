import karta from '../assets/karta.png';


const StoreLocator = () => {
  return (
    <section className="flex h-400px">
      <div className="w-1/2 bg-[#1a1a1a] text-white flex flex-col justify-center px-20">
        <h3 className="text-3xl font-serif mb-6 leading-tight">Найди <br /> бутик около себя</h3>
        <p className="text-xs text-gray-400 mb-10">Введите свой адрес и узнайте о самых ближайших бутиках к вам</p>
        <div className="relative w-full border-b border-gray-600 pb-2">
          <input type="text" placeholder="Введите адрес" className="bg-transparent outline-none text-sm w-full" />
          <span className="absolute right-0">→</span>
        </div>
      </div>
      <div className="w-1/2 bg-gray-800 relative">

        <img src={karta} className="w-full h-full object-cover opacity-50" />
        <div className="absolute top-1/4 left-1/3 text-white">📍</div>
      </div>
    </section>
  );
};

export default StoreLocator;