import o from '../assets/o.png';
import women from '../assets/women.png'

const Categories = () => {
  return (
    <section className="flex h-600px">
      <div className="w-1/2 relative group overflow-hidden">
        <img src={o} className="w-full h-full object-cover grayscale-50%" alt="Men" />
        <div className="absolute inset-0 bg-black/20 flex flex-col items-center justify-center text-white">
          <p className="text-xs uppercase mb-2">Перейти в раздел</p>
          <h3 className="text-4xl font-serif">Для мужчин</h3>
          <div className="w-16 h-1px bg-white mt-4"></div>
        </div>
      </div>
      <div className="w-1/2 relative group overflow-hidden">
        <img src={women} className="w-full h-full object-cover" alt="Women" />
        <div className="absolute inset-0 bg-black/20 flex flex-col items-center justify-center text-white">
          <p className="text-xs uppercase mb-2">Перейти в раздел</p>
          <h3 className="text-4xl font-serif">Для женщин</h3>
          <div className="w-16 h-1px bg-white mt-4"></div>
        </div>
      </div>
    </section>
  );
};

export default Categories;