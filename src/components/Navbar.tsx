import React from 'react';
import { Link } from 'react-router-dom';
import { Calculator } from 'lucide-react';

// ปิดการคลุมดำ navbar ทั้งหมด
const noSelectClass =
  'select-none';

const Navbar: React.FC = () => {
  return (
    <nav className={`sticky top-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-orange-900/30 ${noSelectClass}`}>
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group select-none">
          <div className="p-2 bg-orange-600 rounded-lg group-hover:bg-orange-500 transition-colors shadow-[0_0_15px_rgba(234,88,12,0.5)] select-none">
            <Calculator size={24} className="text-white select-none" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white group-hover:text-orange-400 transition select-none">
            Tax<span className="text-orange-500 select-none">Easy</span>
          </span>
        </Link>
        <div className="space-x-6 hidden md:block select-none">
          <Link to="/" className="text-zinc-400 hover:text-orange-400 font-medium transition text-sm select-none">หน้าแรก</Link>
          <Link to="/privacy" className="text-zinc-400 hover:text-orange-400 font-medium transition text-sm select-none">นโยบายความเป็นส่วนตัว</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;