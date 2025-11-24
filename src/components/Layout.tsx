import React from 'react';
import type { ReactNode } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen font-sans bg-zinc-950 text-zinc-100 selection:bg-orange-500 selection:text-white">
      {/* Background Glow Effect */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-orange-600/10 rounded-full blur-[120px] pointer-events-none" />
      
      <Navbar />
      
      {/* ใช้ max-w-7xl เพื่อให้หน้าจอกว้างขึ้นสำหรับวางโฆษณาด้านข้าง */}
      <main className="flex-grow w-full max-w-[90rem] mx-auto px-4 py-8">
        {children}
      </main>
      
      <Footer />
    </div>
  );
};

export default Layout;