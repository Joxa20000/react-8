const Footer = () => {
  return (
    <footer className="bg-[#1a1a1a] text-white p-16">
      <div className="flex justify-between text-[10px] uppercase tracking-widest mb-20">
        <span>Работа в компании</span>
        <span>Условия пользования</span>
        <span>Выходные данные</span>
        <span>Политика конфиденциальности</span>
        <span>Карта сайта</span>
      </div>
      
      <div className="flex justify-between items-end">
        <h2 className="text-3xl font-serif p-2">MOON RIVER</h2>
        <div className="text-center">
          <p className="text-[10px] text-gray-400 uppercase mb-2">Телефон горячей линии</p>
          <p className="text-sm">+7 800 456 456</p>
          <div className="flex justify-center gap-4 mt-4">
            <span className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-black">f</span>
            <span className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-black">ig</span>
          </div>
        </div>
        <div className="space-y-4">
           <div className="border-b border-gray-600 pb-2 flex justify-between min-w-200px">
              <input type="text" placeholder="Введите E-mail" className="bg-transparent text-xs" />
              <span>→</span>
           </div>
           <div className="flex gap-4">
              <div className="bg-black border border-gray-600 px-4 py-1 text-[8px]">App Store</div>
              <div className="bg-black border border-gray-600 px-4 py-1 text-[8px]">Google Play</div>
           </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;