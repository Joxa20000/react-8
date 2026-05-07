import opashka from '../assets/opashka.png';

const SocialBanner = () => {
  return (
    <section>

      <div className="bg-[#1a1a1a] p-10 text-white">
        <p className="text-2xl font-serif mb-8">Мы в социальных сетях</p>
        <div className="flex gap-4 overflow-hidden">
          {[1,2,3,4,5].map(i => (
            <div key={i} className="min-w-250px h-250px bg-gray-700">
              
            </div>
          ))}
        </div>
        <div className="flex justify-between items-center mt-6">
           <div className="flex gap-4"><span>FB</span> <span>IG</span></div>
           <div className="flex gap-4"><span>←</span> <span>→</span></div>
        </div>
      </div>


      <div className="flex h-450px">
        <div className="w-1/2 bg-[#2d9d96]">
          <img src={opashka} className="w-full h-full object-cover" />
        </div>
        <div className="w-1/2 flex flex-col justify-center px-20 border-b">
           <p className="text-xs uppercase text-gray-400 mb-2">Телефон флагманского магазина</p>
           <p className="text-xl mb-10">+7 800 456 456</p>
           <p className="text-xs uppercase text-gray-400 mb-2">Подпишитесь на новости</p>
           <div className="border-b border-black flex justify-between py-2">
              <input type="text" placeholder="Введите E-mail" className="outline-none w-full" />
              <span>→</span>
           </div>
        </div>
      </div>
    </section>
  );
};

export default SocialBanner;